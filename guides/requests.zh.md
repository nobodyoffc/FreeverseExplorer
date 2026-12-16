# 加密请求与付费

客户端如何证明自己的身份、保护请求内容并付费，适用于 [APIP](#apip-api) 和 [FAPI](#fapi-api)。如果你用 Java 以外的语言编写客户端，请阅读本文。用 Java 的话，FC-JDK 的 `ApipClient` 和 `FapiClient` 会替你完成这一切。

## APIP

### 三种调用方式

| 方式 | 服务器眼中的你 | 是否计费 | 用途 |
| --- | --- | --- | --- |
| GET，URL 参数 | 匿名 | 否 | 读取公开数据。见 [APIP API](#apip-api)。 |
| POST，加密请求体 | 你加密所用密钥对应的 FID | 是，从你的余额扣除 | 私密查询；服务器设置 `forbidFreeApi` 后，所有 API 都用这种方式。 |
| POST，明文请求体 | — | — | 不接受：服务器回复 `1013 Invalid CryptoDataByte format`。 |

服务器把 `forbidFreeApi` 设为 `true` 后，标为“开放\*”的 API 不再应答明文请求，而是返回 `1034`，请改用加密 POST。

### 加密 POST 步骤

**1. 获取 dealer 的公钥。** 它在服务记录里：

```
curl 'https://cid.cash/APIP/getService/v1'
```

取 `data.dealerPubkey`（加密的目标公钥）和 `data.dealer`（付费的目标 FID）。

**2. 把请求写成 JSON。**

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

| 字段 | 规则 |
| --- | --- |
| `url` | 你要 POST 到的完整 URL。 |
| `time` | 你的时钟，毫秒。必须在服务器时钟的 `windowTime` 范围内（默认 5 分钟），否则返回 `1006`。 |
| `nonce` | 随机的 32 位正整数，每个请求都要新的。重复使用返回 `1007`；缺少返回 `1018`。 |
| `fcdsl` | 查询，用 FCDSL 的 JSON 形式（见 FAPI2 文档）。API 在查询之外的参数（即 GET 中多出的 URL 参数）放在 `fcdsl.other` 中，是字符串到字符串的映射。 |
| `via` | 可选。把你带来的应用或推荐人的 FID；它从你的消费中获得分成。 |

**3. 加密给 dealer。** 用你的私钥和 dealer 的公钥，AsyTwoWay 模式，算法为 `EccK1AesGcm256@No1_NrC7`：secp256k1 密钥协商，再经 HKDF，再用 AES-256-GCM 加密。FTSP11 文档（连同 FTSP12、FTSP13）逐字节规定了它，FTSP 的 vectors 文件夹里有测试向量。结果是一个 JSON 对象，它就是请求体：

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

| 字段 | 内容 |
| --- | --- |
| `cipher` | 加密后的请求，末尾附 16 字节 GCM 认证标签，Base64。 |
| `pubkeyA` | 你的公钥，十六进制。服务器由它得出你的 FID：这个 FID 就是你的身份，也是付费的账户。 |
| `pubkeyB` | dealer 的公钥，十六进制。 |
| `iv` | 12 个随机字节，十六进制，每个请求都要新的。 |

只有 dealer 能读出请求内容。别人也无法以你的名义发送请求，因为生成密文需要你的私钥；密文在途中被改动，解密就会失败（`1029`）。

> 旧客户端用 `EccK1AesCbc256@No1_NrC7`（AES-CBC，见 FTSP15 文档）加密请求。服务器仍然接受，但它无法发现密文被改动，新客户端不要使用。

**4. POST** 到该 API 的 URL。服务器读取原始请求体，Content-Type 无关紧要。

**5. 解密回复。** 回复是同样形式的 JSON 对象，由 dealer 加密回给你：`type` 为 `AsyTwoWay`，`alg` 为 `EccK1AesGcm256@No1_NrC7`，与请求相同。用你的私钥和 dealer 的公钥解密，里面就是普通的回复（`code`、`message`、`data`、`got`、`total`、`last`、`bestHeight`、`bestBlockId`），另有 `nonce`（原样返回你请求中的 nonce）和 `balance`（本次请求后你的余额，单位聪）。

HTTP 头 `Code` 以明文携带回复码。在服务器知道你是谁之前发现的错误，例如请求体不是密文（`1013`），以明文 JSON 返回。服务器一旦读到你的 `pubkeyA`，即使是 `1029` 这样的错误也会加密返回。回复中没有 `cipher` 字段，就说明它没有加密。

### 加密上传（`disk/put`、`disk/carve`）

文件可能很大，所以上传不用 JSON 密文包裹，而是作为一个二进制请求体流式发送，`Content-Type: application/x-fc-cipher`：

```
body      = 长度（4 字节，大端）| 头部 JSON | 密文 | GCM 标签（16 字节）
header    = {"type":"AsyTwoWay","alg":"EccK1AesGcm256@No1_NrC7",
             "pubkeyA":"<你的公钥>","pubkeyB":"<dealer 的公钥>","iv":"<12 个随机字节，十六进制>"}
plaintext = 长度（4 字节，大端）| 请求 JSON | 文件字节
```

- 请求 JSON 就是第 2 步的那个（`url`、`time`、`nonce`，可选 `via`），不含 `fcdsl`。
- 密钥和加密方式与其他请求相同（FTSP11）。密文是对整个明文的一个 GCM 流，标签在最末尾。
- 服务器在存储之前先检查请求 JSON，并且只有标签匹配才保留文件。回复和第 5 步一样加密回给你，其 `data` 是存储后的条目，`did` 是文件的双重 SHA-256。

在未开启 `forbidFreeApi` 的服务器上，明文上传（请求体就是文件本身）仍然可用，免费且匿名。

### 付费

价格在服务记录中（`getService` 的 `data`）：

| 参数 | 含义 |
| --- | --- |
| `pricePerKB` | 回复每 1000 字节的价格，单位 FCH。有些 API 的价格是它的倍数。 |
| `minPayment` | 余额用完时服务器要求你支付的金额。 |
| `minCredit` | 你的余额最多可以低于零多少，单位 FCH。 |

每个加密请求在发送回复时计费到你的 FID：回复大小按 1000 字节为单位（向上取整），乘以 `pricePerKB`，再乘以该 API 的倍数。GET 请求免费，因为服务器不知道是谁发出的。

充值方法：从你自己的 FID 用一笔普通交易向 dealer 的 FID 转 FCH。服务器看到这笔交易后，把金额记到付款人名下。要同时给推荐人记账，在这笔交易中加一个 OP_RETURN：`{"via":"<推荐人的 FID>"}`。

余额低于 `-minCredit` 时，请求返回 `1004`。其中 `data.msg` 说明要付多少、付给哪个 FID；如果你有可用的币，`data.cashList` 会列出来。

### 常见返回码

| 返回码 | 含义 |
| --- | --- |
| `1004` | 余额不足：向 dealer 付款。 |
| `1006` | `time` 超出时间窗口：检查你的时钟。 |
| `1007` | `nonce` 已被使用。 |
| `1013` | 请求体不是有效的密文，或解密后的内容不是有效的请求。 |
| `1018` | 缺少 `nonce`。 |
| `1020` | 其他错误，例如查询格式不对；`data` 中有说明。 |
| `1029` | 服务器无法解密请求体：密钥或算法不对，或密文被改动。 |
| `1034` | 服务器只应答加密请求（开启了 `forbidFreeApi`）。 |

## FAPI

FAPI 的方式不同，因为它不走 HTTP。

**身份和加密由传输层提供。** 请求通过 FUDP 传输。FUDP 握手证明双方的 FID，之后的每个数据包都在双方之间加密（AsyTwoWay，AES-GCM，密钥经 HKDF 派生：见 FTSP11 和 FTSP13 文档）。FUDP 还能防重放。所以 FAPI 请求不带签名、nonce 或时间，也不需要另外加密。

**消息格式**是 4 字节大端长度，接着是 JSON 头（即请求），最后是可选的二进制数据。格式见 FAPI1 文档，请求字段见 [FAPI API](#fapi-api)。

**付费**与 APIP 思路相同，规则自成一套（见 FAPI4 文档）：

- 每个 FID 在服务器上有一个余额。新客户端在付款前可以透支到 −10,000 聪；服务器可以设定其他额度。
- 向 dealer 的 FID 转 FCH 即可充值，dealer 在服务记录中。交易得到一个确认后，服务器给付款人记账。
- 每个回复都带有 `balance`、`balanceSeq` 和 `charged`。
- 在请求中设置 `maxCost`，可拒绝超过该价格的执行。余额不够时返回 `402`。

**自己编写客户端**意味着要实现 FUDP：握手、加密、流、丢包恢复和拥塞控制（FUDP0 到 FUDP8 文档）。这是不小的工作量。除非必要，请使用 FC-JDK 的 `FapiClient`，或发布包中的 FapiClient 应用。

本文提到的所有文档都在本站的“协议”页面，以及 GitHub 上的 Protocols 发布中。
