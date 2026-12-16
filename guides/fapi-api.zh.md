# FAPI API 参考

[FapiServer](#fapiserver) 的 API，按组件列出。此列表取自当前版本的代码。

FAPI 不是 HTTP。请求通过 FUDP（加密的 UDP 传输，必要时改用 TCP）在两个 FID 之间传送。服务器从 FUDP 会话得知调用者身份，因此请求不需要签名。身份和付费的原理见 [加密请求与付费](#requests)。请使用以下客户端之一：

- **FC-JDK**：`FapiClient` 类（Java）。
- **FapiClient**：发布包中的控制台应用，常用 API 都有菜单。
- **Freer** 及其他 Freeverse 应用，内部使用 FAPI。

完整的方法定义（参数、应答、限制和收费）见 FAPI 协议文档：FAPI1（核心）、FAPI2（FCDSL 查询）以及 FAPI11 至 FAPI16（每个组件一份）。可在本站“协议”页面或 GitHub 上的 Protocols 发布中找到。

## 请求与应答

请求是一个 JSON 对象，后面可以附带二进制数据：

```
{
  "id": "req-1711612800000-a1b2c3d4",
  "api": "base.getByIds",
  "fcdsl": { "entity": "block", "ids": ["000000000000034a7d..."] }
}
```

| 字段 | 用途 |
| --- | --- |
| `api` | `组件.方法`，如 `base.search` 或 `disk.get`。 |
| `fcdsl` | 查询条件，用于查询类方法（`getByIds`、`search`、`list` 等）。 |
| `params` | 参数，用于操作类方法（`put`、`get`、`relay` 等）。一个请求不能同时带 `fcdsl` 和 `params`。 |
| `sid` | 一台服务器承载多个服务时，指定哪一个。 |
| `via` | 如果服务分享费用，收取一份费用的 FID。 |
| `maxCost` | 调用者愿为此请求支付的上限，单位聪。 |
| `dataSize`、`dataHash` | JSON 之后附带的二进制数据的大小和 SHA-256，例如 `disk.put` 的文件。 |

应答：

```
{"requestId":"req-...", "code":0, "message":"Success", "data":..., "got":20, "total":500, "last":[...],
 "bestHeight":1234567, "balance":10000000, "charged":50000}
```

`balance` 是调用者在该服务的预付余额，`charged` 是本次请求的费用。

| 代码 | 含义 |
| --- | --- |
| `0` | 成功。 |
| `400` | 请求有误：参数缺失或无效。 |
| `402` | 需要付费：余额不足，或费用超过 `maxCost`。 |
| `403` | 禁止访问，或超出信用额度。 |
| `404` | 没有该组件、方法或数据。 |
| `405` | 该组件没有此方法。 |
| `409` | 冲突，例如请求 ID 重复。 |
| `413` | 数据过大。 |
| `429` | 请求过多：稍后重试。 |
| `500`、`502`、`503`、`504` | 服务器错误；上游（Elasticsearch、节点）出错或超时；组件未就绪。 |

## BASE：链上与 FEIP 数据（FAPI11）

仅完整服务器提供。

| API | 用途 |
| --- | --- |
| `base.getByIds` | 按 ID 获取任意索引中的文档：`fcdsl.entity` 指定索引（见 [FchParser](#fchparser) 和 [FeipParser](#feipparser) 的索引列表），`fcdsl.ids` 指定 ID（最多 100 个）。 |
| `base.search` | 用 FCDSL 查询检索任意索引，可排序、分页。 |
| `base.freerByIds` | 地址（FID）及实时计算的余额和币天。 |
| `base.totals` | 每个索引的文档数。 |
| `base.health` | Elasticsearch 和节点是否可用。 |
| `base.balanceByIds` | FID 的余额。 |
| `base.cashValid` | 未花费的 cash（UTXO）。 |
| `base.getUtxo` | 标准格式的 UTXO。 |
| `base.chainInfo` | 高度、算力和难度。 |
| `base.blockTimeHistory` | 出块间隔的历史。 |
| `base.difficultyHistory` | 难度的历史。 |
| `base.hashRateHistory` | 算力的历史。 |
| `base.unconfirmed` | FID 在内存池中的未确认情况。 |
| `base.unconfirmedCashes` | 未确认的 cash。 |
| `base.broadcastTx` | 广播已签名的原始交易。 |
| `base.decodeTx` | 解码原始交易。 |
| `base.estimateFee` | 估算交易费。 |

## DISK：文件（FAPI12）

文件以 DID 命名，即其内容的双重 SHA-256。

| API | 用途 |
| --- | --- |
| `disk.put` | 限期存储文件（二进制请求）。 |
| `disk.carve` | 永久存储文件（二进制请求）。 |
| `disk.get` | 按 DID 获取文件（二进制应答），支持分段获取。 |
| `disk.check` | 文件是否存在及其元数据（最多 200 个 DID）。 |
| `disk.list` | 用 FCDSL 查询检索已存储的文件。 |

## DOCK：给离线用户的消息（FAPI13）

| API | 用途 |
| --- | --- |
| `dock.put` | 为一个或多个接收者存放数据（二进制请求）。 |
| `dock.get` | 按 ID 获取一项（二进制应答）。 |
| `dock.fetch` | 列出调用者的条目，数据内联（Base64）。 |
| `dock.list` | 列出调用者的条目，仅元数据。 |
| `dock.check` | 查看条目状态，不下载。 |
| `dock.delete` | 发送者删除条目（部分退款）。 |
| `dock.extend` | 发送者延长条目的保存期。 |

## MAP：节点的可达地址（FAPI14）

| API | 用途 |
| --- | --- |
| `map.register` | 登记调用者的网络地址（以服务器所见为准）。无参数。 |
| `map.find` | 查找某 FID 登记的地址。 |
| `map.unregister` | 删除调用者的登记。 |
| `map.list` | 列出全部登记（管理用）。 |
| `map.stats` | 登记统计。 |

## ROAD：节点间中继（FAPI15）

ROAD 需要同一服务器上有 MAP。

| API | 用途 |
| --- | --- |
| `road.relay` | 通过中继向一个或多个 FID 发送数据。 |
| `road.forward` | 接收另一台 ROAD 服务器转来的数据（服务器之间）。 |
| `road.stats` | 中继统计。 |

## CALL：语音与视频通话（FAPI16）

中继只转发加密的媒体，无法读取内容。音视频帧不以请求的形式传送。

| API | 谁调用 | 用途 |
| --- | --- | --- |
| `call.create` | 主持人 | 发起通话或会议。 |
| `call.register` | 主持人，一对一通话 | 被叫接听后交出入场密钥。 |
| `call.join` | 任何人 | 证明持有通话密钥后加入。 |
| `call.leave` | 参与者 | 离开。 |
| `call.control` | 主持人 | 静音、锁定静音、移出、置顶、取消置顶、移交主持人、结束。 |
| `call.hand` | 参与者 | 举手或放下。 |
| `call.rekey` | 主持人，会议 | 开始新的密钥周期。 |
| `call.prove` | 参与者 | 证明持有新周期的密钥。 |
| `call.report` | 参与者 | 报告下行丢包。 |
| `call.info` | 任何人 | 通话是否开启、有多少人。 |
| `call.stats` | 任何人 | 运营统计。 |
