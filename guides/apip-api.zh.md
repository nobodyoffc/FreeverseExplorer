# APIP API 参考

[ApipServer](#apipserver) 的 HTTP API。此列表取自当前版本的代码。基础地址是服务的 API URL，例如 `https://cid.cash/APIP`。

## 调用方式

每个 API 都有 GET 和 POST 两种形式。

- **GET，参数放在 URL 中。** 便于在浏览器、`curl` 或网页中使用。
  - *开放*：始终无需签名即可应答。
  - *开放\**：无需签名即可应答，除非服务器把 `forbidFreeApi` 设为 `true`；那时需要由 ApipClient 发出的签名请求。
- **POST，请求体加密。** 请求被加密给服务。请使用 FC-JDK 的 `ApipClient`（或 ApipClient 应用），它会替你签名、加密、付费并维持会话。

```
curl 'https://cid.cash/APIP/sn2/bestBlock/v1'
curl 'https://cid.cash/APIP/sn2/blockSearch/v1?size=2&sort=height,desc'
curl 'https://cid.cash/APIP/sn2/blockByHeights/v1?terms=1,height,1,2&fields=height,id'
curl 'https://cid.cash/APIP/sn3/freerByIds/v1?ids=FJYN3D7x4yiLF692WUAe7Vfo2nQpYDNrC7'
curl 'https://cid.cash/APIP/sn18/cashValid/v1?terms=1,owner,FJYN3D7x4yiLF692WUAe7Vfo2nQpYDNrC7&size=10'
```

### URL 参数

GET 参数会被转成 FCDSL 查询：

| 参数 | 格式 | 含义 |
| --- | --- | --- |
| `ids` | `id1,id2,...` | 获取这些 ID（`*ByIds` 类 API）。 |
| `terms` | `<n>,<字段1>,...,<字段n>,<值1>,<值2>,...` | 任一字段等于任一值。`n` 为字段个数。 |
| `match` | `<字段1>,...,<文字>` | 在这些字段中全文匹配。 |
| `part` | `<字段1>,...,<文字>` | 这些字段包含该文字。 |
| `range` | `<字段>,<op>,<值>,...` | 范围；`op` 为 `gt`、`gte`、`lt` 或 `lte`。例如 `range=height,gte,100,lt,200`。 |
| `equals`、`unequals` | `<字段>,<值1>,...` | 等于或不等于这些值。 |
| `exists`、`unexists` | `<字段1>,...` | 字段存在或不存在。 |
| `filter`、`except` | 与 `terms` 相同 | 保留或排除结果。 |
| `sort` | `<字段>,<顺序>,...` | 排序；顺序为 `desc` 或 `asc`。 |
| `size` | 数字 | 每页结果数。 |
| `after` | `v1,v2,...` | 下一页：传入上一次应答中的 `last` 值。 |
| `fields`、`noFields` | `f1,f2,...` | 只返回这些字段，或返回除这些以外的字段。 |
| `entity` | 索引名 | 用于 FCDSL 类 API（`sn1`）：指定索引。 |

其他参数（如 `id`、`message`、`did`）作为该 API 自己的输入传入。

### 应答

```
{"code":0, "message":"Success.", "data":..., "got":10, "total":1234, "last":[...], "bestHeight":3568555, "bestBlockId":"..."}
```

| 代码 | 含义 |
| --- | --- |
| `0` | 成功。 |
| `1004` | 余额不足：请先向服务付费。 |
| `1011` | 没有符合条件的数据。 |
| `1012`、`1013` | 查询或请求体有误。 |
| `1016` | URL 非法。 |
| `1017` | 该 API 不支持此方法（GET 或 POST）。 |
| `1020` | 其他错误，见 `message`。 |
| `1029` | 加密的请求体无法解密。 |

`*OpHistory`、`*RateHistory` 和 `*History` 类 API 读取 [FeipParser](#feipparser) 指南中列出的 `*_history` 索引。

## API 列表

### 服务

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/getService/v1` | 开放 | — | 本 APIP 自己的服务记录。 |
| `/ping/v1` | 开放 | 加密 | 服务是否在线。 |
| `/totals/v1` | 开放 | 加密 | 每个索引的文档数。 |

### FCDSL：任意索引

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn1/entityByIds/v1` | 开放* | 加密 | 按 ID 获取 `entity` 指定索引中的文档。 |
| `/sn1/entitySearch/v1` | 开放* | 加密 | 在 `entity` 指定的索引中检索。 |
| `/sn1/general/v1` | 开放* | 加密 | 在 `entity` 指定的任意索引中检索。 |

### 区块链

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn2/bestBlock/v1` | 开放 | 加密 | 最新区块。 |
| `/sn2/blockByHeights/v1` | 开放* | 加密 | 按高度获取区块：`terms=1,height,<h1>,<h2>`。 |
| `/sn2/blockByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取区块记录。 |
| `/sn2/blockSearch/v1` | 开放* | 加密 | 检索区块记录。 |
| `/sn2/blockTimeHistory/v1` | 开放* | 加密 | 出块间隔的历史。 |
| `/sn2/cashByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取 cash 记录。 |
| `/sn2/cashSearch/v1` | 开放* | 加密 | 检索 cash 记录。 |
| `/sn2/chainInfo/v1` | 开放 | 加密 | 高度、总量、流通量、难度和算力。 |
| `/sn2/difficultyHistory/v1` | 开放* | 加密 | 难度的历史。 |
| `/sn2/hashRateHistory/v1` | 开放* | 加密 | 算力的历史。 |
| `/sn2/multisigByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取多签记录。 |
| `/sn2/multisigSearch/v1` | 开放* | 加密 | 检索多签记录。 |
| `/sn2/opReturnByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取 OP_RETURN 记录。 |
| `/sn2/opReturnSearch/v1` | 开放* | 加密 | 检索 OP_RETURN 记录。 |
| `/sn2/p2shByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取 P2SH 记录。 |
| `/sn2/p2shSearch/v1` | 开放* | 加密 | 检索 P2SH 记录。 |
| `/sn2/txByFid/v1` | 开放* | 加密 | 某个 FID 的交易。 |
| `/sn2/txByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取交易记录。 |
| `/sn2/txSearch/v1` | 开放* | 加密 | 检索交易记录。 |

### Freer（地址与 CID）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn3/avatars/v1` | 开放* | 加密 | FID 的头像 PNG（`ids`）。 |
| `/sn3/checkNobodies/v1` | 开放* | 加密 | 给定 FID 中哪些是 Nobody（私钥已泄露）。 |
| `/sn3/cidAvatarByIds/v1` | 开放* | 加密 | FID 的 CID 和头像。 |
| `/sn3/cidByIds/v1` | 开放* | 加密 | FID 的 CID 信息。 |
| `/sn3/fidCidSeek/v1` | 开放 | 加密 | 包含某段文字的 FID 和 CID：`part=id,<文字>`。 |
| `/sn3/freerByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取 Freer 记录。 |
| `/sn3/freerHistory/v1` | 开放* | 加密 | CID 等身份操作。 |
| `/sn3/freerSearch/v1` | 开放* | 加密 | 检索 Freer 记录。 |
| `/sn3/getAvatar/v1` | 开放 | 加密 | 一个 FID 的头像 PNG。 |
| `/sn3/getFidCid/v1` | 开放 | — | 按完整 FID 或 CID（`id`）获取一个地址。 |
| `/sn3/homeHistory/v1` | 开放* | 加密 | 主页（FEIP9）操作。 |
| `/sn3/nobodyByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取 Nobody 记录。 |
| `/sn3/nobodySearch/v1` | 开放* | 加密 | 检索 Nobody 记录。 |
| `/sn3/noticeFeeHistory/v1` | 开放* | 加密 | 通知费（FEIP10）操作。 |
| `/sn3/reputationHistory/v1` | 开放* | 加密 | 信誉（FEIP16）评价。 |

### 协议（FEIP1）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn4/protocolByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取协议记录。 |
| `/sn4/protocolOpHistory/v1` | 开放* | 加密 | 协议的操作记录。 |
| `/sn4/protocolRateHistory/v1` | 开放* | 加密 | 协议的评分记录。 |
| `/sn4/protocolSearch/v1` | 开放* | 加密 | 检索协议记录。 |

### 代码（FEIP2）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn5/codeByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取代码记录。 |
| `/sn5/codeOpHistory/v1` | 开放* | 加密 | 代码的操作记录。 |
| `/sn5/codeRateHistory/v1` | 开放* | 加密 | 代码的评分记录。 |
| `/sn5/codeSearch/v1` | 开放* | 加密 | 检索代码记录。 |

### 服务（FEIP5）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn6/serviceByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取服务记录。 |
| `/sn6/serviceOpHistory/v1` | 开放* | 加密 | 服务的操作记录。 |
| `/sn6/serviceRateHistory/v1` | 开放* | 加密 | 服务的评分记录。 |
| `/sn6/serviceSearch/v1` | 开放* | 加密 | 检索服务记录。 |

### 应用（FEIP15）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn7/appByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取应用记录。 |
| `/sn7/appOpHistory/v1` | 开放* | 加密 | 应用的操作记录。 |
| `/sn7/appRateHistory/v1` | 开放* | 加密 | 应用的评分记录。 |
| `/sn7/appSearch/v1` | 开放* | 加密 | 检索应用记录。 |

### 广场（FEIP19）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn8/mySquares/v1` | 开放* | 加密 | 某 FID 所在的广场。 |
| `/sn8/squareByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取广场记录。 |
| `/sn8/squareMembers/v1` | 开放* | 加密 | 广场成员。 |
| `/sn8/squareOpHistory/v1` | 开放* | 加密 | 广场的操作记录。 |
| `/sn8/squareSearch/v1` | 开放* | 加密 | 检索广场记录。 |

### 团队（FEIP18）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn9/myTeams/v1` | 开放* | 加密 | 某 FID 所在的团队。 |
| `/sn9/teamByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取团队记录。 |
| `/sn9/teamExMembers/v1` | 开放* | 加密 | 团队的前成员。 |
| `/sn9/teamMembers/v1` | 开放* | 加密 | 团队成员。 |
| `/sn9/teamOpHistory/v1` | 开放* | 加密 | 团队的操作记录。 |
| `/sn9/teamOtherPersons/v1` | 开放* | 加密 | 团队的其他相关人员（受邀、申请等）。 |
| `/sn9/teamRateHistory/v1` | 开放* | 加密 | 团队的评分记录。 |
| `/sn9/teamSearch/v1` | 开放* | 加密 | 检索团队记录。 |

### 箱子（FEIP13）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn10/boxByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取箱子记录。 |
| `/sn10/boxHistory/v1` | 开放* | 加密 | 箱子的操作记录。 |
| `/sn10/boxSearch/v1` | 开放* | 加密 | 检索箱子记录。 |

### 联系人（FEIP12）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn11/contactByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取联系人记录。 |
| `/sn11/contactSearch/v1` | 开放* | 加密 | 检索联系人记录。 |
| `/sn11/contactsDeleted/v1` | 开放* | 加密 | 某高度以来删除的联系人。 |

### 密文（FEIP17）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn12/secretByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取密文记录。 |
| `/sn12/secretSearch/v1` | 开放* | 加密 | 检索密文记录。 |
| `/sn12/secretsDeleted/v1` | 开放* | 加密 | 某高度以来删除的密文。 |

### 邮件（FEIP7）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn13/mailByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取邮件记录。 |
| `/sn13/mailSearch/v1` | 开放* | 加密 | 检索邮件记录。 |
| `/sn13/mailThread/v1` | 开放* | 加密 | 两个 FID 之间的邮件。 |
| `/sn13/mailsDeleted/v1` | 开放* | 加密 | 某高度以来删除的邮件。 |

### 证明（FEIP14）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn14/proofByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取证明记录。 |
| `/sn14/proofHistory/v1` | 开放* | 加密 | 证明的操作记录。 |
| `/sn14/proofSearch/v1` | 开放* | 加密 | 检索证明记录。 |

### 声明（FEIP8）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn15/statementByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取声明记录。 |
| `/sn15/statementSearch/v1` | 开放* | 加密 | 检索声明记录。 |

### 通证（FEIP20）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn16/myTokens/v1` | 开放* | 加密 | 某 FID 持有的通证。 |
| `/sn16/tokenByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取通证记录。 |
| `/sn16/tokenHistory/v1` | 开放* | 加密 | 通证的操作记录。 |
| `/sn16/tokenHolderSearch/v1` | 开放* | 加密 | 检索通证持有者。 |
| `/sn16/tokenHoldersByIds/v1` | 开放* | 加密 | 按 ID 获取通证持有记录。 |
| `/sn16/tokenSearch/v1` | 开放* | 加密 | 检索通证记录。 |

### 密码工具

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn17/addresses/v1` | 开放 | 加密 | 同一密钥在 FCH、BTC、ETH、LTC、DOGE 等链上的地址。 |
| `/sn17/checkSum4Hex/v1` | 开放* | 加密 | 十六进制数据（`message`）的 4 字节校验和。 |
| `/sn17/encrypt/v1` | 开放 | 加密 | 用公钥或 FID 加密消息。 |
| `/sn17/hexToBase58/v1` | 开放* | 加密 | 十六进制转 Base58。 |
| `/sn17/keccakSha3Hex/v1` | 开放* | 加密 | 十六进制数据的 Keccak SHA3。 |
| `/sn17/ripemd160Hex/v1` | 开放* | 加密 | 十六进制数据的 RIPEMD-160。 |
| `/sn17/sha256/v1` | 开放* | 加密 | 文本的 SHA-256。 |
| `/sn17/sha256Hex/v1` | 开放* | 加密 | 十六进制数据的 SHA-256。 |
| `/sn17/sha256x2/v1` | 开放* | 加密 | 文本的双重 SHA-256。 |
| `/sn17/sha256x2Hex/v1` | 开放* | 加密 | 十六进制数据的双重 SHA-256。 |
| `/sn17/verify/v1` | 开放* | 加密 | 验证签名。 |

### 钱包

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn18/balanceByIds/v1` | 开放* | 加密 | FID 的余额。 |
| `/sn18/broadcastTx/v1` | 开放 | 加密 | 广播已签名的原始交易。 |
| `/sn18/cashValid/v1` | 开放 | 加密 | 未花费的 cash（UTXO），例如 `terms=1,owner,<FID>`。 |
| `/sn18/decodeTx/v1` | 开放* | 加密 | 解码原始交易。 |
| `/sn18/feeRate/v1` | 开放* | 加密 | 当前费率。 |
| `/sn18/getUtxo/v1` | 开放* | 加密 | 某地址足以支付某金额的 cash。 |
| `/sn18/offLineTx/v1` | 开放* | 加密 | 离线构建交易所需的数据。 |
| `/sn18/unconfirmed/v1` | 开放* | 加密 | FID（`ids`）在内存池中的未确认情况。 |
| `/sn18/unconfirmedCashes/v1` | 开放* | 加密 | FID 的未确认 cash。 |

### NID（FEIP11）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn19/nidSearch/v1` | 开放* | 加密 | 检索 NID 记录。 |
| `/sn19/oidByNids/v1` | 开放* | 加密 | NID 指向的 ID。 |

### Webhook

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn20/hookNewCashByFids/v1` | 开放* | 加密 | 订阅 FID 的新 cash（webhook）。 |

### 动态

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn21/newsByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取动态记录。 |
| `/sn21/newsSearch/v1` | 开放* | 加密 | 检索动态记录。 |

### 文本（FEIP21）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn22/textByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取文本记录。 |
| `/sn22/textOpHistory/v1` | 开放* | 加密 | 文本的操作记录。 |
| `/sn22/textRateHistory/v1` | 开放* | 加密 | 文本的评分记录。 |
| `/sn22/textSearch/v1` | 开放* | 加密 | 检索文本记录。 |

### 评论（FEIP22）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn23/remarkByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取评论记录。 |
| `/sn23/remarkOpHistory/v1` | 开放* | 加密 | 评论的操作记录。 |
| `/sn23/remarkRateHistory/v1` | 开放* | 加密 | 评论的评分记录。 |
| `/sn23/remarkSearch/v1` | 开放* | 加密 | 检索评论记录。 |

### 声音（FEIP23）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn24/soundByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取声音记录。 |
| `/sn24/soundOpHistory/v1` | 开放* | 加密 | 声音的操作记录。 |
| `/sn24/soundRateHistory/v1` | 开放* | 加密 | 声音的评分记录。 |
| `/sn24/soundSearch/v1` | 开放* | 加密 | 检索声音记录。 |

### 图片（FEIP24）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn25/imageByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取图片记录。 |
| `/sn25/imageOpHistory/v1` | 开放* | 加密 | 图片的操作记录。 |
| `/sn25/imageRateHistory/v1` | 开放* | 加密 | 图片的评分记录。 |
| `/sn25/imageSearch/v1` | 开放* | 加密 | 检索图片记录。 |

### 视频（FEIP25）

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/sn26/videoByIds/v1` | 开放* | 加密 | 按 ID（`ids`）获取视频记录。 |
| `/sn26/videoOpHistory/v1` | 开放* | 加密 | 视频的操作记录。 |
| `/sn26/videoRateHistory/v1` | 开放* | 加密 | 视频的评分记录。 |
| `/sn26/videoSearch/v1` | 开放* | 加密 | 检索视频记录。 |

### DISK 文件

| 路径 | GET | POST | 用途 |
| --- | --- | --- | --- |
| `/disk/carve/v1` | — | 签名 | 永久存储文件（POST，签名）。 |
| `/disk/check/v1` | 开放* | 加密 | 文件是否已存储。 |
| `/disk/get/v1` | 开放* | 加密 | 按 DID（`did`）获取文件。 |
| `/disk/list/v1` | 开放* | 加密 | 列出已存储的文件。 |
| `/disk/put/v1` | — | 签名 | 存储文件（POST，签名）。 |

## 其他分组

以下接口由同一个 WAR 为特定应用和集成提供，列出仅为完整；通用客户端请使用上面的 API。

| 路径 | 用途 |
| --- | --- |
| `/circulating`、`/totalSupply`、`/freecashInfo`、`/richlist`、`/nodeList` | 供交易所和币种收录网站使用的简单应答：流通量、总量、链摘要、持币大户、已连接节点。开放 GET。 |
| `/mycoins/v1/...` | MyCoins 钱包应用。 |
| `/swapHall/v1/...` | 兑换大厅。 |
| `/sn2/v1/...`、`/sn3/v1/...`、`/sn18/v1/...` | Nabox 钱包集成（签名的 POST 请求体）。 |
| `/nerve/...` | NERVE 集成。 |
