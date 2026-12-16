# FeipParser：安装与运行

FeipParser 读取 [FchParser](#fchparser) 保存在 `opreturn/opreturn*.byte` 中的 OP_RETURN 数据，把其中的 FEIP 操作转成 Elasticsearch 中可检索的记录：CID 与名称、联系人、邮件、密文、群组与团队、协议、代码、服务与应用、通证、声明、证明、文本、图片等各种 FEIP 类型。链发生重组时，它能回滚相应操作。

## 需要准备

| 项目 | 说明 |
| --- | --- |
| Java 17 或更高 | `java -version` 应显示 17 或更高。 |
| 正在运行的 FchParser | FeipParser 读取它的 `opreturn/` 文件和链索引（如 `freer`）。 |
| 与 FchParser 相同的 Elasticsearch | FeipParser 的索引与 FchParser 的索引放在一起。 |
| `FeipParser.jar` | 从 <https://github.com/nobodyoffc/Freeverse/releases> 的最新版本下载，或从本站“下载”页下载。 |

## 1. 工作目录

最简单的做法是让 FeipParser 与 FchParser **在同一个目录**运行（见 FchParser 指南第 3 步）。这样它默认就能找到 `opreturn/`，并可共用 `config/config.json` 及其密码。

FeipParser 会在目录中增加：

| 路径 | 内容 |
| --- | --- |
| `config/FEIP_settings.json` | FeipParser 的设置：Elasticsearch 账户和 `opreturn` 路径（`opReturnPath`）。 |
| `logs/` | 日志文件。 |

如果在其他目录运行，请把 `opReturnPath` 设为 FchParser 的 `opreturn` 目录：可在菜单 **Config → Check settings** 中设置，或在 FeipParser 停止时编辑 `config/FEIP_settings.json`。无论哪种方式，解析前都要重启 FeipParser：它在启动时读取这个路径。

旧版本的设置文件名为 `FEIP_v2.1_settings.json`。升级时请把它改名为 `FEIP_settings.json`。

## 2. 首次启动

每次启动都要输入密码，所以请在单独的 `tmux` 或 `screen` 窗口中运行：

```
tmux new -s feip
cd ~/freeverse/parsers
java -jar FeipParser.jar
```

它会询问 `config/config.json` 的密码（如果与 FchParser 共用目录，就是为 FchParser 设置的那个密码）；首次运行时还会询问 Elasticsearch 账户：地址（直接回车即为 `http://127.0.0.1:9200`），如果开启了安全认证，再输入用户名和密码。

随后出现菜单：

```
  1  Start New Parse from file    从头解析
  2  Restart from interruption    中断后继续
  3  Manual start from a height   从指定高度开始
  4  Reparse ID list              重新解析指定 ID
  5  Config                       设置
  0  Exit                         退出
```

## 3. 解析

第一次请选择 **1 Start New Parse from file**。两次确认后，它会：

1. 删除全部 FEIP 索引；
2. 清除 FchParser 的 `freer` 记录上的 FEIP 字段（链上数据本身保留）；
3. 重新创建索引；
4. 从 `opreturn0.byte` 的起始位置开始解析。

FchParser 尚在追赶时就可以启动 FeipParser：读到最新 `opreturn` 文件的末尾时，它会等待并定时检查新数据。两者都到达最新高度后，每个新区块中的 FEIP 操作几秒内就会出现。

## 4. 日常运维

- **停止后重启。** 选择 **2 Restart from interruption**。它在 Elasticsearch 中找到最后的解析标记，完成或撤销被中断的操作，然后继续。千万不要用 **Start New Parse** 来继续。
- **停止。** 可以按 `Ctrl+C`：解析器会完成当前步骤后正常退出。
- **Manual start from a height** 和 **Reparse ID list** 是恢复工具。仅在日志或恢复指南要求时使用。
- **升级。** 新版本可能增加字段或索引。请阅读发布说明：有些改动需要重新完整解析（菜单 1）。

## 常见问题

| 现象 | 处理 |
| --- | --- |
| 重启时提示 “No parse mark found” | 还没有解析过任何数据。请用 **Start New Parse from file**。 |
| 一直等待，没有进展 | 确认 FchParser 在运行，且 `opReturnPath` 指向它的 `opreturn` 目录。 |
| 重启被拒绝，要求完整重新解析 | 索引由缺少新数据的旧版本建立。请运行 **Start New Parse from file**。 |

## 下一步

两个解析器都到达最新高度后，就可以在这台机器上运行完整版 [FapiServer](#fapiserver)。
