# FchParser：安装与运行

FchParser 读取 Freecash 全节点的区块文件，把区块、交易、cash（UTXO）、地址等链上数据写入 Elasticsearch。它还把发现的每一条 OP_RETURN 写入 `opreturn/opreturn*.byte` 文件，供 [FeipParser](#feipparser) 接着解析。

FchParser 是搭建任何完整 Freeverse 服务器的第一步。FeipParser 和完整版 FapiServer 都依赖它写入的数据。

## 需要准备

| 项目 | 说明 |
| --- | --- |
| Java 17 或更高 | `java -version` 应显示 17 或更高。 |
| Freecash 全节点 | 已同步到最新高度。FchParser 直接读取它的 `blocks/` 目录（`blk*.dat` 文件），所以必须运行在同一台机器上。 |
| Elasticsearch 8.x | 本机可访问，默认地址 `http://127.0.0.1:9200`。 |
| 磁盘空间 | 节点区块、Elasticsearch 索引和 `opreturn/` 文件都会随链增长。 |
| `FchParser.jar` | 从 <https://github.com/nobodyoffc/Freeverse/releases> 的最新版本下载，或从本站“下载”页下载。 |

## 1. 准备 Freecash 节点

运行 Freecash 全节点并等待它同步到最新高度。FchParser 默认在 `~/fc_data/blocks` 查找区块文件；如果节点数据在别处，第 4 步中再设置路径。

完整版 FapiServer 还要通过 RPC 访问节点。如果打算运行它，现在就在节点的 `freecash.conf` 中开启 RPC：

```
server=1
rpcuser=<用户名>
rpcpassword=<强密码>
```

## 2. 准备 Elasticsearch

安装并启动 Elasticsearch 8.x。FchParser 在第一次解析时会自己创建索引。

- 单机部署时，最简单的做法是让 Elasticsearch 以普通 HTTP 监听 `127.0.0.1:9200`。
- 如果保留 Elasticsearch 的安全认证，请准备好用户名和密码，FchParser 会询问。
- 给 Elasticsearch 足够的堆内存和磁盘。为整条链建立索引是整个部署中最重的工作。

## 3. 建立工作目录

FchParser 把所有东西放在启动它的目录里：

| 路径 | 内容 |
| --- | --- |
| `config/config.json` | 加密保存的密钥和 API 账户，由你的密码保护。 |
| `config/Chain_settings.json` | FchParser 的设置（区块目录、Elasticsearch 账户）。 |
| `opreturn/` | 供 FeipParser 读取的 `opreturn*.byte` 文件。 |
| `logs/` | 日志文件。 |

建议两个解析器共用一个目录，这样 FeipParser 无需额外设置就能找到 `opreturn/` 文件：

```
mkdir -p ~/freeverse/parsers
cp FchParser.jar FeipParser.jar ~/freeverse/parsers/
cd ~/freeverse/parsers
```

## 4. 首次启动

FchParser 是交互式程序，每次启动都要输入密码。请在可以随时回来的终端中运行，例如 `tmux` 或 `screen`：

```
tmux new -s fch
cd ~/freeverse/parsers
java -jar FchParser.jar
```

首次启动时它会询问：

1. **新密码。** 用于加密 `config/config.json`。请妥善保管：以后每次启动都要输入，同一目录下的其他 Freeverse 工具也使用这个文件。
2. **Elasticsearch 账户。** 输入地址（直接回车即为 `http://127.0.0.1:9200`）；如果开启了安全认证，再输入用户名和密码。

随后出现主菜单：

```
  1  Start new parse              从头解析
  2  Restart from interruption    中断后继续
  3  Manually start from a height 从指定高度开始
  4  Repair Freer balances        修复地址余额
  5  Settings                     设置
  0  Exit                         退出
```

如果节点的区块文件不在 `~/fc_data/blocks`，请先进入 **Settings → Check settings**，把 `listenPath` 设为节点的 `blocks` 目录。

## 5. 解析区块链

第一次请选择 **1 Start new parse**。它会两次要求确认，因为它会**删除 FchParser 的全部索引和全部 `opreturn*.byte` 文件**，然后从 0 号区块重新开始。如果区块目录中没有 `blk00000.dat`，它会拒绝开始。

首次解析耗时很长，视机器性能需要数小时到数天。到达最新高度后，FchParser 会继续运行，节点每写入一个新区块就解析一个。

它会暂缓处理最新的若干区块（默认 30 个，即 `reorgProtect` 设置），以便在链重组时可以干净地回滚。

## 6. 日常运维

- **停止后重启。** 启动 jar，输入密码，选择 **2 Restart from interruption**。它从 Elasticsearch 中的最佳区块回退一个区块后继续。千万不要用 **Start new parse** 来继续，那会清空一切。
- **从指定高度开始。** **3 Manually start from a height** 会回滚到该高度后再解析。仅在日志或恢复指南要求时使用。
- **修复地址余额。** **4 Repair Freer balances** 会重新计算“余额不等于收入减支出”的地址。执行前先停止其他正在运行的 FchParser。
- **日志。** 查看工作目录下的 `logs/`，大多数停顿的原因都记录在那里。
- **离开 tmux**：按 `Ctrl+B` 再按 `D`；用 `tmux attach -t fch` 回来。

## Elasticsearch 索引

FchParser 创建并写入以下索引。**Start new parse** 会删除并重建全部索引。

| 索引 | 内容 |
| --- | --- |
| `block` | 每个区块一条：高度、时间、大小、手续费、币天销毁（CDD）、交易列表。 |
| `block_mark` | 每个区块在节点 `blk*.dat` 文件中的位置，以及是否在最佳链上。用于续解析和回滚。 |
| `tx` | 交易：输入与输出（花费和产生的 cash）、手续费、CDD、OP_RETURN 摘要。 |
| `cash` | 每个输出（UTXO）：所有者、金额、产生与花费信息，未花费时 `valid` 为真。 |
| `freer` | 每个地址（FID）一条：公钥、余额、收入、支出、CDD、同一密钥在其他链上的地址。FeipParser 会加入 FEIP 字段（CID、主人、主页等）。 |
| `opreturn` | 每条 OP_RETURN 及其签名者、接收者和高度。 |
| `multisig` | 多签地址及其成员和 `m`/`n`。 |
| `p2sh` | P2SH 地址及其赎回脚本。 |

查看进度：`curl 'http://127.0.0.1:9200/block/_count'` 返回已解析的区块数，约为最佳高度加一。

## 常见问题

| 现象 | 处理 |
| --- | --- |
| `blk00000.dat isn't found` | `listenPath` 不对。在 **Settings → Check settings** 中修改。 |
| 连不上 Elasticsearch | 确认它在运行，且地址、用户名、密码正确。 |
| 一启动就提示 “A password is required” 并退出 | 程序在没有终端的情况下启动（例如从无输入的脚本启动）。请在 `tmux` 或 `screen` 中运行。 |
| 解析到最新高度后停住等待 | 正常现象，它在等待节点写入下一个区块。 |

## 下一步

在同一目录中启动 [FeipParser](#feipparser)，它读取 FchParser 写出的 `opreturn/` 文件。
