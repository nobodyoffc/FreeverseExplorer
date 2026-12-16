# FAPI API reference

The APIs of [FapiServer](#fapiserver), by component. This list is taken from the code of the current release.

FAPI is not HTTP. Requests travel over FUDP, an encrypted UDP transport (with TCP as a fallback), between two FIDs. The server knows who is calling from the FUDP session, so requests carry no signature. How identity and payment work is explained in [Encrypted requests and payment](#requests). Use one of these clients:

- **FC-JDK**: the `FapiClient` class (Java).
- **FapiClient**: a console app from the release, with menus for the common APIs.
- **Freer** and the other Freeverse apps, which use FAPI internally.

The full method definitions (parameters, replies, limits and charges) are in the FAPI protocol documents: FAPI1 (core), FAPI2 (FCDSL queries), and FAPI11 to FAPI16 (one per component). Find them on this site's Protocols page, or in the Protocols release on GitHub.

## Request and reply

A request is a JSON object, optionally followed by binary data:

```
{
  "id": "req-1711612800000-a1b2c3d4",
  "api": "base.getByIds",
  "fcdsl": { "entity": "block", "ids": ["000000000000034a7d..."] }
}
```

| Field | Use |
| --- | --- |
| `api` | `component.method`, such as `base.search` or `disk.get`. |
| `fcdsl` | The query, for query methods (`getByIds`, `search`, `list` and others). |
| `params` | The parameters, for operation methods (`put`, `get`, `relay` and others). A request never has both `fcdsl` and `params`. |
| `sid` | Which service, when one server hosts several. |
| `via` | A FID that receives a share of the fee, if the service shares fees. |
| `maxCost` | The most the caller will pay for this request, in satoshi. |
| `dataSize`, `dataHash` | Size and SHA-256 of binary data sent after the JSON, for example a file for `disk.put`. |

The reply:

```
{"requestId":"req-...", "code":0, "message":"Success", "data":..., "got":20, "total":500, "last":[...],
 "bestHeight":1234567, "balance":10000000, "charged":50000}
```

`balance` is the caller's prepaid balance at this service and `charged` is the cost of this request.

| Code | Meaning |
| --- | --- |
| `0` | Success. |
| `400` | Bad request: a missing or invalid parameter. |
| `402` | Payment required: the balance is too low, or the cost is above `maxCost`. |
| `403` | Forbidden, or over the credit limit. |
| `404` | No such component, method or data. |
| `405` | No such method on this component. |
| `409` | Conflict, such as a repeated request ID. |
| `413` | Data too large. |
| `429` | Too many requests: back off and retry. |
| `500`, `502`, `503`, `504` | Server error; an upstream (Elasticsearch, the node) failed or timed out; the component is not ready. |

## BASE: chain and FEIP data (FAPI11)

Full servers only.

| API | What |
| --- | --- |
| `base.getByIds` | Documents of any index by ID: `fcdsl.entity` names the index (see the [FchParser](#fchparser) and [FeipParser](#feipparser) index lists), `fcdsl.ids` the IDs (at most 100). |
| `base.search` | Search any index with an FCDSL query, sort and page. |
| `base.freerByIds` | Addresses (FIDs) with their balance and coin-days computed live. |
| `base.totals` | Document counts of every index. |
| `base.health` | Whether Elasticsearch and the node are reachable. |
| `base.balanceByIds` | Balances of FIDs. |
| `base.cashValid` | Unspent cashes (UTXOs). |
| `base.getUtxo` | UTXOs in the standard format. |
| `base.chainInfo` | Height, hash rate and difficulty. |
| `base.blockTimeHistory` | Block intervals over time. |
| `base.difficultyHistory` | Difficulty over time. |
| `base.hashRateHistory` | Hash rate over time. |
| `base.unconfirmed` | Mempool summary of FIDs. |
| `base.unconfirmedCashes` | Unconfirmed cashes. |
| `base.broadcastTx` | Broadcast a signed raw transaction. |
| `base.decodeTx` | Decode a raw transaction. |
| `base.estimateFee` | Estimate a transaction's fee. |

## DISK: files (FAPI12)

Files are named by their DID, the double SHA-256 of their content.

| API | What |
| --- | --- |
| `disk.put` | Store a file for a limited time (binary request). |
| `disk.carve` | Store a file permanently (binary request). |
| `disk.get` | Get a file by DID (binary reply); ranges are supported. |
| `disk.check` | Whether files exist, with their metadata (up to 200 DIDs). |
| `disk.list` | Search stored files with an FCDSL query. |

## DOCK: messages for offline users (FAPI13)

| API | What |
| --- | --- |
| `dock.put` | Leave data for one or more recipients (binary request). |
| `dock.get` | Get an item by ID (binary reply). |
| `dock.fetch` | List the caller's items with the data inline (Base64). |
| `dock.list` | List the caller's items, metadata only. |
| `dock.check` | An item's status, without downloading it. |
| `dock.delete` | The sender removes an item (partly refunded). |
| `dock.extend` | The sender extends an item's lifetime. |

## MAP: where peers can be reached (FAPI14)

| API | What |
| --- | --- |
| `map.register` | Register the caller's network address, as the server sees it. No parameters. |
| `map.find` | Look up the registered addresses of a FID. |
| `map.unregister` | Remove the caller's registration. |
| `map.list` | List every registration (for administration). |
| `map.stats` | Registration counts. |

## ROAD: relaying between peers (FAPI15)

ROAD needs MAP on the same server.

| API | What |
| --- | --- |
| `road.relay` | Send data to one or more FIDs through the relay. |
| `road.forward` | Take data forwarded by another ROAD server (server to server). |
| `road.stats` | Relay counters. |

## CALL: voice and video calls (FAPI16)

The relay forwards encrypted media and cannot read it. Audio and video frames do not travel as requests.

| API | Who | What |
| --- | --- | --- |
| `call.create` | host | Open a call or meeting. |
| `call.register` | host, one-to-one calls | Give the admission key once the callee has answered. |
| `call.join` | anyone | Join, proving the call key. |
| `call.leave` | participant | Leave. |
| `call.control` | host | Mute, lock a mute, remove, pin, unpin, hand over the host role, end. |
| `call.hand` | participant | Raise or lower one's hand. |
| `call.rekey` | host, meetings | Start a new key epoch. |
| `call.prove` | participant | Prove the new epoch's key. |
| `call.report` | participant | Report downlink loss. |
| `call.info` | anyone | Whether a call is open and how many are in it. |
| `call.stats` | anyone | Operator counters. |
