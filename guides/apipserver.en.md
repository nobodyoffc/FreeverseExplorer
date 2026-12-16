# ApipServer and ApipManager: install and run

APIP serves the same chain and FEIP data as a FAPI server, but over plain **HTTP(S)**. Use it where FUDP is not available: web pages (this Explorer reads an APIP), scripts with `curl`, and other HTTP clients.

It comes in two parts:

| Part | What it is |
| --- | --- |
| **ApipServer** | The web service itself, a WAR file that runs in Tomcat. |
| **ApipManager** | A console tool. It sets up the service (keys, connections, the on-chain Service), writes the file that tells ApipServer where its settings are, and manages accounts, prices and indices later. |

ApipServer is a full server: it needs its own chain data, like a full [FapiServer](#fapiserver).

## What you need

| Item | Notes |
| --- | --- |
| Java 17 or newer | For both Tomcat and ApipManager. |
| A Freecash node with RPC enabled | `server=1`, `rpcuser`, `rpcpassword` in `freecash.conf`. See the [FchParser](#fchparser) guide. |
| Elasticsearch 8.x | With [FchParser](#fchparser) and [FeipParser](#feipparser) running at the chain tip. |
| Redis | Reachable, by default at `127.0.0.1:6379`. ApipManager hands ApipServer its key through Redis, and ApipServer keeps sessions and counters there. |
| Tomcat 10.1 or newer | ApipServer uses Jakarta Servlet 6. Tomcat 9 cannot run it. |
| `ApipServer.war` and `ApipManager.jar` | From the latest release at <https://github.com/nobodyoffc/Freeverse/releases>, or from the Download page of this site. |
| A domain and HTTPS | Recommended for public use: put Tomcat behind a reverse proxy (nginx, Caddy, Cloudflare) that terminates HTTPS. |
| A Freecash address (FID) with a little FCH | To publish the Service on chain. |

## 1. Working folder for ApipManager

Give ApipManager its own folder. It keeps these there:

| Path | Contents |
| --- | --- |
| `config/config.json` | Your encrypted keys and API accounts. |
| `config/<SID>_settings.json` | The settings of the APIP service. |
| `APIP_config.json` | Written by ApipManager: tells ApipServer where the two files above are. |
| `db/` | Local databases (accounts, balances). |
| `logs/` | Log files. |

```
mkdir -p ~/freeverse/apip
cp ApipManager.jar ~/freeverse/apip/
cd ~/freeverse/apip
```

The user that runs Tomcat must be able to read and write these files, because ApipServer opens the same settings and databases.

## 2. Set up with ApipManager

Run it in `tmux` or `screen`:

```
tmux new -s apip
cd ~/freeverse/apip
java -jar ApipManager.jar
```

The first start asks for:

1. **A new password** for `config/config.json`.
2. **The dealer FID**: the address that runs and is paid by this service. Add a new FID, then import its private key or create one. Back up the key.
3. **Connections**:
   - Redis (Enter accepts `http://127.0.0.1:6379`; a password only if Redis has one),
   - the Freecash node RPC (Enter accepts `http://127.0.0.1:8332`, then `rpcuser` and `rpcpassword`),
   - Elasticsearch (Enter accepts `http://127.0.0.1:9200`, with user and password if security is on).
4. **Publish a new service?** Answer `y`.

### Publish the Service on chain

ApipManager asks for the Service fields and prints an OP_RETURN JSON text:

- **type**: `APIP`.
- **dealer pubkey**: the public key of the dealer FID.
- **stdName**, **desc**, **ver**: what users see.
- **API URL**: the public address of the service, such as `https://apip.example.com/APIP`.
- **pricing** and **service parameters**: what users pay.

Send the JSON as the OP_RETURN of a transaction from the FID that will own the service (with Freer or FeipClient). Wait until it is in a block and indexed by your parsers, then enter the **SID**: the txid of that transaction.

ApipManager then creates its Elasticsearch indices and prints:

```
Copy the file of 'APIP_config.json' to the bin directory of Tomcat.
```

Do so in step 3. The menu follows:

| Item | Use |
| --- | --- |
| Manage service | View the service; get the OP_RETURN to update or stop it. |
| Manage account | User balances, income and its distribution. |
| Manage indices | Create or reset APIP's own indices. |
| Repair address | Rebuild the address forms of given FIDs. |
| Reset nPrice | Set the price multiplier of each API. |
| Settings | Passwords, API accounts, settings such as `forbidFreeApi` (`false` by default: free APIs are open). |

**Quit ApipManager before you start ApipServer** (`0`, then `q`). The two open the same local databases and cannot run at the same time. A second one fails with "Cannot open the ... database ... Make sure no other instance is running."

## 3. Deploy ApipServer in Tomcat

1. Install Tomcat 10.1 or newer, and set `CATALINA_HOME` to its folder.
2. Copy the WAR as `APIP.war`, so the service is served at `/APIP`:
   ```
   cp ApipServer.war $CATALINA_HOME/webapps/APIP.war
   ```
3. Copy `APIP_config.json` into the folder Tomcat is **started from**. ApipServer looks for it in Tomcat's working directory. The simplest is to keep it in `bin/` and always start Tomcat from there:
   ```
   cp ~/freeverse/apip/APIP_config.json $CATALINA_HOME/bin/
   cd $CATALINA_HOME/bin && ./startup.sh
   ```
   If Tomcat runs as a systemd service, put the file in the unit's `WorkingDirectory`.
4. Watch `$CATALINA_HOME/logs/catalina.out`. A good start ends with `The APIP server initiated.`

## 4. Check it

```
curl http://127.0.0.1:8080/APIP/ping/v1
curl http://127.0.0.1:8080/APIP/getService/v1
curl http://127.0.0.1:8080/APIP/totals/v1
curl http://127.0.0.1:8080/APIP/sn2/chainInfo/v1
```

Each returns JSON with `"code":0` and the current `bestHeight`. Then open the public URL through your proxy, for example `https://apip.example.com/APIP/ping/v1`.

Every API also answers GET queries in the URL unless you set `forbidFreeApi` to `true`; POST requests carry an encrypted body made by FC-JDK's `ApipClient`. See [APIP APIs](#apip-api) for the full list and the query parameters.

## 5. Daily operation

- **Keep the parsers running.** APIP answers only as well as its indices are up to date.
- **Restart.** Restart Tomcat from the same folder. ApipServer needs no password at start: it reads its key from Redis, where ApipManager left it.
- **Management.** Stop Tomcat (or stop the APIP webapp), run ApipManager, do the work, quit it, then start Tomcat again.
- **Updating the WAR.** Replace `webapps/APIP.war`; Tomcat redeploys it. Read the release notes: some releases need new indices or a new parse.
- **Changing the address or prices.** Use **Manage service** in ApipManager, send the printed OP_RETURN from the owner, and wait for it to be indexed.

## APIP's own indices

ApipManager creates these in the same Elasticsearch, named with the first six characters of the SID in front (for a SID starting `0093f0…`: `0093f0_order`):

| Index | Holds |
| --- | --- |
| `<sid6>_order` | Payments users made to the service. |
| `<sid6>_balance` | Saved user balances. |
| `<sid6>_reward` | Income distributed to the service's stakeholders. |
| `<sid6>_webhook` | Webhook subscriptions. |
| `<sid6>_swap_state`, `_swap_lp`, `_swap_pending`, `_swap_finished`, `_swap_price` | Swap hall data. |

All chain and FEIP data comes from the [FchParser](#fchparser) and [FeipParser](#feipparser) indices.

## Troubleshooting

| Symptom | What to do |
| --- | --- |
| `Failed to read the config file of APIP_config.json` in Tomcat's log | The file is not in Tomcat's working directory. Copy it there, or start Tomcat from the folder that holds it. |
| `Cannot open the ... database ... Make sure no other instance is running` | ApipManager (or another Tomcat) is still running. Quit it, then restart Tomcat. |
| `Check the config file for web server.` in Tomcat's log | ApipServer could not get its key from Redis. Check that Redis is running. If Redis lost its data, run ApipManager once more, quit it, and restart Tomcat. |
| `404` at `/APIP/...` | The WAR was not deployed as `APIP.war`, or Tomcat is older than 10.1. |
| Requests from a web page are blocked | ApipServer already sends CORS headers. Check that your proxy passes them through and does not add its own. |
