# FapiServer: install and run

FapiServer provides FAPI services over FUDP, the Freeverse UDP transport. Apps such as Freer connect to it by its address and its SID (the ID of its on-chain Service). It can run these components:

| Component | What it does | Needs the local chain |
| --- | --- | --- |
| `BASE@No1_NrC7` | Chain and FEIP data: search, balances, cashes, broadcasting transactions. | Yes |
| `DISK@No1_NrC7` | Stores and serves files by DID. | No |
| `DOCK@No1_NrC7` | Holds messages for users who are offline. | No |
| `MAP@No1_NrC7`, `ROAD@No1_NrC7` | Relay and routing between peers. ROAD needs MAP on the same server. | No |
| `CALL@No1_NrC7` | Voice and video call relay. | No |

The APIs of each component are listed in [FAPI APIs](#fapi-api).

There are two kinds of server:

- **Full server.** Has its own chain: a Freecash node, Elasticsearch, [FchParser](#fchparser) and [FeipParser](#feipparser) on the same machine. It can run every component, including BASE.
- **Light server** (`--light`). No local chain. It reads what it needs from the chain through an **upstream** FAPI server. It runs CALL, DISK, DOCK, ROAD and MAP, but not BASE.

## What you need

| Item | Full server | Light server |
| --- | --- | --- |
| Java 17 or newer | Yes | Yes |
| `FapiServer.jar` from <https://github.com/nobodyoffc/Freeverse/releases> or this site's Download page | Yes | Yes |
| A Freecash node with RPC enabled (`server=1`, `rpcuser`, `rpcpassword` in `freecash.conf`) | Yes | No |
| Elasticsearch 8.x with FchParser and FeipParser at the chain tip | Yes | No |
| An upstream FAPI server (address and SID) | No | Yes |
| A public IP or domain, with the FAPI port open for **UDP and TCP** (default 8500) | Yes | Yes |
| A Freecash address (FID) with a little FCH, to publish the Service on chain | Yes | Yes |

## 1. Working folder

Give FapiServer its own folder, apart from the parsers. It keeps its keys, settings and data there:

| Path | Contents |
| --- | --- |
| `config/config.json` | Your encrypted keys and API accounts. |
| `config/<SID>_settings.json` | The settings of the service. |
| `db/` | Balances (with write-ahead log and snapshots), DOCK, DISK metadata, MAP entries. |
| `db/disk/` | Stored DISK files, unless you set another folder (`diskDir`). |
| `fudp_data/<FID>/` | FUDP node data. |
| `logs/` | Log files, such as `fapiServer.log`. |

```
mkdir -p ~/freeverse/fapi
cp FapiServer.jar ~/freeverse/fapi/
cd ~/freeverse/fapi
```

## 2. Open the port

FapiServer listens on the port in its Service's API URL, 8500 by default, for UDP and also for TCP (FUDP over TCP, for networks that block UDP). Open both in the firewall, for example:

```
sudo ufw allow 8500/udp
sudo ufw allow 8500/tcp
```

To use another TCP port, start Java with `-Dfapi.tcpPort=<port>`; `-Dfapi.tcpPort=0` turns TCP off.

## 3. First start

Run it in `tmux` or `screen`, because it asks for the password at each start:

```
tmux new -s fapi
cd ~/freeverse/fapi
java -jar FapiServer.jar            # full server
java -jar FapiServer.jar --light    # light server
```

The first start walks you through the setup:

1. **A new password** for `config/config.json`.
2. **The dealer FID**: the address that runs and is paid by this service. Add a new FID, then import its private key or create a new one. Back up the key.
3. **Connections.**
   - Full server: the Freecash node RPC (Enter accepts `http://127.0.0.1:8332`, then the `rpcuser` and `rpcpassword`), and Elasticsearch (Enter accepts `http://127.0.0.1:9200`, with user and password if security is on).
   - Light server: the upstream FAPI server. If none is listed, enter its address, such as `fudp://fapi.cid.cash:8500`, and its SID.
4. **Publish a new service?** Answer `y`. See the next step.

On later starts it first asks you to choose your service; the first time there is none, so that question is skipped.

## 4. Publish the Service on chain

Every FAPI server is described by a Service record (FEIP) on the Freecash chain. Clients find the server's address, components and prices there.

When you answer `y`, FapiServer asks for the Service fields and prints an OP_RETURN JSON text. The important fields:

- **type**: `FAPI@No1_NrC7`.
- **dealer pubkey**: the public key of the dealer FID.
- **stdName**, **desc**, **ver**: the name and description users see.
- **components**: one per line, for example `BASE@No1_NrC7`, `DISK@No1_NrC7`, `DOCK@No1_NrC7`, `CALL@No1_NrC7`. A light server must not list BASE.
- **API URL**: the address clients connect to, such as `fudp://fapi.example.com:8500`. The port here is the port the server listens on.
- **waiters**, **protocols**, **codes**, **services**: optional.
- **pricing**: what users pay, for example the price per KB.

Then:

1. Check the printed JSON and edit it if needed.
2. Send it as the OP_RETURN of a transaction **from the FID that will own the service**, using Freer or FeipClient.
3. Wait until the transaction is in a block and the Service shows up on chain. On a full server, your own FchParser and FeipParser must have indexed it; you can also look it up on the Services page of this site.
4. Back in FapiServer, enter the **SID**: the txid of the transaction that published the Service.

FapiServer then loads the components named in the Service, starts the FUDP node, and prints:

```
FAPI Server started successfully
  Service SID: <SID>
  Local FID: <dealer FID>
  Port: 8500
  Components: ...
```

## 5. The main menu

| Item | Use |
| --- | --- |
| Manage service | View and manage the service. |
| Balance & Income | User balances, income and settlement. |
| Update services | Prints an OP_RETURN that updates the Service (new address, components, prices). Send it from the owner like the publish text. |
| Component status | Shows each component's state and API count. |
| Settings | Passwords, API accounts, FAPI server settings, show the private key. |
| Console Log | Show or hide log lines in the terminal. |
| DDoS Defence | Rate limits and blocking. |
| DOCK Forward, DISK Sync | Forward DOCK messages and sync DISK files with other servers. |

## 6. Daily operation

- **Starting again.** Run the jar (with `--light` for a light server), enter the password and choose your service. It starts without further questions.
- **Stopping.** Quit from the menu (`0`). `Ctrl+C`, `kill` and closing the terminal also close the databases cleanly, but quitting from the menu is best.
- **Full servers:** keep FchParser and FeipParser running. BASE answers only as well as its indices are up to date.
- **Changing the address, components or prices:** use **Update services**, send the printed text from the owner, and wait for it to be indexed.
- **Moving to another host:** `java -jar FapiServer.jar --export`, `--import <bundle>` and `--check-disk` move a service with its balances and DISK files. Run only one copy of a service at a time: two copies would split its balances.

## Troubleshooting

| Symptom | What to do |
| --- | --- |
| `Port 8500 is already in use` | Another FapiServer (or another program) uses the port. Stop it, or publish a different port with **Update services**. |
| "No any service on chain of the dealer" | The Service is not indexed yet, or was sent from another FID. Wait for the block, check the SID, and check that the parsers are at the tip. |
| "A light server runs CALL, DISK, DOCK, ROAD or MAP..." | The Service of a light server lists no component it can run. Update the Service. |
| Clients time out | Check that UDP and TCP on the port are open, and that the API URL in the Service names a reachable address. |
| The imported server refuses to start | After `--import`, it waits until the DISK files are all copied and, on a full server, until the parsers reach the export height. Follow the message. |
