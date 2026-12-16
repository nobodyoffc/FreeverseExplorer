# FapiServer：安装与运行

FapiServer 通过 FUDP（Freeverse 的 UDP 传输协议）提供 FAPI 服务。Freer 等应用凭服务器地址和 SID（它在链上发布的服务 Service 的 ID）连接它。它可以运行以下组件：

| 组件 | 功能 | 是否需要本地链数据 |
| --- | --- | --- |
| `BASE@No1_NrC7` | 链上与 FEIP 数据：检索、余额、cash、广播交易。 | 需要 |
| `DISK@No1_NrC7` | 按 DID 存储和提供文件。 | 不需要 |
| `DOCK@No1_NrC7` | 为离线用户暂存消息。 | 不需要 |
| `MAP@No1_NrC7`、`ROAD@No1_NrC7` | 节点间中继与路由。ROAD 需要同一服务器上有 MAP。 | 不需要 |
| `CALL@No1_NrC7` | 语音、视频通话中继。 | 不需要 |

各组件的 API 见 [FAPI API](#fapi-api)。

服务器分两种：

- **完整服务器。** 有自己的链数据：同一台机器上运行 Freecash 节点、Elasticsearch、[FchParser](#fchparser) 和 [FeipParser](#feipparser)。可以运行包括 BASE 在内的全部组件。
- **轻服务器**（`--light`）。没有本地链数据，通过一个**上游** FAPI 服务器读取所需的链上信息。可运行 CALL、DISK、DOCK、ROAD 和 MAP，不能运行 BASE。

## 需要准备

| 项目 | 完整服务器 | 轻服务器 |
| --- | --- | --- |
| Java 17 或更高 | 需要 | 需要 |
| `FapiServer.jar`，从 <https://github.com/nobodyoffc/Freeverse/releases> 或本站“下载”页获取 | 需要 | 需要 |
| 开启 RPC 的 Freecash 节点（`freecash.conf` 中设置 `server=1`、`rpcuser`、`rpcpassword`） | 需要 | 不需要 |
| Elasticsearch 8.x，且 FchParser 和 FeipParser 已到达最新高度 | 需要 | 不需要 |
| 上游 FAPI 服务器（地址和 SID） | 不需要 | 需要 |
| 公网 IP 或域名，FAPI 端口（默认 8500）的 **UDP 和 TCP** 均已开放 | 需要 | 需要 |
| 一个持有少量 FCH 的 Freecash 地址（FID），用于在链上发布服务 | 需要 | 需要 |

## 1. 工作目录

给 FapiServer 单独建一个目录，与解析器分开。它的密钥、设置和数据都放在这里：

| 路径 | 内容 |
| --- | --- |
| `config/config.json` | 加密保存的密钥和 API 账户。 |
| `config/<SID>_settings.json` | 该服务的设置。 |
| `db/` | 余额（含预写日志和快照）、DOCK、DISK 元数据、MAP 条目。 |
| `db/disk/` | DISK 存储的文件，除非另设目录（`diskDir`）。 |
| `fudp_data/<FID>/` | FUDP 节点数据。 |
| `logs/` | 日志文件，如 `fapiServer.log`。 |

```
mkdir -p ~/freeverse/fapi
cp FapiServer.jar ~/freeverse/fapi/
cd ~/freeverse/fapi
```

## 2. 开放端口

FapiServer 监听其服务 API 地址中的端口，默认 8500，同时监听 UDP 和 TCP（TCP 上的 FUDP，用于屏蔽 UDP 的网络）。请在防火墙中同时开放，例如：

```
sudo ufw allow 8500/udp
sudo ufw allow 8500/tcp
```

如需使用其他 TCP 端口，启动 Java 时加 `-Dfapi.tcpPort=<端口>`；`-Dfapi.tcpPort=0` 关闭 TCP。

## 3. 首次启动

每次启动都要输入密码，所以请在 `tmux` 或 `screen` 中运行：

```
tmux new -s fapi
cd ~/freeverse/fapi
java -jar FapiServer.jar            # 完整服务器
java -jar FapiServer.jar --light    # 轻服务器
```

首次启动会引导你完成设置：

1. **新密码**，用于加密 `config/config.json`。
2. **服务商（dealer）FID**：运行该服务并收取费用的地址。添加一个新 FID，然后导入它的私钥或新建一个。请备份私钥。
3. **连接。**
   - 完整服务器：Freecash 节点 RPC（直接回车即为 `http://127.0.0.1:8332`，再输入 `rpcuser` 和 `rpcpassword`），以及 Elasticsearch（直接回车即为 `http://127.0.0.1:9200`；如开启安全认证，再输入用户名和密码）。
   - 轻服务器：上游 FAPI 服务器。如果列表中没有，输入它的地址（如 `fudp://fapi.cid.cash:8500`）和 SID。
4. **Publish a new service?（发布新服务？）** 回答 `y`，见下一步。

以后每次启动，它会先让你选择自己的服务；首次启动时还没有服务，所以跳过这个问题。

## 4. 在链上发布服务

每个 FAPI 服务器都由 Freecash 链上的一条服务（Service，FEIP）记录描述。客户端从这里得知服务器的地址、组件和价格。

回答 `y` 后，FapiServer 会逐项询问服务字段，并打印一段 OP_RETURN JSON 文本。重要字段：

- **type（类型）**：`FAPI@No1_NrC7`。
- **dealer pubkey**：服务商 FID 的公钥。
- **stdName、desc、ver**：用户看到的名称、描述和版本。
- **components（组件）**：每行一个，例如 `BASE@No1_NrC7`、`DISK@No1_NrC7`、`DOCK@No1_NrC7`、`CALL@No1_NrC7`。轻服务器不能列出 BASE。
- **API URL**：客户端连接的地址，如 `fudp://fapi.example.com:8500`。这里的端口就是服务器监听的端口。
- **waiters、protocols、codes、services**：可选。
- **定价**：用户支付的费用，例如每 KB 的价格。

然后：

1. 检查打印出的 JSON，需要时修改。
2. 用 Freer 或 FeipClient，**从将拥有该服务的 FID** 发送一笔交易，把它作为 OP_RETURN。
3. 等待交易进入区块、服务出现在链上。完整服务器要等自己的 FchParser 和 FeipParser 将其索引；也可以在本站的“服务”页面查看。
4. 回到 FapiServer，输入 **SID**：发布该服务的那笔交易的 txid。

FapiServer 随后加载服务中声明的组件，启动 FUDP 节点，并显示：

```
FAPI Server started successfully
  Service SID: <SID>
  Local FID: <服务商 FID>
  Port: 8500
  Components: ...
```

## 5. 主菜单

| 菜单项 | 用途 |
| --- | --- |
| Manage service | 查看和管理服务。 |
| Balance & Income | 用户余额、收入与结算。 |
| Update services | 打印更新服务的 OP_RETURN（新地址、组件、价格）。像发布文本一样由所有者发送。 |
| Component status | 显示各组件状态和 API 数量。 |
| Settings | 密码、API 账户、FAPI 服务器设置、显示私钥。 |
| Console Log | 在终端中显示或隐藏日志。 |
| DDoS Defence | 限速与封禁。 |
| DOCK Forward、DISK Sync | 与其他服务器转发 DOCK 消息、同步 DISK 文件。 |

## 6. 日常运维

- **再次启动。** 运行 jar（轻服务器加 `--light`），输入密码，选择你的服务。之后不再询问即可启动。
- **停止。** 从菜单退出（`0`）。`Ctrl+C`、`kill` 和关闭终端也会正常关闭数据库，但最好从菜单退出。
- **完整服务器：** 保持 FchParser 和 FeipParser 一直运行。BASE 的回答只与其索引一样新。
- **修改地址、组件或价格：** 使用 **Update services**，由所有者发送打印出的文本，等待其被索引。
- **迁移到另一台主机：** `java -jar FapiServer.jar --export`、`--import <迁移包>` 和 `--check-disk` 可连同余额和 DISK 文件迁移服务。同一服务任何时候只能运行一份：两份会使余额分裂。

## 常见问题

| 现象 | 处理 |
| --- | --- |
| `Port 8500 is already in use` | 另一个 FapiServer（或其他程序）占用了该端口。停止它，或用 **Update services** 发布另一个端口。 |
| “No any service on chain of the dealer” | 服务尚未被索引，或由另一个 FID 发送。等待出块，核对 SID，并确认解析器已到达最新高度。 |
| “A light server runs CALL, DISK, DOCK, ROAD or MAP...” | 轻服务器的服务中没有它能运行的组件。请更新服务。 |
| 客户端连接超时 | 确认该端口的 UDP 和 TCP 已开放，且服务中的 API URL 是可访问的地址。 |
| 导入的服务器拒绝启动 | `--import` 之后，它要等 DISK 文件全部复制完成；完整服务器还要等解析器到达导出时的高度。按提示操作。 |
