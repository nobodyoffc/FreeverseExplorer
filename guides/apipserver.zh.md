# ApipServer 与 ApipManager：安装与运行

APIP 提供与 FAPI 服务器相同的链上数据和 FEIP 数据，但走的是普通的 **HTTP(S)**。适用于无法使用 FUDP 的场合：网页（本浏览器就读取 APIP）、用 `curl` 的脚本，以及其他 HTTP 客户端。

它由两部分组成：

| 部分 | 说明 |
| --- | --- |
| **ApipServer** | Web 服务本身，是一个在 Tomcat 中运行的 WAR 文件。 |
| **ApipManager** | 控制台工具。负责设置服务（密钥、连接、链上服务），写出告诉 ApipServer 设置文件位置的配置文件，以后还用来管理账户、价格和索引。 |

ApipServer 是完整服务器：和完整版 [FapiServer](#fapiserver) 一样，需要自己的链数据。

## 需要准备

| 项目 | 说明 |
| --- | --- |
| Java 17 或更高 | Tomcat 和 ApipManager 都需要。 |
| 开启 RPC 的 Freecash 节点 | `freecash.conf` 中设置 `server=1`、`rpcuser`、`rpcpassword`。见 [FchParser](#fchparser) 指南。 |
| Elasticsearch 8.x | [FchParser](#fchparser) 和 [FeipParser](#feipparser) 在运行且已到达最新高度。 |
| Redis | 可访问，默认 `127.0.0.1:6379`。ApipManager 通过 Redis 把密钥交给 ApipServer，ApipServer 也在其中保存会话和计数。 |
| Tomcat 10.1 或更高 | ApipServer 使用 Jakarta Servlet 6，Tomcat 9 无法运行。 |
| `ApipServer.war` 和 `ApipManager.jar` | 从 <https://github.com/nobodyoffc/Freeverse/releases> 的最新版本下载，或从本站“下载”页下载。 |
| 域名和 HTTPS | 公开服务时建议使用：让 Tomcat 位于负责 HTTPS 的反向代理（nginx、Caddy、Cloudflare）之后。 |
| 持有少量 FCH 的 Freecash 地址（FID） | 用于在链上发布服务。 |

## 1. ApipManager 的工作目录

给 ApipManager 单独建一个目录，其中保存：

| 路径 | 内容 |
| --- | --- |
| `config/config.json` | 加密保存的密钥和 API 账户。 |
| `config/<SID>_settings.json` | APIP 服务的设置。 |
| `APIP_config.json` | 由 ApipManager 写出，告诉 ApipServer 上面两个文件的位置。 |
| `db/` | 本地数据库（账户、余额）。 |
| `logs/` | 日志文件。 |

```
mkdir -p ~/freeverse/apip
cp ApipManager.jar ~/freeverse/apip/
cd ~/freeverse/apip
```

运行 Tomcat 的用户必须能读写这些文件，因为 ApipServer 打开的是同一套设置和数据库。

## 2. 用 ApipManager 完成设置

在 `tmux` 或 `screen` 中运行：

```
tmux new -s apip
cd ~/freeverse/apip
java -jar ApipManager.jar
```

首次启动会询问：

1. **新密码**，用于加密 `config/config.json`。
2. **服务商（dealer）FID**：运行该服务并收取费用的地址。添加一个新 FID，然后导入私钥或新建一个。请备份私钥。
3. **连接**：
   - Redis（直接回车即为 `http://127.0.0.1:6379`；只有 Redis 设了密码才需输入密码），
   - Freecash 节点 RPC（直接回车即为 `http://127.0.0.1:8332`，再输入 `rpcuser` 和 `rpcpassword`），
   - Elasticsearch（直接回车即为 `http://127.0.0.1:9200`；如开启安全认证，再输入用户名和密码）。
4. **Publish a new service?（发布新服务？）** 回答 `y`。

### 在链上发布服务

ApipManager 逐项询问服务字段，并打印一段 OP_RETURN JSON 文本：

- **type（类型）**：`APIP`。
- **dealer pubkey**：服务商 FID 的公钥。
- **stdName、desc、ver**：用户看到的名称、描述和版本。
- **API URL**：服务的公开地址，如 `https://apip.example.com/APIP`。
- **定价**和**服务参数**：用户支付的费用。

用 Freer 或 FeipClient，从将拥有该服务的 FID 发送一笔交易，把这段 JSON 作为 OP_RETURN。等交易进入区块并被你的解析器索引后，输入 **SID**：这笔交易的 txid。

随后 ApipManager 创建它的 Elasticsearch 索引，并显示：

```
Copy the file of 'APIP_config.json' to the bin directory of Tomcat.
```

在第 3 步中照做。接着出现菜单：

| 菜单项 | 用途 |
| --- | --- |
| Manage service | 查看服务；获取更新或停止服务的 OP_RETURN。 |
| Manage account | 用户余额、收入及其分配。 |
| Manage indices | 创建或重置 APIP 自己的索引。 |
| Repair address | 重建指定 FID 的各种地址形式。 |
| Reset nPrice | 设置每个 API 的价格倍数。 |
| Settings | 密码、API 账户，以及 `forbidFreeApi` 等设置（默认 `false`：免费 API 开放）。 |

**启动 ApipServer 前请退出 ApipManager**（按 `0`，再按 `q`）。两者打开同一套本地数据库，不能同时运行。后启动的一方会报错：“Cannot open the ... database ... Make sure no other instance is running.”

## 3. 在 Tomcat 中部署 ApipServer

1. 安装 Tomcat 10.1 或更高版本，并把 `CATALINA_HOME` 设为其目录。
2. 把 WAR 复制为 `APIP.war`，使服务位于 `/APIP`：
   ```
   cp ApipServer.war $CATALINA_HOME/webapps/APIP.war
   ```
3. 把 `APIP_config.json` 复制到 Tomcat **启动时所在的目录**。ApipServer 在 Tomcat 的工作目录中查找它。最简单的做法是放在 `bin/` 中，并始终从那里启动 Tomcat：
   ```
   cp ~/freeverse/apip/APIP_config.json $CATALINA_HOME/bin/
   cd $CATALINA_HOME/bin && ./startup.sh
   ```
   如果 Tomcat 作为 systemd 服务运行，请把文件放在该服务的 `WorkingDirectory` 中。
4. 查看 `$CATALINA_HOME/logs/catalina.out`。启动成功时以 `The APIP server initiated.` 结尾。

## 4. 检查

```
curl http://127.0.0.1:8080/APIP/ping/v1
curl http://127.0.0.1:8080/APIP/getService/v1
curl http://127.0.0.1:8080/APIP/totals/v1
curl http://127.0.0.1:8080/APIP/sn2/chainInfo/v1
```

每个都返回带 `"code":0` 和当前 `bestHeight` 的 JSON。然后通过代理访问公开地址，例如 `https://apip.example.com/APIP/ping/v1`。

除非把 `forbidFreeApi` 设为 `true`，每个 API 也接受参数放在 URL 中的 GET 查询；POST 请求则携带由 FC-JDK 的 `ApipClient` 生成的加密请求体。完整列表和查询参数见 [APIP API](#apip-api)。

## 5. 日常运维

- **保持解析器运行。** APIP 的回答只与其索引一样新。
- **重启。** 从同一目录重启 Tomcat。ApipServer 启动时不需要密码：它从 Redis 读取 ApipManager 留下的密钥。
- **管理。** 停止 Tomcat（或停止 APIP 应用），运行 ApipManager 完成操作后退出，再启动 Tomcat。
- **更新 WAR。** 替换 `webapps/APIP.war`，Tomcat 会重新部署。请阅读发布说明：有些版本需要新索引或重新解析。
- **修改地址或价格。** 在 ApipManager 中使用 **Manage service**，由所有者发送打印出的 OP_RETURN，等待其被索引。

## APIP 自己的索引

ApipManager 在同一个 Elasticsearch 中创建以下索引，名称前加 SID 的前六个字符（SID 以 `0093f0…` 开头时为 `0093f0_order`）：

| 索引 | 内容 |
| --- | --- |
| `<sid6>_order` | 用户向服务的付款。 |
| `<sid6>_balance` | 保存的用户余额。 |
| `<sid6>_reward` | 分配给服务利益相关方的收入。 |
| `<sid6>_webhook` | Webhook 订阅。 |
| `<sid6>_swap_state`、`_swap_lp`、`_swap_pending`、`_swap_finished`、`_swap_price` | 兑换大厅数据。 |

链上数据和 FEIP 数据都来自 [FchParser](#fchparser) 和 [FeipParser](#feipparser) 的索引。

## 常见问题

| 现象 | 处理 |
| --- | --- |
| Tomcat 日志中出现 `Failed to read the config file of APIP_config.json` | 文件不在 Tomcat 的工作目录中。把它复制过去，或从存放它的目录启动 Tomcat。 |
| `Cannot open the ... database ... Make sure no other instance is running` | ApipManager（或另一个 Tomcat）仍在运行。退出它，再重启 Tomcat。 |
| Tomcat 日志中出现 `Check the config file for web server.` | ApipServer 无法从 Redis 取得密钥。确认 Redis 在运行；如果 Redis 丢失了数据，再运行一次 ApipManager 后退出，然后重启 Tomcat。 |
| 访问 `/APIP/...` 返回 `404` | WAR 没有以 `APIP.war` 部署，或 Tomcat 低于 10.1。 |
| 网页发出的请求被拦截 | ApipServer 已发送 CORS 头。检查代理是否原样转发，且没有自己再加一份。 |
