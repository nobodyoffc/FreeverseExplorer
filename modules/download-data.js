// Release catalog for the download page.
// Each family groups the builds of one app across platforms. To publish a new
// release, update the build's version/tag/date/assets/changes here.
// Assets without `href` are downloaded from the GitHub release of `repo`/`tag`.

export const GITHUB_OWNER = 'nobodyoffc';

// Signing identities shared by several builds
export const SIGNING = {
    android: {
        subject: 'CN=FJYN3D7x4yiLF692WUAe7Vfo2nQpYDNrC7, O=Freer',
        sha256: '2d:82:0c:25:54:60:94:56:95:44:36:14:10:e3:04:44:b4:70:b3:89:02:3b:b1:ad:ba:80:1f:97:cf:e7:f0:2d'
    },
    macTeam: '5768V787GP'
};

export const RELEASE_FAMILIES = [
    {
        id: 'freer',
        name: 'Freer',
        icon: '../images/apps/freer.png',
        tagline: {
            en: 'Basic life skills for flyers living in the free universe: wallet, identity, messaging, voice calls and meetings.',
            zh: '飞人在自由宇宙中生活的基本技能：钱包、身份、通讯、语音通话与会议。'
        },
        builds: [
            {
                platform: 'android',
                title: 'Freer for Android',
                repo: 'Freer',
                version: '3.6.1',
                tag: 'v3.6.1',
                date: '2026-12-07',
                prerelease: false,
                requirements: { en: 'Android 9.0 (API 28) or newer', zh: 'Android 9.0（API 28）或更高版本' },
                notice: {
                    en: 'From 3.2.2 to 3.6.0: installs in place, keys and data stay. From 3.1.1 or earlier: uninstall first, which erases the keys and data on the device; export your private keys, CIDs and secrets before uninstalling.',
                    zh: '从 3.2.2 至 3.6.0 升级：直接覆盖安装，密钥和数据保留。从 3.1.1 或更早版本升级：必须先卸载，卸载会清除设备上的密钥和数据；卸载前请先导出私钥、CID 和秘密。'
                },
                changes: {
                    en: [
                        '3.6.1 fixes slow server requests after Freer had been in the background (your own DOCK was read up to 45 s after login; now about 1.4 s), and a Cash sync that reported a failure when nothing was new.',
                        'Import keys from another wallet\'s BIP39 mnemonic; only the ticked keys are saved, never the phrase.',
                        'Open the vault with a fingerprint or face.',
                        'One Servers page with each server\'s balance and price; every server payment is reviewed on the Send TX page.',
                        'Pay a CID; forward messages and files; chats open at the oldest new message; Select text in the message menu.',
                        'Record lists on one screen with tabs and sorts at the bottom; Favorites in your order. Team logo; token cover renamed logo.',
                        'Decrypt accepts raw Bitcore ciphers; tap the camera area to scan.',
                        'Fixes: BTC bech32 addresses; a room member could take over a room; Mac members\' key answers were dropped.'
                    ],
                    zh: [
                        '3.6.1 修复：飞人在后台停留一段时间后，服务器请求很慢（登录后最长 45 秒才读到自己的 DOCK，现约 1.4 秒）；以及链上没有新数据时，现金同步误报失败。',
                        '可从其他钱包的 BIP39 助记词导入密钥；只保存勾选的密钥，从不保存助记词。',
                        '可用指纹或面容打开保险库。',
                        '统一的“服务器”页面，显示每个服务器的余额和价格；向服务器付款都要在发送交易页面确认。',
                        '可向 CID 付款；转发消息和文件；进入聊天时定位到最早的新消息；消息菜单新增“选择文本”。',
                        '记录列表合并为一页，标签和排序在底部；收藏按你的顺序排列。团队图标；通证 cover 改名为 logo。',
                        '解密工具支持原始 Bitcore 密文；点击相机区域开始扫描。',
                        '修复：BTC bech32 地址；房间成员可夺取房间；Mac 成员的密钥应答被丢弃。'
                    ]
                },
                signedWith: 'android',
                assets: [
                    { name: 'Freer-3.6.1.apk', size: 55155895, sha256: '2c1b92749fb35710c41b2a34254aaccc6f2bf015f9cc343ed60e001486989a15' },
                    { name: 'DIDS.sig.json', size: 538, sha256: 'f6797571a37cfb22f58891165636c95cb590a6f884483f300e280d61c321efe5',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            },
            {
                platform: 'mac',
                title: 'Freer for macOS',
                repo: 'freer-mac',
                version: '0.9',
                tag: 'v0.9',
                date: '2026-12-07',
                prerelease: true,
                requirements: { en: 'macOS 14.0 or later, Apple silicon only', zh: 'macOS 14.0 或更高版本，仅支持 Apple 芯片' },
                notice: {
                    en: 'Developer ID signed and notarized by Apple.',
                    zh: '已使用 Developer ID 签名并通过 Apple 公证。'
                },
                changes: {
                    en: [
                        'Import identities from a BIP39 mnemonic; open the vault with Touch ID.',
                        'A Servers section like Android\'s, with each server\'s balance and price and reviewed top-ups.',
                        'Pay a CID; forward messages and files; translate messages on the Mac.',
                        'Talk, Square, Room and Team are separate sidebar entries, each with its own unread badge; chats open at the oldest new message.',
                        'Follow apps, services, protocols and code; a Sort menu on every list. Team logo; token cover renamed logo.',
                        'Decrypt: base64 bundles, raw Bitcore ciphers and WIF keys.',
                        'Fixes: a room member could take a room\'s key; a chat of long messages opened onto blank space.'
                    ],
                    zh: [
                        '可从 BIP39 助记词导入身份；可用 Touch ID 打开保险库。',
                        '与 Android 相同的“服务器”设置，显示每个服务器的余额和价格，充值前可确认。',
                        '可向 CID 付款；转发消息和文件；在本机翻译消息。',
                        '聊、广场、房间和团队在侧栏中分开，各有未读标记；进入聊天时定位到最早的新消息。',
                        '关注应用、服务、协议和代码；每个列表都有排序菜单。团队图标；通证 cover 改名为 logo。',
                        '解密：支持 base64 包、原始 Bitcore 密文和 WIF 私钥。',
                        '修复：房间成员可获取房间密钥；长消息聊天打开时显示空白。'
                    ]
                },
                assets: [
                    { name: 'Freer-0.9.dmg', size: 21549670, sha256: '934affc31deb63f15c6b061bb8a2d1b3001d341790bc58553652895567b0741b' },
                    { name: 'DIDS.sig.json', size: 550, sha256: '84ac03e7927d1db971caff9c2835680c55324b02c24d6e18a5f7558f7bd0db2a',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            }
        ]
    },
    {
        id: 'safe',
        name: 'Safe',
        icon: '../images/apps/safe.png',
        tagline: {
            en: 'Offline wallet for personal data security: keys, secrets, TOTP, multisig and transaction signing on an offline device.',
            zh: '用于个人数据安全的离线钱包：在离线设备上管理密钥、秘密、TOTP、多签及交易签名。'
        },
        builds: [
            {
                platform: 'android',
                title: 'Safe for Android',
                repo: 'Safe',
                version: '2.6',
                tag: 'v2.6',
                date: '2026-12-07',
                prerelease: false,
                requirements: { en: 'Android 9 (API 28) or later', zh: 'Android 9（API 28）或更高版本' },
                notice: {
                    en: 'Coming from 2.3 or older, the first unlock moves your vault to a new format; don\'t go back to an older version afterwards. Backups exported from 2.5 always ask for their password, since a random password is no longer in the file.',
                    zh: '从 2.3 或更早版本升级时，首次解锁会把保险库迁移到新格式，之后请勿回退到旧版本。2.5 导出的备份导入时总会要求输入密码，因为随机密码不再写入文件。'
                },
                changes: {
                    en: [
                        'Import keys from another wallet\'s BIP39 mnemonic; Safe never creates or keeps a phrase.',
                        'QR export item by item: a lost or misordered code loses only that item; Easy, Standard and Dense densities.',
                        'Decrypt accepts raw Bitcore ciphers; tap the camera area to scan.',
                        'Fix: BTC bech32 (bc1q) addresses.'
                    ],
                    zh: [
                        '可从其他钱包的 BIP39 助记词导入密钥；Safe 从不生成或保存助记词。',
                        '二维码按条目导出：丢失或顺序错乱的码只影响该条目；可选简易、标准、密集三种密度。',
                        '解密工具支持原始 Bitcore 密文；点击相机区域开始扫描。',
                        '修复：BTC bech32（bc1q）地址。'
                    ]
                },
                signedWith: 'android',
                assets: [
                    { name: 'Safe-2.6.apk', size: 49082774, sha256: '0f78395a29b7924fcdd1ed612cacfc04b513126e45193cbcc3c623e67261af3c' },
                    { name: 'DIDS.sig.json', size: 526, sha256: '5b0891653c5a7dba9b1f032c25e060e0d11ef6af44ce0874edc46414a2d86169',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            },
            {
                platform: 'mac',
                title: 'Safe for macOS',
                repo: 'SafeForMac',
                version: '1.3.0',
                tag: 'v1.3.0',
                date: '2026-12-07',
                prerelease: false,
                requirements: { en: 'macOS 11 or later, Apple silicon (M1 or later)', zh: 'macOS 11 或更高版本，Apple 芯片（M1 及以上）' },
                notice: {
                    en: 'Developer ID signed and notarized by Apple: opens with no Gatekeeper warning. Coming from 1.0.x, the first unlock migrates the wallet (up to a minute); don\'t go back to 1.0.x afterwards.',
                    zh: '已使用 Developer ID 签名并通过 Apple 公证，打开时不会被系统拦截。从 1.0.x 升级时，首次解锁会迁移钱包（最多约一分钟），之后请勿回退到 1.0.x。'
                },
                changes: {
                    en: [
                        'Import keys from another wallet\'s BIP39 mnemonic; Safe never creates or keeps a phrase.',
                        'QR export item by item, readable by Safe for Android and iOS; import from several image files.',
                        'Decrypt accepts raw Bitcore ciphers.'
                    ],
                    zh: [
                        '可从其他钱包的 BIP39 助记词导入密钥；Safe 从不生成或保存助记词。',
                        '二维码按条目导出，Android 和 iOS 版 Safe 均可读取；可从多个图片文件导入。',
                        '解密支持原始 Bitcore 密文。'
                    ]
                },
                assets: [
                    { name: 'Safe-1.3.0.dmg', size: 184690267, sha256: 'bca322c00499d3f420a44443f3d9407b8c872b737d0228b4802aa6b2c8f96b8c' },
                    { name: 'DIDS.sig.json', size: 556, sha256: 'ff85b328ec40c1901f62bb75f9da09f4573a528a292096c73aff51a8c91b0fc5',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            }
        ]
    },
    {
        id: 'mycoins',
        name: 'MyCoins',
        icon: '../images/apps/mycoins.png',
        tagline: {
            en: 'Multi-chain cryptocurrency management with the same private key.',
            zh: '用同一私钥管理多条链上的密码货币。'
        },
        builds: [
            {
                platform: 'android',
                title: 'MyCoins for Android',
                repo: 'MyCoins',
                version: '0.1.5',
                tag: 'v0.1.5',
                date: '2026-12-07',
                prerelease: false,
                requirements: null,
                notice: null,
                changes: {
                    en: [
                        'Add Key → Mnemonic: port keys from another wallet\'s BIP39 phrase, for the chains MyCoins can spend. The phrase is never saved.'
                    ],
                    zh: [
                        '添加密钥 → 助记词：从其他钱包的 BIP39 助记词导入 MyCoins 支持的链的密钥。从不保存助记词。'
                    ]
                },
                signedWith: 'android',
                assets: [
                    { name: 'MyCoins-v0.1.5.apk', size: 93700046, sha256: '7301b321102ec813abfc9a4fd32221f54a7b8672893948faedc598cc778a83cf' },
                    { name: 'DIDS.sig.json', size: 548, sha256: '5d58c888305f70f6da95ee85902d9c54d3f748afd88721d377fe55d5f3618b3a',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            },
            {
                platform: 'mac',
                title: 'MyCoins for macOS',
                repo: 'MycoinsForMac',
                version: '0.1.6',
                tag: 'v0.1.6',
                date: '2026-12-07',
                prerelease: false,
                requirements: { en: 'macOS 11 Big Sur or later', zh: 'macOS 11 Big Sur 或更高版本' },
                notice: {
                    en: 'Signed with Developer ID and notarized by Apple: opens normally on first launch.',
                    zh: '已使用 Developer ID 签名并通过 Apple 公证，首次启动即可正常打开。'
                },
                changes: {
                    en: [
                        'Add Key → Mnemonic: port keys from another wallet\'s BIP39 phrase, for the chains MyCoins can spend. The phrase is never saved.'
                    ],
                    zh: [
                        '添加密钥 → 助记词：从其他钱包的 BIP39 助记词导入 MyCoins 支持的链的密钥。从不保存助记词。'
                    ]
                },
                assets: [
                    { name: 'MyCoins_0.1.6_universal.dmg', size: 9758074, sha256: '634a471e1ef1349c76e2054759a8af4de6eb241d3e7b79ab0886dcc99801e1a9',
                      label: { en: 'All Macs (Intel + Apple silicon)', zh: '所有 Mac（Intel + Apple 芯片）' } },
                    { name: 'MyCoins_0.1.6_aarch64.dmg', size: 5023155, sha256: '4ff7d17fca031cac89aa030e6c73ca569def0191d3d6f4353ee008d877133b29',
                      label: { en: 'Apple silicon only, smaller', zh: '仅 Apple 芯片，体积更小' } },
                    { name: 'DIDS.sig.json', size: 671, sha256: '237fd22fd1125afb4defa5cce47d57e94e77bc9456711d43394d74ff2faf308e',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            }
        ]
    },
    {
        id: 'qr',
        name: 'EasyQR / ScanQR',
        icon: '../images/apps/qr.png',
        tagline: {
            en: 'Continuously scan or make multiple QR codes; long content is split across several codes.',
            zh: '连续扫描或生成多个二维码，长内容自动拆分到多个码中。'
        },
        builds: [
            {
                platform: 'android',
                title: 'EasyQR for Android',
                repo: 'EasyQR',
                version: '2.3.2',
                tag: 'v2.3.2',
                date: '2026-12-07',
                prerelease: false,
                requirements: null,
                notice: {
                    en: 'Installs over 2.3 and 2.3.1. Coming from 2.2, uninstall it first: it was signed with a different key.',
                    zh: '可直接覆盖安装 2.3 和 2.3.1。从 2.2 升级时请先卸载：2.2 使用的是另一个签名密钥。'
                },
                changes: {
                    en: [
                        'Tap the camera area to start scanning.',
                        'No other changes since 2.3.1.'
                    ],
                    zh: [
                        '点击相机区域即可开始扫描。',
                        '除此之外与 2.3.1 相同。'
                    ]
                },
                signedWith: 'android',
                assets: [
                    { name: 'easy-qr-2.3.2.apk', size: 6064305, sha256: 'e3f58138450478972d44290965e20a092f5114057413c8b475b2c3399f3ccc8a' },
                    { name: 'DIDS.sig.json', size: 543, sha256: '952cb20dd8c4f22a8bdd4f0b66daafb367739ed5bc55050e1302768ba651be37',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            },
            {
                platform: 'mac',
                title: 'ScanQR for macOS',
                repo: 'scanqr',
                version: '1.2',
                tag: 'v1.2',
                date: '2026-12-07',
                prerelease: false,
                requirements: { en: 'macOS 13 or later, Intel and Apple silicon', zh: 'macOS 13 或更高版本，支持 Intel 与 Apple 芯片' },
                notice: {
                    en: 'Developer ID signed and notarized by Apple: opens with no warning.',
                    zh: '已使用 Developer ID 签名并通过 Apple 公证，打开时没有警告。'
                },
                changes: {
                    en: [
                        'Clicking the camera area starts scanning; it never stops a running scan.',
                        'Universal binary: Apple silicon (arm64) + Intel (x86_64).'
                    ],
                    zh: [
                        '点击相机区域即可开始扫描，不会停止正在进行的扫描。',
                        '通用二进制：Apple 芯片（arm64）+ Intel（x86_64）。'
                    ]
                },
                assets: [
                    { name: 'ScanQR-1.2-universal.dmg', size: 678849, sha256: '96ae8aba9cd5c8584089a2412a11dffba989aaf6122bd624426d1cfc8a2d1c45' },
                    { name: 'DIDS.sig.json', size: 544, sha256: '9d97b0b7ddf39691e26d3151d80b9b4c7b18aad109648aaa11e5f472803895e7',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            }
        ]
    },
    {
        id: 'freeverse',
        name: 'Freeverse',
        tagline: {
            en: 'Server and developer tools: chain and FEIP parsers, APIP and FAPI servers and clients, the FC-JDK library, and the explorer web app.',
            zh: '服务端与开发工具：链与 FEIP 解析器、APIP 与 FAPI 服务端和客户端、FC-JDK 库，以及浏览器网页应用。'
        },
        builds: [
            {
                platform: 'server',
                title: 'Freeverse',
                repo: 'Freeverse',
                version: '0.4.4',
                tag: 'v0.4.4',
                date: '2026-12-07',
                prerelease: true,
                requirements: {
                    en: 'Java 17+; ApipServer.war needs Tomcat 10+ (Jakarta Servlet); parsers and servers need Elasticsearch 8.8.0+. Run jars in an interactive terminal: they read the password from the console.',
                    zh: 'Java 17+；ApipServer.war 需要 Tomcat 10+（Jakarta Servlet）；解析器和服务端需要 Elasticsearch 8.8.0+。请在交互式终端中运行 jar，程序会从控制台读取密码。'
                },
                notice: {
                    en: 'After upgrading FeipParser, run a full reparse (Start New Parse from file): teams, squares and tokens already indexed were built under the old rules. Redeploy ApipServer and FapiServer so they return team and token logos. From v0.4.2 or older, also run Repair Freer balances once from the FchParser menu; from v0.3.1 or older, rename config/FEIP_v2.1_settings.json to FEIP_settings.json.',
                    zh: '升级 FeipParser 后，请全量重新解析（Start New Parse from file）：已索引的团队、广场和通证是按旧规则建立的。请重新部署 ApipServer 和 FapiServer，使其返回团队和通证图标。从 v0.4.2 或更早版本升级时，还需在 FchParser 菜单中运行一次“Repair Freer balances”；从 v0.3.1 或更早版本升级时，需将 config/FEIP_v2.1_settings.json 改名为 FEIP_settings.json。'
                },
                changes: {
                    en: [
                        'BTC bech32 (bc1q) addresses are encoded and decoded correctly (BIP173); before, they were valid on no chain.',
                        'FEIP18 Team: an optional logo, shown when the current owner published the Image. FEIP20 Token: cover is renamed logo.',
                        'Team and Square updates replace the whole record: a field left out is removed. Protocol waiters reach the protocol record.',
                        'FAPI clients recharge through BASE, so a server running only DOCK, DISK or CALL can be paid.'
                    ],
                    zh: [
                        'BTC bech32（bc1q）地址的编码与解码已改正（BIP173）；此前生成的地址在任何链上都无效。',
                        'FEIP18 团队：可选的 logo，仅在当前所有者发布该图片时显示。FEIP20 通证：cover 改名为 logo。',
                        '团队和广场的更新替换整条记录：未填写的字段会被删除。协议的 waiters 写入协议记录。',
                        'FAPI 客户端通过 BASE 充值，因此只运行 DOCK、DISK 或 CALL 的服务器也能收款。'
                    ]
                },
                assets: [
                    { name: 'FchParser.jar', size: 56921079, sha256: '607aa7e59af902186b04b5005f48a58401edfd981c5fa0db307983b2542e0b46',
                      label: { en: 'Freecash chain parser: blocks, transactions, cash and inscriptions', zh: 'Freecash 链解析器：区块、交易、现金与刻字' } },
                    { name: 'FeipParser.jar', size: 56999264, sha256: 'b5d10d76a8b7cfb947fbc346480eb1ee2872a8b4bdc9ce3051f1cd5c24f75935',
                      label: { en: 'FEIP parser: identity, organization and social data', zh: 'FEIP 解析器：身份、组织与社交数据' } },
                    { name: 'FapiServer.jar', size: 56794472, sha256: '07bcd5c2dd6ea634e44929da4ac039cd6bf190ac432fce07825477ca4ca13b0e',
                      label: { en: 'FAPI server: API provider for Freer over FUDP', zh: 'FAPI 服务端：基于 FUDP 为 Freer 提供 API' } },
                    { name: 'FapiClient.jar', size: 56794471, sha256: '17916c9331dc4ed60e53c70e079ffd2c4d3505d33cb293fb28d5ae490a73d30b',
                      label: { en: 'FAPI client', zh: 'FAPI 客户端' } },
                    { name: 'ApipServer.war', size: 62248204, sha256: '6d3e1c7de9d22188d32206a113ca6e0c95f98dae82a0d7e7a16c5908052db4cb',
                      label: { en: 'APIP server (web app) for the Freeverse explorer over HTTP', zh: 'APIP 服务端（Web 应用），通过 HTTP 为 Freeverse 浏览器提供 API' } },
                    { name: 'ApipManager.jar', size: 56900500, sha256: 'dbaa6633d140a26e6280cbe2e86a834cf8e37c4e76e4a3abd455eb5b0b659038',
                      label: { en: 'APIP manager: configure ApipServer before launching it', zh: 'APIP 管理器：启动 ApipServer 前配置参数' } },
                    { name: 'ApipClient.jar', size: 56848226, sha256: '9c555357a4de02eb0f033d9b1d88472b6afb8f911a913c190f1ebf680c19d3d0',
                      label: { en: 'APIP client', zh: 'APIP 客户端' } },
                    { name: 'CryptoSign.jar', size: 56794467, sha256: 'a4dcea9fc75df6b57331b71b2af01b30569f403db6b18f6db3b396792bc33207',
                      label: { en: 'CryptoSign tool', zh: 'CryptoSign 工具' } },
                    { name: 'FC-SDK.jar', size: 56794445, sha256: 'c470a98b9f89d318f9418a5bf50cf168ee59a233637afded4ded7bb1033704fa',
                      label: { en: 'FC-JDK library with all dependencies', zh: '含全部依赖的 FC-JDK 库' } },
                    { name: 'SHA256SUMS', size: 725, sha256: '88d44c87237fa53c0d27edfb3a065ce3137cb37ef4e87e2177259ca8d246b4f9',
                      label: { en: 'Checksums: shasum -a 256 -c SHA256SUMS', zh: '校验文件：shasum -a 256 -c SHA256SUMS' } },
                    { name: 'DIDS.sig.json', size: 1896, sha256: 'ccf28f23e6cf9676a39314aedf941bc6eac0a61fe482e3a598401dbb0ae6b5a6',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            },
            {
                platform: 'server',
                title: 'Freeverse Explorer',
                repo: 'FreeverseExplorer',
                version: '1.3',
                tag: 'v1.3',
                date: '2026-12-07',
                prerelease: false,
                requirements: {
                    en: 'Tomcat 9+. Unzip into Tomcat\'s webapps directory: it unpacks as ROOT and must be served at /. Restart Tomcat afterwards.',
                    zh: 'Tomcat 9+。解压到 Tomcat 的 webapps 目录：解压后为 ROOT，必须部署在根路径 /。解压后重启 Tomcat。'
                },
                notice: {
                    en: 'The explorer reads chain data from freecash.info and cid.cash. To use your own ApipServer instead, replace these two servers in ROOT/modules/api.js (SERVER_URL_HEADS) with its URL, for example https://your.domain/APIP. Download buttons link files in webapps/download; fill it with tools/mirror.sh from the source zip, or use the GitHub links.',
                    zh: '浏览器从 freecash.info 和 cid.cash 读取链上数据。如需使用你自己的 ApipServer，请在 ROOT/modules/api.js（SERVER_URL_HEADS）中把这两个服务器替换为它的地址，例如 https://your.domain/APIP。下载按钮指向 webapps/download 中的文件，可用源码包里的 tools/mirror.sh 填充，或使用 GitHub 链接。'
                },
                changes: {
                    en: [
                        'Downloads: every release of 2026-12-07, each with its signed DID list.',
                        'Team detail shows the team\'s logo; token detail reads the renamed logo field.',
                        'Verify signature calls /sn17/verify/v1 and accepts quoted JSON.'
                    ],
                    zh: [
                        '下载：列出 2026-12-07 的全部新版本，每个都附签名的 DID 清单。',
                        '团队详情显示团队图标；通证详情读取改名后的 logo 字段。',
                        '验签页面调用 /sn17/verify/v1，并接受带引号的 JSON。'
                    ]
                },
                assets: [
                    { name: 'FreeverseExplorer.zip', size: 589815, sha256: '6d488bdbf26de895b5dcd159b014530a85058b4336a68ac97d8c546e11c8f063',
                      label: { en: 'The explorer web app: unzip into Tomcat webapps', zh: '浏览器网页应用：解压到 Tomcat 的 webapps 目录' } },
                    { name: 'SHA256SUMS', size: 88, sha256: 'c917a18e5e89ec63196720a2f7aec3396d10ab6f99d799da42399921b3a0cd45',
                      label: { en: 'Checksums: shasum -a 256 -c SHA256SUMS', zh: '校验文件：shasum -a 256 -c SHA256SUMS' } },
                    { name: 'DIDS.sig.json', size: 654, sha256: '8f542acf12c7eac795603f0bc2cc2855f4c303a0c2dc616cfea7a3ef2597d95b',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            }
        ]
    }
];

// Full node files served from this site, plus the protocols (a GitHub release outside the app families)
export const OTHER_DOWNLOADS = [
    {
        title: { en: 'Freecash full node 1.0.5', zh: 'Freecash 全节点 1.0.5' },
        files: [
            { name: 'macOS', href: '/download/Freecash-1.0.5-MacOs.dmg', did: 'd1e14b1ec1bf6e4e04a72830f0e397b180e242c7bdc1cde65d992bf0803ace18' },
            { name: 'Windows x64', href: '/download/Freecash-1.0.5-win64.zip', did: 'a780853bc5e13b0e58c03e77436381e14f0171c6e87c1fba0ae4def1c4c03bd3' },
            { name: 'Linux (Docker)', href: '/download/Freecash_1.0.5-linux-docker.zip', did: '31b772b2628e44c3f3218a76e8b9bcc7bad7daab64992251dc6f03fc45a4049e' }
        ]
    },
    {
        title: { en: 'Protocols', zh: '协议文档' },
        files: [
            { name: 'Protocols.zip', size: 599683, sha256: '757d3afb83e4d1fe0bb642049364b9077acf46d5a70658aada337be5566596ad',
              href: 'https://github.com/nobodyoffc/Freeverse/releases/download/protocols-2026-12-07/Protocols.zip',
              label: { en: 'Protocol specifications, 2026-12-07 (FAPI, FBP, FBSP, FEIP, FTSP, FUDP, FVEP, IM)', zh: '协议规范，2026-12-07（FAPI、FBP、FBSP、FEIP、FTSP、FUDP、FVEP、IM）' } },
            { name: 'DIDS.sig.json', size: 567, sha256: 'cd44e15d940b704377d445bd6efe44bfc6e6195025a7db5e91861487f0236629',
              href: 'https://github.com/nobodyoffc/Freeverse/releases/download/protocols-2026-12-07/DIDS.sig.json',
              label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
        ]
    }
];

// "How the pieces fit" guide above the downloads. Diagram boxes and card chips
// jump to the release family (or section) named by `jump`.
export const GUIDE = {
    bands: {
        devices: { en: 'On your devices', zh: '你的设备' },
        servers: { en: 'Servers', zh: '服务器' },
        serversNote: {
            en: ['Run your own, or use public', 'ones such as freecash.info.'],
            zh: ['可自行部署，也可使用', 'freecash.info 等公共服务器。']
        }
    },
    nodes: {
        safe:     { name: 'Safe', jump: 'safe', sub: { en: 'offline keys & signing', zh: '离线密钥与签名' } },
        qr:       { name: 'EasyQR / ScanQR', jump: 'qr', sub: { en: 'carries data by QR', zh: '用二维码传递数据' } },
        freer:    { name: 'Freer', jump: 'freer', sub: { en: 'wallet · ID · chat · calls', zh: '钱包 · 身份 · 聊天 · 通话' } },
        mycoins:  { name: 'MyCoins', jump: 'mycoins', sub: { en: 'FCH, BTC, ETH…', zh: 'FCH、BTC、ETH…' } },
        explorer: { name: 'Explorer', jump: 'freeverse', sub: { en: 'web, in a browser', zh: '网页，在浏览器中' } },
        fapi:     { name: 'FapiServer', jump: 'freeverse', sub: { en: 'API for Freer', zh: '为 Freer 提供 API' } },
        apip:     { name: 'ApipServer', jump: 'freeverse', sub: { en: 'HTTP API · Tomcat', zh: 'HTTP API · Tomcat' } },
        manager:  { name: 'ApipManager', jump: 'freeverse', sub: { en: 'sets it up', zh: '配置它' } },
        es:       { name: 'Elasticsearch', sub: { en: 'indexed chain and FEIP data · install it yourself', zh: '链与 FEIP 索引数据 · 需自行安装' } },
        fch:      { name: 'FchParser', jump: 'freeverse', sub: { en: 'blocks, txs, cash', zh: '区块、交易、现金' } },
        feip:     { name: 'FeipParser', jump: 'freeverse', sub: { en: 'IDs, groups, mail…', zh: '身份、群组、邮件…' } },
        node:     { name: { en: 'Freecash full node', zh: 'Freecash 全节点' }, jump: 'dl-other', sub: { en: 'the FCH blockchain', zh: 'FCH 区块链' } }
    },
    edgeLabels: {
        blocks: { en: 'block files', zh: '区块文件' }
    },
    cards: [
        {
            title: { en: 'Everyday use', zh: '日常使用' },
            apps: ['freer'],
            text: {
                en: 'Wallet, CID identity, contacts, mail, chat, voice calls and meetings. Freer reaches the chain through a FAPI server over FUDP.',
                zh: '钱包、CID 身份、联系人、邮件、聊天、语音通话与会议。Freer 通过 FUDP 连接 FAPI 服务器访问链上数据。'
            }
        },
        {
            title: { en: 'Keep keys offline', zh: '离线保管密钥' },
            apps: ['safe', 'qr'],
            text: {
                en: 'Install Safe on a device that never goes online: it keeps keys and secrets and signs transactions, and data moves in and out only as QR codes. EasyQR and ScanQR show and scan long data as a series of codes. Freer can hold the same FID as watch-only.',
                zh: '把 Safe 装在永不联网的设备上：它保管密钥与秘密并签署交易，数据只以二维码进出。EasyQR 和 ScanQR 可将长数据显示或扫描为一组二维码。Freer 可以只读（观察）方式持有同一 FID。'
            }
        },
        {
            title: { en: 'Other coins', zh: '其他币种' },
            apps: ['mycoins'],
            text: {
                en: 'One private key for FCH, BTC, BCH, ETH and DOGE. FCH data comes from APIP servers; the other chains from public block explorers.',
                zh: '一个私钥管理 FCH、BTC、BCH、ETH 和 DOGE。FCH 数据来自 APIP 服务器，其他链的数据来自公共区块浏览器。'
            }
        },
        {
            title: { en: 'Run a server', zh: '运行服务器' },
            apps: ['dl-other', 'freeverse'],
            text: {
                en: 'Run a Freecash full node; FchParser reads its block files and FeipParser the OP_RETURN data, both indexing into Elasticsearch. FapiServer serves Freer over FUDP; ApipServer, set up with ApipManager, serves MyCoins and the Explorer over HTTP.',
                zh: '运行 Freecash 全节点；FchParser 读取它的区块文件，FeipParser 解析其中的 OP_RETURN 数据，二者都写入 Elasticsearch。FapiServer 通过 FUDP 为 Freer 提供服务；ApipServer（用 ApipManager 配置）通过 HTTP 为 MyCoins 和浏览器提供服务。'
            }
        },
        {
            title: { en: 'Build on it', zh: '开发' },
            apps: ['freeverse', 'dl-other'],
            text: {
                en: 'FC-JDK is the Java library under all the servers. FapiClient and ApipClient call the servers from a terminal, CryptoSign manages keys, signs and encrypts on the command line, and the Protocols specify every format.',
                zh: 'FC-JDK 是所有服务端所用的 Java 库。FapiClient 和 ApipClient 可在终端调用服务器，CryptoSign 在命令行中管理密钥、签名与加密，协议文档定义了所有数据格式。'
            }
        }
    ],
    // Chip names for card `apps` that are not release families
    chipNames: {
        'dl-other': { en: 'Full node & protocols', zh: '全节点与协议' }
    }
};
