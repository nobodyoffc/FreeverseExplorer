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
                version: '3.5.0',
                tag: 'v3.5.0',
                date: '2026-12-01',
                prerelease: false,
                requirements: { en: 'Android 9.0 (API 28) or newer', zh: 'Android 9.0（API 28）或更高版本' },
                notice: {
                    en: 'From 3.2.2, 3.3.0 or 3.4.0: installs in place, keys and data stay. From 3.1.1 or earlier: uninstall first, which erases the keys and data on the device; export your private keys, CIDs and secrets before uninstalling.',
                    zh: '从 3.2.2、3.3.0 或 3.4.0 升级：直接覆盖安装，密钥和数据保留。从 3.1.1 或更早版本升级：必须先卸载，卸载会清除设备上的密钥和数据；卸载前请先导出私钥、CID 和秘密。'
                },
                changes: {
                    en: [
                        'Text, Image and Video: publish works with covers, a Following tab, drafts, ratings and chain search; videos play in the app.',
                        'Edit or withdraw your own chat messages for 10 minutes after sending.',
                        'Reply with a quote, and @mention people in groups. Teams and rooms get announcements that members confirm.',
                        'The owner is prompted to rotate a team\'s key after members leave. Mark All Read in Talk, Team, Room and Square.',
                        'A single identity opens straight after the password; bottom-bar buttons show their names.',
                        'Tokens: a logo published with the deploy, and a holders page. Calls show who is calling.',
                        'Hash tool: Argon2id in place of SHA1. New launcher icon: the Freecash ƒ.'
                    ],
                    zh: [
                        '文本、图片与视频：发布带封面的作品，有“关注”页、草稿、评分和链上搜索；视频可在应用内播放。',
                        '发送后 10 分钟内可编辑或撤回自己的聊天消息。',
                        '引用回复，并可在群组中 @提及成员。团队和房间新增公告，成员需确认。',
                        '成员离开后提示团队所有者轮换密钥。聊、团队、房间和广场的“更多”菜单新增“全部已读”。',
                        '只有一个身份时输入密码后直接进入；底栏按钮下方显示名称。',
                        '通证：部署时发布图标，新增持有人页面。来电显示呼叫方信息。',
                        '哈希工具：用 Argon2id 取代 SHA1。新启动图标：Freecash ƒ。'
                    ]
                },
                signedWith: 'android',
                assets: [
                    { name: 'Freer-3.5.0.apk', size: 55292125, sha256: '25baac96d1b309590a795d2d1706aa8958a6f147a20961a650e43ca222852917' },
                    { name: 'DIDS.sig.json', size: 538, sha256: '410b224d41b0a2a724b2b5450b9d70dacbc06174dbf15278e521ee385c8a6103',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            },
            {
                platform: 'mac',
                title: 'Freer for macOS',
                repo: 'freer-mac',
                version: '0.8',
                tag: 'v0.8',
                date: '2026-12-01',
                prerelease: true,
                requirements: { en: 'macOS 14.0 or later, Apple silicon only', zh: 'macOS 14.0 或更高版本，仅支持 Apple 芯片' },
                notice: {
                    en: 'Developer ID signed and notarized by Apple.',
                    zh: '已使用 Developer ID 签名并通过 Apple 公证。'
                },
                changes: {
                    en: [
                        'Simplified Chinese, following the system or chosen in Settings; every control one size up.',
                        'Edit or withdraw your own chat messages for 10 minutes; reply with a quote and @mention people in groups.',
                        'Announcements in teams and rooms, and a Todo pane with everything waiting for your answer.',
                        'Publish: a Following tab; Carve free text into an OP_RETURN; token logos; one QR page; sign a file.',
                        'A vault with a single main FID opens it straight after the password.',
                        'Fixes: spent inputs and spent change no longer sit in Pending; key requests from new members are answered.',
                        'Build 10: a backup with one damaged object is read past it instead of stopping there.'
                    ],
                    zh: [
                        '简体中文，跟随系统或在设置中选择；所有控件放大一号。',
                        '发送后 10 分钟内可编辑或撤回自己的消息；可引用回复，并在群组中 @提及成员。',
                        '团队和房间公告，以及列出所有待你回应事项的“待办”面板。',
                        '发布：新增“关注”页；刻字：把任意文本写入 OP_RETURN；通证图标；统一的二维码页面；可为文件签名。',
                        '保险库中只有一个主 FID 时，输入密码后直接进入。',
                        '修复：已花费的输入和找零不再一直停留在“待确认”；新成员的密钥请求会得到回应。',
                        '第 10 版：备份文件中某个对象损坏时，跳过它继续读取后面的内容。'
                    ]
                },
                assets: [
                    { name: 'Freer-0.8.dmg', size: 19875557, sha256: '232ed4dfe2de7e91f16933309a0871a1e3034be93feb4944ac7f90a734d58527' },
                    { name: 'DIDS.sig.json', size: 550, sha256: '39b81dfbb48477e64e36d148f4271abb694863862474ac3d53d7236bafc37f6b',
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
                version: '2.5.1',
                tag: 'v2.5.1',
                date: '2026-12-01',
                prerelease: false,
                requirements: { en: 'Android 9 (API 28) or later', zh: 'Android 9（API 28）或更高版本' },
                notice: {
                    en: 'Coming from 2.3 or older, the first unlock moves your vault to a new format; don\'t go back to an older version afterwards. Backups exported from 2.5 always ask for their password, since a random password is no longer in the file.',
                    zh: '从 2.3 或更早版本升级时，首次解锁会把保险库迁移到新格式，之后请勿回退到旧版本。2.5 导出的备份导入时总会要求输入密码，因为随机密码不再写入文件。'
                },
                changes: {
                    en: [
                        'A new icon: the 密签 logo in iron on champagne gold, the same as Safe for macOS and iOS.',
                        'No other changes since 2.5.'
                    ],
                    zh: [
                        '新图标：香槟金底上的铁色“密签”标志，与 macOS 和 iOS 版 Safe 相同。',
                        '除此之外与 2.5 相同。'
                    ]
                },
                signedWith: 'android',
                assets: [
                    { name: 'Safe-2.5.1.apk', size: 49019874, sha256: '9f5d1e20df748b9e6ac5bca2d8456b556241dee4bdca2bcd5956402abbcd5d15' },
                    { name: 'DIDS.sig.json', size: 534, sha256: '88603fd3084907a83b3b61eddf40434f5f2a482ab9e5fa256fbb19b127046b32',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            },
            {
                platform: 'mac',
                title: 'Safe for macOS',
                repo: 'SafeForMac',
                version: '1.2.0',
                tag: 'v1.2.0',
                date: '2026-12-01',
                prerelease: false,
                requirements: { en: 'macOS 11 or later, Apple silicon (M1 or later)', zh: 'macOS 11 或更高版本，Apple 芯片（M1 及以上）' },
                notice: {
                    en: 'Developer ID signed and notarized by Apple: opens with no Gatekeeper warning. Coming from 1.0.x, the first unlock migrates the wallet (up to a minute); don\'t go back to 1.0.x afterwards.',
                    zh: '已使用 Developer ID 签名并通过 Apple 公证，打开时不会被系统拦截。从 1.0.x 升级时，首次解锁会迁移钱包（最多约一分钟），之后请勿回退到 1.0.x。'
                },
                changes: {
                    en: [
                        'Chinese when macOS is set to Chinese.',
                        'One Import keys dialog replaces the separate ones, as in Android Safe 2.5, and says when a backup is encrypted.',
                        'Input phrase stretches a phrase with Argon2id; Random keys and Find a nice FID; Security guidelines in Tools.',
                        'A new icon: the 密签 logo on champagne gold.'
                    ],
                    zh: [
                        'macOS 设为中文时显示中文。',
                        '一个“导入密钥”对话框取代原先的多个对话框（与 Android Safe 2.5 一致），并提示备份是否已加密。',
                        '输入密语时用 Argon2id 拉伸；新增“随机密钥”和“寻找靓号 FID”；工具中新增“安全指南”。',
                        '新图标：香槟金底上的“密签”标志。'
                    ]
                },
                assets: [
                    { name: 'Safe-1.2.0.dmg', size: 184467988, sha256: '17db39999e36bdebbc4fcb9cbb845a680f1182703f2041f7465431db66c9007c' },
                    { name: 'DIDS.sig.json', size: 556, sha256: '016a5237729d9b1b4a70932272b9274e257e20f7d6e5cde2331705f885d6588c',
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
                version: '0.1.4',
                tag: 'v0.1.4',
                date: '2026-12-01',
                prerelease: false,
                requirements: null,
                notice: null,
                changes: {
                    en: [
                        'Screenshots are blocked only on screens that show or take a secret (login, keys, Send\'s password prompt); the recent-apps thumbnail stays blank on Android 13+.',
                        'Swaps are tracked until they complete, from on-chain data; amounts ending in 111, 222 or 999 are refused.',
                        'Addresses with more than 200 FCH cashes show their full balance and can spend all of them.',
                        'FCH history shows sent payments with fee and confirmations, newest first.',
                        'Fix: typed characters did not reach the login password field on some phones.'
                    ],
                    zh: [
                        '仅在显示或输入密钥的界面（登录、密钥、发送时的密码框）禁止截图；Android 13 及以上的最近任务缩略图保持空白。',
                        '兑换交易根据链上数据跟踪至完成；拒绝以 111、222 或 999 结尾的金额。',
                        '超过 200 个 FCH 现金的地址显示完整余额，并可花费全部现金。',
                        'FCH 历史显示发出的付款及其手续费和确认数，最新的在前。',
                        '修复：部分手机上登录密码框收不到输入的字符。'
                    ]
                },
                signedWith: 'android',
                assets: [
                    { name: 'MyCoins-v0.1.4.apk', size: 93786254, sha256: '64086b9af3c8896864d2cafd1cc5dc7e53d2eb815fcc617518cfc6338cf2d70f' },
                    { name: 'DIDS.sig.json', size: 547, sha256: '44ca32ef1ae460102cb1b28dc259afbae048f83e1dbe9cbabb448ea4dcf81fe6',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            },
            {
                platform: 'mac',
                title: 'MyCoins for macOS',
                repo: 'MycoinsForMac',
                version: '0.1.5',
                tag: 'v0.1.5',
                date: '2026-12-01',
                prerelease: false,
                requirements: { en: 'macOS 11 Big Sur or later', zh: 'macOS 11 Big Sur 或更高版本' },
                notice: {
                    en: 'Signed with Developer ID and notarized by Apple: opens normally on first launch.',
                    zh: '已使用 Developer ID 签名并通过 Apple 公证，首次启动即可正常打开。'
                },
                changes: {
                    en: [
                        'Language setting: System, English or 中文.',
                        'Swaps are tracked until they complete, from on-chain data; amounts ending in 111, 222 or 999 are refused.',
                        'ETH and ERC-20 signing fixed (about half of transactions were rejected); fee and API fixes from Android.',
                        'Fixes: empty transaction history; dragging the window by its title strip.'
                    ],
                    zh: [
                        '语言设置：跟随系统、English 或中文。',
                        '兑换交易根据链上数据跟踪至完成；拒绝以 111、222 或 999 结尾的金额。',
                        '修复 ETH 和 ERC-20 签名（约一半交易曾被拒绝）；同步 Android 版的手续费和接口修复。',
                        '修复：交易历史为空；可再次拖动窗口标题栏。'
                    ]
                },
                assets: [
                    { name: 'MyCoins_0.1.5_universal.dmg', size: 9700438, sha256: '3700a3ab008d723abdfaa5937430ddb429f49b81e640005be8b2f972e7f64c76',
                      label: { en: 'All Macs (Intel + Apple silicon)', zh: '所有 Mac（Intel + Apple 芯片）' } },
                    { name: 'MyCoins_0.1.5_aarch64.dmg', size: 5005512, sha256: 'a571502d1291e0fc511f0d756c61922875a9c43908182ec307ca8720e0a40638',
                      label: { en: 'Apple silicon only, smaller', zh: '仅 Apple 芯片，体积更小' } },
                    { name: 'DIDS.sig.json', size: 671, sha256: 'bca0dde2f02104a3eb8eadf17f8bcb88c2b2aac983d87d36c559e7ba9d02e4ac',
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
                version: '2.3.1',
                tag: 'v2.3.1',
                date: '2026-12-01',
                prerelease: false,
                requirements: null,
                notice: {
                    en: 'Installs over 2.3. Coming from 2.2, uninstall it first: it was signed with a different key.',
                    zh: '可直接覆盖安装 2.3。从 2.2 升级时请先卸载：2.2 使用的是另一个签名密钥。'
                },
                changes: {
                    en: [
                        'A new app icon, the same as EasyQR for iOS and ScanQR for macOS.',
                        'No other changes since 2.3.'
                    ],
                    zh: [
                        '新应用图标，与 iOS 版 EasyQR 和 macOS 版 ScanQR 相同。',
                        '除此之外与 2.3 相同。'
                    ]
                },
                signedWith: 'android',
                assets: [
                    { name: 'easy-qr-2.3.1.apk', size: 6064348, sha256: 'a75d418a636fce12379e923b794c524f623a2565985357c70564f32fe5a49104' },
                    { name: 'DIDS.sig.json', size: 543, sha256: 'c4d67c700a428e4f4d932a29955941424a5e38396ba8de565589ec60af2853dc',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            },
            {
                platform: 'mac',
                title: 'ScanQR for macOS',
                repo: 'scanqr',
                version: '1.1',
                tag: 'v1.1',
                date: '2026-12-01',
                prerelease: false,
                requirements: { en: 'macOS 13 or later, Intel and Apple silicon', zh: 'macOS 13 或更高版本，支持 Intel 与 Apple 芯片' },
                notice: {
                    en: 'Developer ID signed and notarized by Apple: opens with no warning.',
                    zh: '已使用 Developer ID 签名并通过 Apple 公证，打开时没有警告。'
                },
                changes: {
                    en: [
                        'Notarized by Apple: opens with no Gatekeeper warning.',
                        'A new app icon, the same as EasyQR.',
                        'Universal binary: Apple silicon (arm64) + Intel (x86_64).'
                    ],
                    zh: [
                        '已通过 Apple 公证：打开时不再有系统拦截提示。',
                        '新应用图标，与 EasyQR 相同。',
                        '通用二进制：Apple 芯片（arm64）+ Intel（x86_64）。'
                    ]
                },
                assets: [
                    { name: 'ScanQR-1.1-universal.dmg', size: 678912, sha256: '2a0cea3d1f89a9f9a32e30cd167a53a38d855f0c3f23bf9cad5fa7e390747bdf' },
                    { name: 'DIDS.sig.json', size: 544, sha256: '1c0a92b5d589610f3fc0923d091e43805c134d6792cf6d10e959a615f61265d7',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            }
        ]
    },
    {
        id: 'freeverse',
        name: 'Freeverse',
        tagline: {
            en: 'Server and developer tools: chain and FEIP parsers, APIP and FAPI servers and clients, the FC-SDK library, and the explorer web app.',
            zh: '服务端与开发工具：链与 FEIP 解析器、APIP 与 FAPI 服务端和客户端、FC-SDK 库，以及浏览器网页应用。'
        },
        builds: [
            {
                platform: 'server',
                title: 'Freeverse',
                repo: 'Freeverse',
                version: '0.4.3',
                tag: 'v0.4.3',
                date: '2026-12-01',
                prerelease: true,
                requirements: {
                    en: 'Java 17+; ApipServer.war needs Tomcat 10+ (Jakarta Servlet); parsers and servers need Elasticsearch 8.8.0+. Run jars in an interactive terminal: they read the password from the console.',
                    zh: 'Java 17+；ApipServer.war 需要 Tomcat 10+（Jakarta Servlet）；解析器和服务端需要 Elasticsearch 8.8.0+。请在交互式终端中运行 jar，程序会从控制台读取密码。'
                },
                notice: {
                    en: 'After upgrading FchParser, run Repair Freer balances once from its menu. FeipParser rebuilds a statement index with a text publisher at first start; token covers and Nobody announcements already on chain are indexed only by a full reparse (Start New Parse from file). From v0.3.1 or older, also rename config/FEIP_v2.1_settings.json to FEIP_settings.json.',
                    zh: '升级 FchParser 后，请在其菜单中运行一次“Repair Freer balances”。FeipParser 首次启动时会重建 publisher 为文本类型的 statement 索引；链上已有的通证封面和 Nobody 公告需全量重新解析（Start New Parse from file）才会被索引。从 v0.3.1 或更早版本升级时，还需将 config/FEIP_v2.1_settings.json 改名为 FEIP_settings.json。'
                },
                changes: {
                    en: [
                        'FchParser: fixes balances overstated when a tx spends a cash created later in the same block; Repair Freer balances corrects stored ones.',
                        'MyCoins APIs: balances and UTXOs no longer cut off at 200 cashes; tx history includes sent payments, newest first.',
                        'FEIP4 Nobody: anyone may announce a leaked key. FEIP20 Token: an optional cover as the token\'s logo.',
                        'HAT from a published work and back; password bundles written as type 4; FapiServer --export/--import moves a server to a new host.'
                    ],
                    zh: [
                        'FchParser：修复同一区块中交易花费后面才创建的现金时余额被多算的问题；“Repair Freer balances”可修正已存储的余额。',
                        'MyCoins 接口：余额和 UTXO 不再截断于 200 个现金；交易历史包含发出的付款，最新的在前。',
                        'FEIP4 Nobody：任何人都可公告泄露的私钥。FEIP20 通证：可选的 cover 作为通证图标。',
                        '可由已发布作品生成 HAT 并反向生成；密码包以类型 4 写入；FapiServer --export/--import 可把服务器迁移到新主机。'
                    ]
                },
                assets: [
                    { name: 'FchParser.jar', size: 57933507, sha256: 'c896cd50de85f6c20ae9d8952b4c617ed2ab9823f1cf9cb7c7792011028a719b',
                      label: { en: 'Freecash chain parser: blocks, transactions, cash and inscriptions', zh: 'Freecash 链解析器：区块、交易、现金与刻字' } },
                    { name: 'FeipParser.jar', size: 58012800, sha256: '6a7a5c38c0bca59864e24543baed6b5af3d8e469bc3c1fc0aeb3ad73fdfb3882',
                      label: { en: 'FEIP parser: identity, organization and social data', zh: 'FEIP 解析器：身份、组织与社交数据' } },
                    { name: 'FapiServer.jar', size: 57810097, sha256: '204829da7758494c390123ab4fb63568ccefca0b15b4ed266a25f445bbdadf03',
                      label: { en: 'FAPI server: API provider for Freer over FUDP', zh: 'FAPI 服务端：基于 FUDP 为 Freer 提供 API' } },
                    { name: 'FapiClient.jar', size: 57810097, sha256: 'e1b144523edda3052b42626f43475b0da1b8cdca209fb0a875808977c624b22d',
                      label: { en: 'FAPI client', zh: 'FAPI 客户端' } },
                    { name: 'ApipServer.war', size: 62247071, sha256: 'ffc178f115e5279ecefc4e9c0898beb85ba0185760ecc9383d3c0fd4dcd5fd68',
                      label: { en: 'APIP server (web app) for the Freeverse explorer over HTTP', zh: 'APIP 服务端（Web 应用），通过 HTTP 为 Freeverse 浏览器提供 API' } },
                    { name: 'ApipManager.jar', size: 57947507, sha256: 'dd7d762c0e37ce9c95569f615d0f5b4d9312d304aabe7eb8a9162bf462758003',
                      label: { en: 'APIP manager: configure ApipServer before launching it', zh: 'APIP 管理器：启动 ApipServer 前配置参数' } },
                    { name: 'ApipClient.jar', size: 57860122, sha256: 'c52e4b47f05e8c2682a02e2fd40860c7b3e79e2a83d70530a2f84a3fbfccef31',
                      label: { en: 'APIP client', zh: 'APIP 客户端' } },
                    { name: 'CryptoSign.jar', size: 57810095, sha256: '4e928adca47554bdd4aeae59684cb3b470187133086a21b39b2fcb62e2403f04',
                      label: { en: 'CryptoSign tool', zh: 'CryptoSign 工具' } },
                    { name: 'FC-SDK.jar', size: 57810068, sha256: '11c26efabaded7a3eb94c80f97517bad32d11c2eb3072ae48bfedbcdaed29edb',
                      label: { en: 'FC-JDK library with all dependencies', zh: '含全部依赖的 FC-JDK 库' } },
                    { name: 'SHA256SUMS', size: 725, sha256: 'e1fbe6abbf01ee5e24d4fe2ddd4edac106ef9058610bd020ffc38bf3c87e1ccf',
                      label: { en: 'Checksums: shasum -a 256 -c SHA256SUMS', zh: '校验文件：shasum -a 256 -c SHA256SUMS' } },
                    { name: 'DIDS.sig.json', size: 1896, sha256: '33be237bb162f70d8b303c42a3a078d2a9d14453192ba62f2718cf7c7d0c1182',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            },
            {
                platform: 'server',
                title: 'Freeverse Explorer',
                repo: 'FreeverseExplorer',
                version: '1.2',
                tag: 'v1.2',
                date: '2026-12-01',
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
                        'Downloads: every current release with its signed DID list; each file\'s DID beside its SHA-256; app icons; a Videos filter.',
                        'Token detail shows the deployer\'s logo (FEIP20 cover).',
                        'Image, Sound, Statement and Video pages get titles; an Image page shows the image, checked against its DID.',
                        'Detail pages fetch from the server in use. School episodes re-exported with the new app icons.'
                    ],
                    zh: [
                        '下载：列出所有当前版本及其签名的 DID 清单；每个文件的 DID 显示在 SHA-256 旁；应用图标；视频筛选。',
                        '通证详情显示部署者的图标（FEIP20 cover）。',
                        '图片、声音、声明和视频页面新增标题；图片页显示图片本身，并按其 DID 校验。',
                        '详情页从当前使用的服务器获取数据。学堂视频用新应用图标重新导出。'
                    ]
                },
                assets: [
                    { name: 'FreeverseExplorer.zip', size: 598342, sha256: '53f992ffbbebb6ede3ee20bb846eed1040e343e5c87c82d05f207c93f287c906',
                      label: { en: 'The explorer web app: unzip into Tomcat webapps', zh: '浏览器网页应用：解压到 Tomcat 的 webapps 目录' } },
                    { name: 'SHA256SUMS', size: 88, sha256: '566e402f8f1a91ee75d7f949b48fec18abc6d2d14bfc28af430deaaf7d1e7efe',
                      label: { en: 'Checksums: shasum -a 256 -c SHA256SUMS', zh: '校验文件：shasum -a 256 -c SHA256SUMS' } },
                    { name: 'DIDS.sig.json', size: 654, sha256: '951513b7abfe79cf08ef51a9b9b32772bcb17383a1cc99ca691f01fe48c644dc',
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
            { name: 'Protocols.zip', size: 598234, sha256: '11108adab2862112696774b370dc9aaa8dedbbca9e8dba56f1562d0b677d41aa',
              href: 'https://github.com/nobodyoffc/Freeverse/releases/download/protocols-2026-12-01/Protocols.zip',
              label: { en: 'Protocol specifications, 2026-12-01 (FAPI, FBP, FBSP, FEIP, FTSP, FUDP, FVEP, IM)', zh: '协议规范，2026-12-01（FAPI、FBP、FBSP、FEIP、FTSP、FUDP、FVEP、IM）' } },
            { name: 'DIDS.sig.json', size: 567, sha256: '30a21b5946be18dbd1078ccf379853fbb3fae6cdd7f48b5fbe40123591a71a00',
              href: 'https://github.com/nobodyoffc/Freeverse/releases/download/protocols-2026-12-01/DIDS.sig.json',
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
                en: 'FC-SDK is the Java library under all the servers. FapiClient and ApipClient call the servers from a terminal, CryptoSign manages keys, signs and encrypts on the command line, and the Protocols specify every format.',
                zh: 'FC-SDK 是所有服务端所用的 Java 库。FapiClient 和 ApipClient 可在终端调用服务器，CryptoSign 在命令行中管理密钥、签名与加密，协议文档定义了所有数据格式。'
            }
        }
    ],
    // Chip names for card `apps` that are not release families
    chipNames: {
        'dl-other': { en: 'Full node & protocols', zh: '全节点与协议' }
    }
};
