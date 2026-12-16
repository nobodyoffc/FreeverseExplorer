# Encrypted requests and payment

How a client proves who it is, keeps its requests private and pays, for [APIP](#apip-api) and [FAPI](#fapi-api). Read this if you are writing a client in a language other than Java. In Java, FC-JDK's `ApipClient` and `FapiClient` do all of it for you.

## APIP

### Three ways to call

| Way | Who you are to the server | Charged | Use for |
| --- | --- | --- | --- |
| GET, URL parameters | Nobody | No | Reading public data. See [APIP APIs](#apip-api). |
| POST, encrypted body | The FID of the key you encrypt with | Yes, from your balance | Private queries, and every API when the server sets `forbidFreeApi`. |
| POST, plain body | — | — | Not accepted: the server replies `1013 Invalid CryptoDataByte format`. |

When a server sets `forbidFreeApi` to `true`, the APIs marked *open\** no longer answer plain requests: they reply `1034`. Use encrypted POSTs for them.

### Encrypted POST, step by step

**1. Get the dealer's public key.** It's in the service record:

```
curl 'https://cid.cash/APIP/getService/v1'
```

Take `data.dealerPubkey` (the key you encrypt to) and `data.dealer` (the FID you pay).

**2. Write the request as JSON.**

```
{
  "url": "https://cid.cash/APIP/sn2/blockSearch/v1",
  "time": 1797388627284,
  "nonce": 1136453497,
  "fcdsl": {
    "query": { "terms": { "fields": ["height"], "values": ["1", "2"] } },
    "sort": [ { "field": "height", "order": "desc" } ],
    "size": "2"
  }
}
```

| Field | Rule |
| --- | --- |
| `url` | The full URL you post to. |
| `time` | Your clock, in milliseconds. It must be within the server's `windowTime` of the server's clock (5 minutes by default), or you get `1006`. |
| `nonce` | A random positive 32-bit integer, new for every request. A reused nonce gets `1007`; a missing one gets `1018`. |
| `fcdsl` | The query, in the JSON form of FCDSL (the FAPI2 document). Parameters an API takes besides the query (the extra URL parameters of a GET) go in `fcdsl.other`, as a map of strings. |
| `via` | Optional. The FID of the app or referrer that brought you; it gets a share of what you spend. |

**3. Encrypt it to the dealer.** Use your private key and the dealer's public key, in AsyTwoWay mode, with the algorithm `EccK1AesGcm256@No1_NrC7`: secp256k1 key agreement, then HKDF, then AES-256-GCM. The FTSP11 document specifies it byte by byte (with FTSP12 and FTSP13), and the FTSP vectors folder has test vectors. The result is a JSON object, and that object is the request body:

```
{
  "type": "AsyTwoWay",
  "alg": "EccK1AesGcm256@No1_NrC7",
  "cipher": "zp5ozlljIBhoWLOHKL991QAwpWGivi504yedYMTPn+74FmWkt9DSKcRjg/hr...",
  "pubkeyA": "0262ea1b61b92a76541facf327b81f892e9b7e9e24a84917ee27172445b9ce3763",
  "pubkeyB": "031dbae899e37c0a7698c37b54969c0a4ad0db8f9e8de906e55fde713d7d35c9e3",
  "iv": "455553441797ea77bc7583d8"
}
```

| Field | Content |
| --- | --- |
| `cipher` | The encrypted request with its 16-byte GCM tag at the end, Base64. |
| `pubkeyA` | Your public key, hex. The server takes your FID from it: that FID is who you are and whose balance pays. |
| `pubkeyB` | The dealer's public key, hex. |
| `iv` | 12 random bytes, hex, new for every request. |

Only the dealer can read the request. Nobody else can send one in your name, because making the cipher takes your private key, and any change to it on the way makes it fail (`1029`).

> Older clients encrypt requests with `EccK1AesCbc256@No1_NrC7` (AES-CBC, the FTSP15 document). Servers still accept it, but it doesn't detect a changed cipher, so don't use it in a new client.

**4. POST it** to the API's URL. The server reads the raw body, so the content type doesn't matter.

**5. Decrypt the reply.** The reply is the same kind of JSON object, encrypted by the dealer back to you: `type` is `AsyTwoWay` and `alg` is `EccK1AesGcm256@No1_NrC7`, the same algorithm as the request. Decrypt it with your private key and the dealer's public key. Inside is the normal reply (`code`, `message`, `data`, `got`, `total`, `last`, `bestHeight`, `bestBlockId`), plus `nonce`, your request's nonce echoed back, and `balance`, your balance in satoshi after this request.

The HTTP header `Code` carries the reply code in the clear. An error found before the server knows who you are, such as a body that is not a cipher (`1013`), comes back as plain JSON. Once it has read your `pubkeyA`, even an error such as `1029` comes back encrypted. If the body has no `cipher` field, it isn't encrypted.

### Encrypted upload (`disk/put`, `disk/carve`)

A file can be large, so an upload isn't wrapped in a JSON cipher. It is streamed as one binary body, sent with `Content-Type: application/x-fc-cipher`:

```
body      = length (4 bytes, big-endian) | header JSON | ciphertext | GCM tag (16 bytes)
header    = {"type":"AsyTwoWay","alg":"EccK1AesGcm256@No1_NrC7",
             "pubkeyA":"<yours>","pubkeyB":"<dealer's>","iv":"<12 random bytes, hex>"}
plaintext = length (4 bytes, big-endian) | request JSON | the file's bytes
```

- The request JSON is the one from step 2 (`url`, `time`, `nonce`, optional `via`), with no `fcdsl`.
- The key and the cipher are the same as for any other request (FTSP11). The ciphertext is one GCM stream over the whole plaintext, with the tag at the very end.
- The server checks the request JSON before it stores anything, and keeps the file only if the tag matches. The reply is encrypted back to you as in step 5. Its `data` holds the stored item, whose `did` is the double SHA-256 of the file.

A plain upload (the file itself as the body) still works on servers that leave `forbidFreeApi` off. It is free and anonymous.

### Paying

Prices are in the service record (`data` of `getService`):

| Parameter | Meaning |
| --- | --- |
| `pricePerKB` | The price, in FCH, of each 1000 bytes of reply. Some APIs cost a multiple of it. |
| `minPayment` | The amount the server asks you to send when your balance runs out. |
| `minCredit` | How far below zero your balance may go, in FCH. |

Each encrypted request is charged to your FID when the reply is sent: the reply size in 1000-byte units (rounded up), times `pricePerKB`, times the API's multiplier. GET requests are free, because the server doesn't know who sent them.

To add to your balance, send FCH to the dealer's FID in an ordinary transaction from your own FID. The server credits whoever sent the coins, once it sees the transaction. To credit a referrer too, add an OP_RETURN with `{"via":"<referrer's FID>"}` to that transaction.

When your balance is below `-minCredit`, requests get `1004`. Its `data.msg` says how much to send and to which FID; `data.cashList` lists coins of yours that could pay, if you have any.

### Codes you will meet

| Code | Meaning |
| --- | --- |
| `1004` | Balance too low: pay the dealer. |
| `1006` | `time` is outside the window: check your clock. |
| `1007` | `nonce` already used. |
| `1013` | The body is not a valid cipher, or the decrypted text is not a valid request. |
| `1018` | `nonce` missing. |
| `1020` | Something else, such as a malformed query; `data` says what. |
| `1029` | The server couldn't decrypt the body: wrong key or algorithm, or the cipher was changed. |
| `1034` | The server answers only encrypted requests (`forbidFreeApi` is on). |

## FAPI

FAPI works differently, because it doesn't run over HTTP.

**Identity and encryption come from the transport.** Requests travel over FUDP. Its handshake proves both FIDs, and every packet after it is encrypted between them (AsyTwoWay, AES-GCM with HKDF-derived keys: the FTSP11 and FTSP13 documents). FUDP also guards against replays. So a FAPI request carries no signature, nonce or time, and needs no encryption of its own.

**The message** is a 4-byte big-endian length, then the JSON header (the request), then optional binary data. The FAPI1 document gives the format, and [FAPI APIs](#fapi-api) lists the request fields.

**Payment** follows the same idea as APIP, with its own rules (the FAPI4 document):

- Each FID has a balance at the server. A new client may go down to −10,000 satoshi before paying; servers may set other limits.
- Pay by sending FCH to the dealer's FID, which is in the service record. The server credits the sender after one confirmation.
- Every reply carries `balance`, `balanceSeq` and `charged`.
- Set `maxCost` on a request to refuse anything dearer. A request you can't afford gets `402`.

**Writing your own client** means implementing FUDP: the handshake, encryption, streams, loss recovery and congestion control (the FUDP0 to FUDP8 documents). That's a sizeable job. Unless you have to, use FC-JDK's `FapiClient` or the FapiClient app from the release.

All the documents named here are on this site's Protocols page, and in the Protocols release on GitHub.
