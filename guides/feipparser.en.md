# FeipParser: install and run

FeipParser reads the OP_RETURN data that [FchParser](#fchparser) saves in `opreturn/opreturn*.byte` and turns FEIP operations into searchable records in Elasticsearch: CIDs and names, contacts, mail, secrets, groups and teams, protocols, codes, services and apps, tokens, statements, proofs, texts, images and the other FEIP types. It can roll back operations when the chain reorganizes.

## What you need

| Item | Notes |
| --- | --- |
| Java 17 or newer | `java -version` should print 17 or higher. |
| A running FchParser | FeipParser reads its `opreturn/` files and its chain indices (such as `freer`). |
| The same Elasticsearch as FchParser | FeipParser writes its own indices next to FchParser's. |
| `FeipParser.jar` | From the latest release at <https://github.com/nobodyoffc/Freeverse/releases>, or from the Download page of this site. |

## 1. Working folder

The simplest setup runs FeipParser in the **same folder as FchParser** (see the FchParser guide, step 3). It then finds `opreturn/` there by default and can share `config/config.json` and its password.

FeipParser adds these files to the folder:

| Path | Contents |
| --- | --- |
| `config/FEIP_settings.json` | FeipParser's settings: the Elasticsearch account and the `opreturn` path (`opReturnPath`). |
| `logs/` | Log files. |

If you run it from another folder, set `opReturnPath` to FchParser's `opreturn` folder: use **Config → Check settings** in the menu, or edit `config/FEIP_settings.json` while FeipParser is stopped. Either way, restart FeipParser before parsing: it reads the path when it starts.

Older versions named the settings file `FEIP_v2.1_settings.json`. If you are upgrading, rename it to `FEIP_settings.json`.

## 2. First start

Run it in its own `tmux` or `screen` window, since it asks for the password at each start:

```
tmux new -s feip
cd ~/freeverse/parsers
java -jar FeipParser.jar
```

It asks for the password of `config/config.json` (the one you set for FchParser, if you share the folder) and, the first time, for the Elasticsearch account: the URL (Enter accepts `http://127.0.0.1:9200`), then the user name and password if security is on.

Then the menu appears:

```
  1  Start New Parse from file
  2  Restart from interruption
  3  Manual start from a height
  4  Reparse ID list
  5  Config
  0  Exit
```

## 3. Parse

Choose **1 Start New Parse from file** the first time. After two confirmations it:

1. deletes all FEIP indices,
2. clears the FEIP fields on FchParser's `freer` records (the chain data itself is kept),
3. creates the indices again,
4. parses from `opreturn0.byte`, position 0.

FeipParser can start while FchParser is still catching up: when it reaches the end of the newest `opreturn` file, it waits and polls for more. Once both are at the tip, each new block's FEIP operations appear within seconds.

## 4. Daily operation

- **Restart after a stop.** Choose **2 Restart from interruption**. It finds the last parse mark in Elasticsearch, finishes or undoes any operation that was interrupted, and continues. Never use **Start New Parse** to resume.
- **Stop.** `Ctrl+C` is handled: the parser finishes the current step and exits cleanly.
- **Manual start from a height** and **Reparse ID list** are recovery tools. Use them only when a log message or a recovery guide asks you to.
- **Upgrades.** A new FeipParser release may add fields or indices. Read the release notes: some changes need a new full parse (menu 1).

## Elasticsearch indices

FeipParser creates and writes these indices. **Start New Parse from file** deletes and recreates all of them, and clears the FEIP fields on FchParser's `freer`. The `*_history` indices keep every operation, so a chain reorganization can be undone and replayed.

| Index | Holds | Protocol |
| --- | --- | --- |
| `feip_mark` | Parse marks: the file, position and height reached. **Restart from interruption** continues from the latest. | — |
| `freer_history` | CID, Nobody, master, home and notice-fee operations; the current values are written to `freer`. | FEIP3, 4, 6, 9, 10 |
| `nid` | Name IDs. | FEIP11 |
| `reputation_history` | Reputation ratings; the totals are written to `freer`. | FEIP16 |
| `nobody` | Addresses whose private keys were announced as leaked. | FEIP4 |
| `protocol`, `protocol_history` | Protocols. | FEIP1 |
| `code`, `code_history` | Codes (software packages). | FEIP2 |
| `service`, `service_history` | Services, such as FAPI and APIP servers. | FEIP5 |
| `app`, `app_history` | Apps. | FEIP15 |
| `square`, `square_history` | Squares (open groups). | FEIP19 |
| `team`, `team_history` | Teams. | FEIP18 |
| `contact`, `contact_history` | Encrypted contacts. | FEIP12 |
| `mail`, `mail_history` | Encrypted mail. | FEIP7 |
| `secret`, `secret_history` | Encrypted secrets. | FEIP17 |
| `box`, `box_history` | Boxes (encrypted personal storage). | FEIP13 |
| `statement` | Statements. | FEIP8 |
| `proof`, `proof_history` | Proofs. | FEIP14 |
| `token`, `token_holder`, `token_history` | Tokens, their holders' balances, and token operations. | FEIP20 |
| `text`, `text_history` | Texts. | FEIP21 |
| `remark`, `remark_history` | Remarks (comments). | FEIP22 |
| `sound`, `sound_history` | Sounds. | FEIP23 |
| `image`, `image_history` | Images. | FEIP24 |
| `video`, `video_history` | Videos. | FEIP25 |
| `news` | A feed of notable acts: publishing or stopping protocols, services, codes and apps; statements; Nobody announcements; new publications, squares, teams and tokens. | — |

The protocols are documented on this site's Protocols page.

## Troubleshooting

| Symptom | What to do |
| --- | --- |
| "No parse mark found" on restart | Nothing has been parsed yet. Use **Start New Parse from file**. |
| It waits and nothing happens | Check that FchParser is running and that `opReturnPath` points to its `opreturn` folder. |
| Restart refuses and asks for a full parse | The indices were made by an older version that lacks newer data. Run **Start New Parse from file**. |

## Next

With both parsers at the tip, you can run a full [FapiServer](#fapiserver) on this machine.
