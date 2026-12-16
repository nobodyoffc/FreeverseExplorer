# APIP API reference

The HTTP APIs of [ApipServer](#apipserver). This list is taken from the code of the current release. The base URL is the service's API URL, for example `https://cid.cash/APIP`.

## How to call

Every API has a GET form and a POST form.

- **GET with URL parameters.** Easy to use from a browser, `curl` or a web page.
  - *open*: always answers without a signature.
  - *open\**: answers without a signature unless the server sets `forbidFreeApi` to `true`. Then use the encrypted POST.
- **POST with an encrypted body.** The request is encrypted to the service with your key, which tells the server who you are, and is charged to your balance. FC-JDK's `ApipClient` (or the ApipClient app) does this for you; to write your own, see [Encrypted requests and payment](#requests).

```
curl 'https://cid.cash/APIP/sn2/bestBlock/v1'
curl 'https://cid.cash/APIP/sn2/blockSearch/v1?size=2&sort=height,desc'
curl 'https://cid.cash/APIP/sn2/blockByHeights/v1?terms=1,height,1,2&fields=height,id'
curl 'https://cid.cash/APIP/sn3/freerByIds/v1?ids=FJYN3D7x4yiLF692WUAe7Vfo2nQpYDNrC7'
curl 'https://cid.cash/APIP/sn18/cashValid/v1?terms=1,owner,FJYN3D7x4yiLF692WUAe7Vfo2nQpYDNrC7&size=10'
```

### URL parameters

The GET parameters are turned into an FCDSL query:

| Parameter | Form | Meaning |
| --- | --- | --- |
| `ids` | `id1,id2,...` | Get these IDs (the `*ByIds` APIs). |
| `terms` | `<n>,<field1>,...,<fieldn>,<value1>,<value2>,...` | Any of the fields equals any of the values. `n` is the number of fields. |
| `match` | `<field1>,...,<text>` | Full-text match in the fields. |
| `part` | `<field1>,...,<text>` | The fields contain the text. |
| `range` | `<field>,<op>,<value>,...` | A range; `op` is `gt`, `gte`, `lt` or `lte`. Example: `range=height,gte,100,lt,200`. |
| `equals`, `unequals` | `<field>,<value1>,...` | Equal, or not equal, to the values. |
| `exists`, `unexists` | `<field1>,...` | The fields are present or missing. |
| `filter`, `except` | same form as `terms` | Keep or drop results. |
| `sort` | `<field>,<order>,...` | Sort order; `order` is `desc` or `asc`. |
| `size` | number | Results per page. |
| `after` | `v1,v2,...` | Next page: pass the `last` values of the previous reply. |
| `fields`, `noFields` | `f1,f2,...` | Return only these fields, or all but these. |
| `entity` | index name | For the FCDSL APIs (`sn1`): which index. |

Any other parameter (such as `id`, `message` or `did`) is passed to the API as its own input.

### Replies

```
{"code":0, "message":"Success.", "data":..., "got":10, "total":1234, "last":[...], "bestHeight":3568555, "bestBlockId":"..."}
```

| Code | Meaning |
| --- | --- |
| `0` | Success. |
| `1004` | Insufficient balance: pay the service first. |
| `1011` | No data meeting the conditions. |
| `1012`, `1013` | Bad query or bad request body. |
| `1016` | Illegal URL. |
| `1017` | This method (GET or POST) is not available for this API. |
| `1020` | Other error; `message` says which. |
| `1029` | The encrypted body could not be decrypted. |

The `*OpHistory`, `*RateHistory` and `*History` APIs read the `*_history` indices listed in the [FeipParser](#feipparser) guide.

## APIs

### Service

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/getService/v1` | open | — | This APIP's own Service record. |
| `/ping/v1` | open | encrypted | Is the service up. |
| `/totals/v1` | open | encrypted | Document counts of every index. |

### FCDSL: any index

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn1/entityByIds/v1` | open* | encrypted | Documents of the index named by `entity`, by ID. |
| `/sn1/entitySearch/v1` | open* | encrypted | Search the index named by `entity`. |
| `/sn1/general/v1` | open* | encrypted | Search any index named by `entity`. |

### Blockchain

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn2/bestBlock/v1` | open | encrypted | The newest block. |
| `/sn2/blockByHeights/v1` | open* | encrypted | Blocks by height: `terms=1,height,<h1>,<h2>`. |
| `/sn2/blockByIds/v1` | open* | encrypted | Block records by ID (`ids`). |
| `/sn2/blockSearch/v1` | open* | encrypted | Search block records. |
| `/sn2/blockTimeHistory/v1` | open* | encrypted | Block intervals over time. |
| `/sn2/cashByIds/v1` | open* | encrypted | Cash records by ID (`ids`). |
| `/sn2/cashSearch/v1` | open* | encrypted | Search cash records. |
| `/sn2/chainInfo/v1` | open | encrypted | Height, supply, circulation, difficulty and hash rate. |
| `/sn2/difficultyHistory/v1` | open* | encrypted | Difficulty over time. |
| `/sn2/hashRateHistory/v1` | open* | encrypted | Hash rate over time. |
| `/sn2/multisigByIds/v1` | open* | encrypted | Multisig records by ID (`ids`). |
| `/sn2/multisigSearch/v1` | open* | encrypted | Search multisig records. |
| `/sn2/opReturnByIds/v1` | open* | encrypted | OP_RETURN records by ID (`ids`). |
| `/sn2/opReturnSearch/v1` | open* | encrypted | Search OP_RETURN records. |
| `/sn2/p2shByIds/v1` | open* | encrypted | P2SH records by ID (`ids`). |
| `/sn2/p2shSearch/v1` | open* | encrypted | Search P2SH records. |
| `/sn2/txByFid/v1` | open* | encrypted | Transactions of one FID. |
| `/sn2/txByIds/v1` | open* | encrypted | Transaction records by ID (`ids`). |
| `/sn2/txSearch/v1` | open* | encrypted | Search transaction records. |

### Freer (addresses and CIDs)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn3/avatars/v1` | open* | encrypted | Avatar PNGs of FIDs (`ids`). |
| `/sn3/checkNobodies/v1` | open* | encrypted | Which of the given FIDs are Nobody (key leaked). |
| `/sn3/cidAvatarByIds/v1` | open* | encrypted | CIDs and avatars of FIDs. |
| `/sn3/cidByIds/v1` | open* | encrypted | CID information of FIDs. |
| `/sn3/fidCidSeek/v1` | open | encrypted | FIDs and CIDs that contain a fragment: `part=id,<text>`. |
| `/sn3/freerByIds/v1` | open* | encrypted | Freer records by ID (`ids`). |
| `/sn3/freerHistory/v1` | open* | encrypted | CID and other identity operations. |
| `/sn3/freerSearch/v1` | open* | encrypted | Search freer records. |
| `/sn3/getAvatar/v1` | open | encrypted | The avatar PNG of one FID. |
| `/sn3/getFidCid/v1` | open | — | One address by its full FID or CID (`id`). |
| `/sn3/homeHistory/v1` | open* | encrypted | Home (FEIP9) operations. |
| `/sn3/nobodyByIds/v1` | open* | encrypted | Nobody records by ID (`ids`). |
| `/sn3/nobodySearch/v1` | open* | encrypted | Search Nobody records. |
| `/sn3/noticeFeeHistory/v1` | open* | encrypted | Notice-fee (FEIP10) operations. |
| `/sn3/reputationHistory/v1` | open* | encrypted | Reputation (FEIP16) ratings. |

### Protocol (FEIP1)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn4/protocolByIds/v1` | open* | encrypted | Protocol records by ID (`ids`). |
| `/sn4/protocolOpHistory/v1` | open* | encrypted | Protocol operations. |
| `/sn4/protocolRateHistory/v1` | open* | encrypted | Ratings of protocol records. |
| `/sn4/protocolSearch/v1` | open* | encrypted | Search protocol records. |

### Code (FEIP2)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn5/codeByIds/v1` | open* | encrypted | Code records by ID (`ids`). |
| `/sn5/codeOpHistory/v1` | open* | encrypted | Code operations. |
| `/sn5/codeRateHistory/v1` | open* | encrypted | Ratings of code records. |
| `/sn5/codeSearch/v1` | open* | encrypted | Search code records. |

### Service (FEIP5)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn6/serviceByIds/v1` | open* | encrypted | Service records by ID (`ids`). |
| `/sn6/serviceOpHistory/v1` | open* | encrypted | Service operations. |
| `/sn6/serviceRateHistory/v1` | open* | encrypted | Ratings of service records. |
| `/sn6/serviceSearch/v1` | open* | encrypted | Search service records. |

### App (FEIP15)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn7/appByIds/v1` | open* | encrypted | App records by ID (`ids`). |
| `/sn7/appOpHistory/v1` | open* | encrypted | App operations. |
| `/sn7/appRateHistory/v1` | open* | encrypted | Ratings of app records. |
| `/sn7/appSearch/v1` | open* | encrypted | Search app records. |

### Square (FEIP19)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn8/mySquares/v1` | open* | encrypted | Squares an FID belongs to. |
| `/sn8/squareByIds/v1` | open* | encrypted | Square records by ID (`ids`). |
| `/sn8/squareMembers/v1` | open* | encrypted | Members of squares. |
| `/sn8/squareOpHistory/v1` | open* | encrypted | Square operations. |
| `/sn8/squareSearch/v1` | open* | encrypted | Search square records. |

### Team (FEIP18)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn9/myTeams/v1` | open* | encrypted | Teams an FID belongs to. |
| `/sn9/teamByIds/v1` | open* | encrypted | Team records by ID (`ids`). |
| `/sn9/teamExMembers/v1` | open* | encrypted | Former members of teams. |
| `/sn9/teamMembers/v1` | open* | encrypted | Members of teams. |
| `/sn9/teamOpHistory/v1` | open* | encrypted | Team operations. |
| `/sn9/teamOtherPersons/v1` | open* | encrypted | Other people of teams (invited, applying and so on). |
| `/sn9/teamRateHistory/v1` | open* | encrypted | Ratings of team records. |
| `/sn9/teamSearch/v1` | open* | encrypted | Search team records. |

### Box (FEIP13)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn10/boxByIds/v1` | open* | encrypted | Box records by ID (`ids`). |
| `/sn10/boxHistory/v1` | open* | encrypted | Box operations. |
| `/sn10/boxSearch/v1` | open* | encrypted | Search box records. |

### Contact (FEIP12)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn11/contactByIds/v1` | open* | encrypted | Contact records by ID (`ids`). |
| `/sn11/contactSearch/v1` | open* | encrypted | Search contact records. |
| `/sn11/contactsDeleted/v1` | open* | encrypted | Contacts deleted since a height. |

### Secret (FEIP17)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn12/secretByIds/v1` | open* | encrypted | Secret records by ID (`ids`). |
| `/sn12/secretSearch/v1` | open* | encrypted | Search secret records. |
| `/sn12/secretsDeleted/v1` | open* | encrypted | Secrets deleted since a height. |

### Mail (FEIP7)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn13/mailByIds/v1` | open* | encrypted | Mail records by ID (`ids`). |
| `/sn13/mailSearch/v1` | open* | encrypted | Search mail records. |
| `/sn13/mailThread/v1` | open* | encrypted | The mails between two FIDs. |
| `/sn13/mailsDeleted/v1` | open* | encrypted | Mails deleted since a height. |

### Proof (FEIP14)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn14/proofByIds/v1` | open* | encrypted | Proof records by ID (`ids`). |
| `/sn14/proofHistory/v1` | open* | encrypted | Proof operations. |
| `/sn14/proofSearch/v1` | open* | encrypted | Search proof records. |

### Statement (FEIP8)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn15/statementByIds/v1` | open* | encrypted | Statement records by ID (`ids`). |
| `/sn15/statementSearch/v1` | open* | encrypted | Search statement records. |

### Token (FEIP20)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn16/myTokens/v1` | open* | encrypted | Tokens an FID holds. |
| `/sn16/tokenByIds/v1` | open* | encrypted | Token records by ID (`ids`). |
| `/sn16/tokenHistory/v1` | open* | encrypted | Token operations. |
| `/sn16/tokenHolderSearch/v1` | open* | encrypted | Search token holders. |
| `/sn16/tokenHoldersByIds/v1` | open* | encrypted | Token holder records by ID. |
| `/sn16/tokenSearch/v1` | open* | encrypted | Search token records. |

### Crypto tools

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn17/addresses/v1` | open | encrypted | The addresses of one key on FCH, BTC, ETH, LTC, DOGE and other chains. |
| `/sn17/checkSum4Hex/v1` | open* | encrypted | 4-byte checksum of hex (`message`). |
| `/sn17/encrypt/v1` | open | encrypted | Encrypt a message to a public key or FID. |
| `/sn17/hexToBase58/v1` | open* | encrypted | Hex to Base58. |
| `/sn17/keccakSha3Hex/v1` | open* | encrypted | Keccak SHA3 of hex. |
| `/sn17/ripemd160Hex/v1` | open* | encrypted | RIPEMD-160 of hex. |
| `/sn17/sha256/v1` | open* | encrypted | SHA-256 of text. |
| `/sn17/sha256Hex/v1` | open* | encrypted | SHA-256 of hex. |
| `/sn17/sha256x2/v1` | open* | encrypted | Double SHA-256 of text. |
| `/sn17/sha256x2Hex/v1` | open* | encrypted | Double SHA-256 of hex. |
| `/sn17/verify/v1` | open* | encrypted | Verify a signature. |

### Wallet

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn18/balanceByIds/v1` | open* | encrypted | Balances of FIDs. |
| `/sn18/broadcastTx/v1` | open | encrypted | Broadcast a signed raw transaction. |
| `/sn18/cashValid/v1` | open | encrypted | Unspent cashes (UTXOs), for example `terms=1,owner,<FID>`. |
| `/sn18/decodeTx/v1` | open* | encrypted | Decode a raw transaction. |
| `/sn18/feeRate/v1` | open* | encrypted | The current fee rate. |
| `/sn18/getUtxo/v1` | open* | encrypted | Cashes of an address enough for an amount. |
| `/sn18/offLineTx/v1` | open* | encrypted | Data for building a transaction offline. |
| `/sn18/unconfirmed/v1` | open* | encrypted | Mempool summary of FIDs (`ids`). |
| `/sn18/unconfirmedCashes/v1` | open* | encrypted | Unconfirmed cashes of FIDs. |

### NID (FEIP11)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn19/nidSearch/v1` | open* | encrypted | Search NID records. |
| `/sn19/oidByNids/v1` | open* | encrypted | The IDs that NIDs point to. |

### Webhook

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn20/hookNewCashByFids/v1` | open* | encrypted | Subscribe to new cashes of FIDs (webhook). |

### News

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn21/newsByIds/v1` | open* | encrypted | News records by ID (`ids`). |
| `/sn21/newsSearch/v1` | open* | encrypted | Search news records. |

### Text (FEIP21)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn22/textByIds/v1` | open* | encrypted | Text records by ID (`ids`). |
| `/sn22/textOpHistory/v1` | open* | encrypted | Text operations. |
| `/sn22/textRateHistory/v1` | open* | encrypted | Ratings of text records. |
| `/sn22/textSearch/v1` | open* | encrypted | Search text records. |

### Remark (FEIP22)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn23/remarkByIds/v1` | open* | encrypted | Remark records by ID (`ids`). |
| `/sn23/remarkOpHistory/v1` | open* | encrypted | Remark operations. |
| `/sn23/remarkRateHistory/v1` | open* | encrypted | Ratings of remark records. |
| `/sn23/remarkSearch/v1` | open* | encrypted | Search remark records. |

### Sound (FEIP23)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn24/soundByIds/v1` | open* | encrypted | Sound records by ID (`ids`). |
| `/sn24/soundOpHistory/v1` | open* | encrypted | Sound operations. |
| `/sn24/soundRateHistory/v1` | open* | encrypted | Ratings of sound records. |
| `/sn24/soundSearch/v1` | open* | encrypted | Search sound records. |

### Image (FEIP24)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn25/imageByIds/v1` | open* | encrypted | Image records by ID (`ids`). |
| `/sn25/imageOpHistory/v1` | open* | encrypted | Image operations. |
| `/sn25/imageRateHistory/v1` | open* | encrypted | Ratings of image records. |
| `/sn25/imageSearch/v1` | open* | encrypted | Search image records. |

### Video (FEIP25)

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/sn26/videoByIds/v1` | open* | encrypted | Video records by ID (`ids`). |
| `/sn26/videoOpHistory/v1` | open* | encrypted | Video operations. |
| `/sn26/videoRateHistory/v1` | open* | encrypted | Ratings of video records. |
| `/sn26/videoSearch/v1` | open* | encrypted | Search video records. |

### DISK files

| Path | GET | POST | What |
| --- | --- | --- | --- |
| `/disk/carve/v1` | — | open\* or encrypted | Store a file permanently. The body is the file, plain or as an [encrypted upload](#requests). |
| `/disk/check/v1` | open* | encrypted | Whether files are stored. |
| `/disk/get/v1` | open* | encrypted | Get a file by DID (`did`). |
| `/disk/list/v1` | open* | encrypted | List stored files. |
| `/disk/put/v1` | — | open\* or encrypted | Store a file. The body is the file, plain or as an [encrypted upload](#requests). |

## Other groups

These are served by the same WAR for particular apps and integrations. They are listed for completeness; general clients should use the APIs above.

| Paths | For |
| --- | --- |
| `/circulating`, `/totalSupply`, `/freecashInfo`, `/richlist`, `/nodeList` | Plain answers for exchanges and coin listing sites: circulating supply, total supply, chain summary, top holders, connected nodes. Open GET. |
| `/mycoins/v1/...` | The MyCoins wallet apps. |
| `/swapHall/v1/...` | The swap hall. |
