# FchParser: install and run

FchParser reads the block files of a Freecash full node and writes blocks, transactions, cashes (UTXOs), addresses and other chain data into Elasticsearch. It also writes every OP_RETURN it finds to `opreturn/opreturn*.byte` files, which [FeipParser](#feipparser) reads next.

FchParser is the first step of every full Freeverse server. FeipParser and a full FapiServer both depend on the data it writes.

## What you need

| Item | Notes |
| --- | --- |
| Java 17 or newer | `java -version` should print 17 or higher. |
| A Freecash full node | Fully synced. FchParser reads its `blocks/` folder directly (`blk*.dat` files), so it must run on the same machine. |
| Elasticsearch 8.x | Reachable from this machine, by default at `http://127.0.0.1:9200`. |
| Disk space | The node's blocks, the Elasticsearch indices, and the `opreturn/` files all grow with the chain. |
| `FchParser.jar` | From the latest release at <https://github.com/nobodyoffc/Freeverse/releases>, or from the Download page of this site. |

## 1. Prepare the Freecash node

Run the Freecash full node and let it sync to the tip. By default FchParser looks for the block files in `~/fc_data/blocks`; if your node keeps its data elsewhere, you will set the path in step 4.

A full FapiServer also talks to the node over RPC. If you plan to run one, enable RPC in the node's `freecash.conf` now:

```
server=1
rpcuser=<a user name>
rpcpassword=<a strong password>
```

## 2. Prepare Elasticsearch

Install Elasticsearch 8.x and start it. FchParser creates its own indices on the first parse.

- On a single machine, the simplest setup is Elasticsearch listening on `127.0.0.1:9200` over plain HTTP.
- If you keep Elasticsearch security on, have a user name and password ready: FchParser asks for them.
- Give Elasticsearch enough heap and disk. Indexing the whole chain is the heaviest job of the setup.

## 3. Make a working folder

FchParser keeps everything in the folder it is started from:

| Path | Contents |
| --- | --- |
| `config/config.json` | Your encrypted keys and API accounts, protected by your password. |
| `config/Chain_settings.json` | FchParser's settings (block folder, Elasticsearch account). |
| `opreturn/` | The `opreturn*.byte` files for FeipParser. |
| `logs/` | Log files. |

We suggest one folder for both parsers, so FeipParser finds the `opreturn/` files without extra settings:

```
mkdir -p ~/freeverse/parsers
cp FchParser.jar FeipParser.jar ~/freeverse/parsers/
cd ~/freeverse/parsers
```

## 4. First start

FchParser is interactive. Run it in a terminal you can come back to, such as `tmux` or `screen`, because it asks for your password every time it starts:

```
tmux new -s fch
cd ~/freeverse/parsers
java -jar FchParser.jar
```

On the first start it asks:

1. **A new password.** It encrypts `config/config.json`. Keep it safe: every later start asks for it, and the other Freeverse tools in the same folder use the same file.
2. **The Elasticsearch account.** Give the URL (Enter accepts `http://127.0.0.1:9200`), then the user name and password if security is on.

Then the main menu appears:

```
  1  Start new parse
  2  Restart from interruption
  3  Manually start from a height
  4  Repair Freer balances
  5  Settings
  0  Exit
```

If your node's block files are not in `~/fc_data/blocks`, open **Settings → Check settings** first and set `listenPath` to the node's `blocks` folder.

## 5. Parse the chain

Choose **1 Start new parse** the first time. It asks twice for confirmation, because it **deletes all FchParser indices and all `opreturn*.byte` files** and starts again from block 0. It refuses to start if `blk00000.dat` is not in the block folder.

The first parse takes a long time: hours to days, depending on the machine. When it reaches the tip, FchParser keeps running and parses each new block as the node writes it.

It holds back the newest blocks (30 by default, the `reorgProtect` setting) so that a chain reorganization can be rolled back cleanly.

## 6. Daily operation

- **Restart after a stop.** Start the jar, enter the password, choose **2 Restart from interruption**. It continues from the best block in Elasticsearch, one block back. Never use **Start new parse** to resume: that wipes everything.
- **Start from a chosen height.** **3 Manually start from a height** rolls back to that height and parses from there. Use it only when told to by a log message or a recovery guide.
- **Repair Freer balances.** Recomputes the balance of any address whose balance does not match its income minus spending. Stop any other running FchParser first.
- **Logs.** See `logs/` in the working folder. Most stalls are explained there.
- **Detach from tmux** with `Ctrl+B` then `D`; return with `tmux attach -t fch`.

## Elasticsearch indices

FchParser creates and writes these indices. **Start new parse** deletes and recreates all of them.

| Index | Holds |
| --- | --- |
| `block` | One document per block: height, time, size, fees, CDD, its transaction list. |
| `block_mark` | The position of each block in the node's `blk*.dat` files, and whether it is on the best chain. Used to resume and to roll back. |
| `tx` | Transactions: inputs and outputs (spent and issued cashes), fee, CDD, OP_RETURN brief. |
| `cash` | Every output (UTXO): owner, value, birth and spend details, `valid` while unspent. |
| `freer` | One document per address (FID): pubkey, balance, income, spending, CDD, the same key's addresses on other chains. FeipParser adds its FEIP fields (CID, master, home and others). |
| `opreturn` | Every OP_RETURN with its signer, recipient and height. |
| `multisig` | Multisig addresses with their members and `m`/`n`. |
| `p2sh` | P2SH addresses and their redeem scripts. |

To check progress: `curl 'http://127.0.0.1:9200/block/_count'` gives the number of parsed blocks, about the best height plus one.

## Troubleshooting

| Symptom | What to do |
| --- | --- |
| `blk00000.dat isn't found` | `listenPath` is wrong. Fix it in **Settings → Check settings**. |
| Cannot connect to Elasticsearch | Check that it is running and that the URL, user and password match. |
| It stops with "A password is required" right away | It was started without a terminal (for example from a script with no input). Run it in `tmux` or `screen`. |
| Parsing stops at the tip and waits | Normal. It waits for the node to write the next block. |

## Next

Start [FeipParser](#feipparser) in the same folder. It reads the `opreturn/` files FchParser writes.
