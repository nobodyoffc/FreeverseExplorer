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
                version: '3.7.0',
                tag: 'v3.7.0',
                date: '2026-12-12',
                prerelease: false,
                requirements: { en: 'Android 9.0 (API 28) or newer', zh: 'Android 9.0（API 28）或更高版本' },
                notice: {
                    en: 'From 3.2.2 or later: installs in place, keys and data stay. From 3.1.1 or earlier: uninstall first, which erases the keys and data on the device; export your private keys, CIDs and secrets before uninstalling.',
                    zh: '从 3.2.2 或更高版本升级：直接覆盖安装，密钥和数据保留。从 3.1.1 或更早版本升级：必须先卸载，卸载会清除设备上的密钥和数据；卸载前请先导出私钥、CID 和秘密。'
                },
                changes: {
                    en: [
                        'Check for updates in Settings: the new APK is fetched by the DID in Freer\'s App record on chain, and its package, version and signer are checked before installing.',
                        'Remarks with threads of replies on their own page; Rate and Remarks on every work card; apps, services, protocols and code can be remarked on.',
                        'Follow a contact per kind (follow + muted kinds), and a Statements page for the contacts you follow.',
                        'Sound works beside Text, Image and Video; a full-screen works viewer with pinch zoom; a detail page downloads nothing until asked.',
                        'Broken-off DISK downloads resume where they stopped; one download per file; progress bars on the Downloads page.',
                        'Top up in the app when a server refuses for want of balance, and when a call relay runs out mid-call.',
                        'Meetings: minimize chip, host Everyone menu, a menu on each person, Allow back for a removed member.',
                        'Fixes: a meeting speaker paused for good by a frame arriving after its attestation; large downloads over lossy networks ran the phone out of memory.'
                    ],
                    zh: [
                        '设置中可检查更新：按链上飞人应用记录中的 DID 下载新 APK，安装前检查包名、版本和签名者。',
                        '评论有独立页面，可回复成串；每张作品卡片都可评分和评论；应用、服务、协议和代码也可评论。',
                        '可按类别关注联系人（follow + 屏蔽类别），并新增“声明”页面显示所关注联系人的声明。',
                        '新增声音作品，与文字、图片、视频并列；作品全屏查看并可双指缩放；详情页未经要求不下载任何内容。',
                        '中断的 DISK 下载可从断点续传；同一文件同时只下载一次；下载页显示进度条。',
                        '服务器因余额不足拒绝服务时、以及通话中中继余额耗尽时，可在应用内直接充值。',
                        '会议：最小化标签、主持人“全体”菜单、每个人的菜单，可允许被移出的成员重新加入。',
                        '修复：帧晚于其证明到达时发言者被永久暂停；在丢包严重的网络上下载大文件导致手机内存耗尽。'
                    ]
                },
                signedWith: 'android',
                assets: [
                    { name: 'Freer-3.7.0.apk', size: 55390154, sha256: '9b6ef6efe818d501caa9674645c3d77c9e8724084188757eab0cde9bc12b92e6' },
                    { name: 'DIDS.sig.json', size: 538, sha256: '267c0d31c284460624a5f59980ea05b693dbcfea13957df737071cff5c452cc9',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            },
            {
                platform: 'mac',
                title: 'Freer for macOS',
                repo: 'freer-mac',
                version: '0.10',
                tag: 'v0.10',
                date: '2026-12-12',
                prerelease: true,
                requirements: { en: 'macOS 14.0 or later, Apple silicon only', zh: 'macOS 14.0 或更高版本，仅支持 Apple 芯片' },
                notice: {
                    en: 'Developer ID signed and notarized by Apple.',
                    zh: '已使用 Developer ID 签名并通过 Apple 公证。'
                },
                changes: {
                    en: [
                        'Check for updates in Settings, from Freer for Mac\'s App record on chain (hash-checked DMG).',
                        'Remarks with threads of replies; Rate and Remarks on every work card; apps, services, protocols and code can be remarked on.',
                        'Follow a contact per kind; Statements get a read badge.',
                        'A viewer window for works with zoom and full screen; drop a file onto Publish to fill its DID.',
                        'Broken-off DISK downloads resume where they stopped; one download per file.',
                        'Top-up asks for BASE, DOCK and DISK, and for a call relay that runs out.',
                        'Meetings: minimize chip, host Everyone menu, a menu on each person, Allow back; drop files onto a chat to share them.',
                        'Fixes: a meeting speaker paused for good by a frame arriving after its attestation; FUDP stalls on lossy networks.'
                    ],
                    zh: [
                        '设置中可检查更新：按链上 Freer for Mac 应用记录下载 DMG 并校验哈希。',
                        '评论可回复成串；每张作品卡片都可评分和评论；应用、服务、协议和代码也可评论。',
                        '可按类别关注联系人；声明显示已读标记。',
                        '作品在独立窗口中查看，可缩放和全屏；把文件拖到发布页即可填入其 DID。',
                        '中断的 DISK 下载可从断点续传；同一文件同时只下载一次。',
                        'BASE、DOCK、DISK 余额不足或通话中继余额耗尽时提示充值。',
                        '会议：最小化标签、主持人“全体”菜单、每个人的菜单、允许重新加入；把文件拖到聊天中即可分享。',
                        '修复：帧晚于其证明到达时发言者被永久暂停；在丢包网络上 FUDP 停滞。'
                    ]
                },
                assets: [
                    { name: 'Freer-0.10.dmg', size: 22054561, sha256: 'e63dd6e73bb8d7e025b2fa5dbc2710b08348bc4a4d5adf255aff78f94fa03116' },
                    { name: 'DIDS.sig.json', size: 554, sha256: '0f99bab76e78ac3234c839a5b2b3f30b1eeb1091952e3f0cb0b676500f8df89d',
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
                version: '2.7',
                tag: 'v2.7',
                date: '2026-12-14',
                prerelease: false,
                requirements: { en: 'Android 9 (API 28) or later', zh: 'Android 9（API 28）或更高版本' },
                notice: {
                    en: 'Coming from 2.3 or older, the first unlock moves your vault to a new format; don\'t go back to an older version afterwards. Backups exported from 2.5 always ask for their password, since a random password is no longer in the file.',
                    zh: '从 2.3 或更早版本升级时，首次解锁会把保险库迁移到新格式，之后请勿回退到旧版本。2.5 导出的备份导入时总会要求输入密码，因为随机密码不再写入文件。'
                },
                changes: {
                    en: [
                        'Signs for MyCoins\' watch-only keys, offline: BCH, BTC (bc1q… and classic 1… coins), DOGE, ETH, USDT and USDC.',
                        'Every payment is reviewed on a highlighted card decoded from the TX itself; foreign inputs, dust or an out-of-range fee are refused.',
                        'A key\'s Pubkey row shows its public key as a QR code for MyCoins; a request split over several QR codes is scanned code by code.',
                        'Contacts: FEIP12 follow and followMute. Fix: BCH/BTC fee rates are rounded, not truncated.'
                    ],
                    zh: [
                        '离线为 MyCoins 的观察钱包签名：BCH、BTC（bc1q… 和传统 1… 地址的币）、DOGE、ETH、USDT 和 USDC。',
                        '每笔付款都在从交易本身解码出的高亮卡片上确认；外来输入、粉尘输出或超出范围的手续费会被拒绝。',
                        '密钥的公钥一行可显示公钥二维码供 MyCoins 导入；分成多个二维码的请求可逐个扫描。',
                        '联系人：FEIP12 follow 和 followMute。修复：BCH/BTC 手续费率改为四舍五入，不再截断。'
                    ]
                },
                signedWith: 'android',
                assets: [
                    { name: 'Safe-2.7.apk', size: 49168987, sha256: 'd84e5005c7b155340ccfbd37857756c51aa4cf40eb58f56da10a5ed283ccd8b5' },
                    { name: 'DIDS.sig.json', size: 526, sha256: 'a62f5030acf3aaf0450d4309740ec41e3c37397e21588a16872c3eb103674c97',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            },
            {
                platform: 'mac',
                title: 'Safe for macOS',
                repo: 'SafeForMac',
                version: '1.4.0',
                tag: 'v1.4.0',
                date: '2026-12-14',
                prerelease: false,
                requirements: { en: 'macOS 11 or later, Apple silicon (M1 or later)', zh: 'macOS 11 或更高版本，Apple 芯片（M1 及以上）' },
                notice: {
                    en: 'Developer ID signed and notarized by Apple: opens with no Gatekeeper warning. Coming from 1.0.x, the first unlock migrates the wallet (up to a minute); don\'t go back to 1.0.x afterwards.',
                    zh: '已使用 Developer ID 签名并通过 Apple 公证，打开时不会被系统拦截。从 1.0.x 升级时，首次解锁会迁移钱包（最多约一分钟），之后请勿回退到 1.0.x。'
                },
                changes: {
                    en: [
                        'Signs for MyCoins\' watch-only keys, offline: BCH, BTC (bc1q… and classic 1… coins), DOGE, ETH, USDT and USDC; FCH signing unchanged.',
                        'Sign TX reviews another chain\'s request: payments highlighted, change, data, coins spent and fee.',
                        'A request split over several QR codes is scanned one code after another; Import TX info gets a Sign the TX button.'
                    ],
                    zh: [
                        '离线为 MyCoins 的观察钱包签名：BCH、BTC（bc1q… 和传统 1… 地址的币）、DOGE、ETH、USDT 和 USDC；FCH 签名不变。',
                        '签名交易页可审核其他链的请求：高亮显示付款、找零、数据、花费的币和手续费。',
                        '分成多个二维码的请求可逐个扫描；“导入交易信息”新增“签名交易”按钮。'
                    ]
                },
                assets: [
                    { name: 'Safe-1.4.0.dmg', size: 184849163, sha256: '564b490479ebce02b5dff78560fdcc64c47d80fe7bf79576e7996de3eb775f8b' },
                    { name: 'DIDS.sig.json', size: 556, sha256: '62a248014e60e250e09a33fcc71e0358638a6765f8cc7a6f0b951dcce7069f4f',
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
                version: '0.1.7',
                tag: 'v0.1.7',
                date: '2026-12-14',
                prerelease: false,
                requirements: null,
                notice: null,
                changes: {
                    en: [
                        'Send with Safe from watch-only keys: FCH, BCH, BTC, DOGE, ETH, USDT and USDC. The unsigned TX goes to Safe as QR codes; the signed TX is checked before it is broadcast.',
                        'BTC uses native SegWit (bc1q…) addresses and also watches the classic 1… address; strict address checks refuse Taproot and other coins\' addresses.',
                        'A Max button on Send; the amount and whole address in a highlighted box; ETH broadcasts are safe to retry.',
                        'One Import Key field for hex, WIF and key cipher. Swap shows the price impact; a drifted payout can be rejected with "Not this payout".'
                    ],
                    zh: [
                        '观察钱包可通过 Safe 发送：FCH、BCH、BTC、DOGE、ETH、USDT 和 USDC。未签名交易以二维码交给 Safe，签好的交易经核对后再广播。',
                        'BTC 使用原生隔离见证（bc1q…）地址，同时观察传统 1… 地址；严格的地址检查会拒绝 Taproot 和其他币种的地址。',
                        '发送页新增“最大”按钮；金额和完整地址显示在高亮框中；ETH 广播可安全重试。',
                        '导入密钥合并为一个输入框，自动识别十六进制、WIF 和密钥密文。兑换显示价格影响；偏离的到账可用“不是这笔”拒绝。'
                    ]
                },
                signedWith: 'android',
                assets: [
                    { name: 'MyCoins-v0.1.7.apk', size: 94064646, sha256: '554aefaf446b44a4cbec8ea62ba9ea7ba27ab174ad344c52d31a50e79e03fbe5' },
                    { name: 'DIDS.sig.json', size: 548, sha256: '5b87d996cab915d5d25619b79592604ae8fc69ad1bdf455491375443a77adb27',
                      label: { en: 'Signed DID list (FJYN3D7x…): paste into Freer, Tools → Verify', zh: '签名的 DID 清单（FJYN3D7x…）：粘贴到飞人“工具 → 验签”' } }
                ]
            },
            {
                platform: 'mac',
                title: 'MyCoins for macOS',
                repo: 'MycoinsForMac',
                version: '0.1.8',
                tag: 'v0.1.8',
                date: '2026-12-14',
                prerelease: false,
                requirements: { en: 'macOS 11 Big Sur or later', zh: 'macOS 11 Big Sur 或更高版本' },
                notice: {
                    en: 'Signed with Developer ID and notarized by Apple: opens normally on first launch.',
                    zh: '已使用 Developer ID 签名并通过 Apple 公证，首次启动即可正常打开。'
                },
                changes: {
                    en: [
                        'Send with Safe from watch-only keys: BCH, BTC, DOGE, ETH, USDT and USDC, by QR codes or copied text; the signed TX is checked before it is broadcast.',
                        'BTC SegWit (bc1q…) addresses with the classic 1… address watched; strict address checks; a Max button. One Import Key field for hex, WIF and key cipher.',
                        'Swap shows the price impact; messages and Logout work again; a Quit item; the passphrase shows as typed.'
                    ],
                    zh: [
                        '观察钱包可通过 Safe 发送：BCH、BTC、DOGE、ETH、USDT 和 USDC，用二维码或复制文本传递；签好的交易经核对后再广播。',
                        'BTC 使用隔离见证（bc1q…）地址并观察传统 1… 地址；严格的地址检查；新增“最大”按钮。导入密钥合并为一个输入框，支持十六进制、WIF 和密钥密文。',
                        '兑换显示价格影响；提示消息和退出登录恢复正常；新增“退出”菜单项；密语按输入显示。'
                    ]
                },
                assets: [
                    { name: 'MyCoins_0.1.8_universal.dmg', size: 10528799, sha256: '96a2e3ab6498da85bbcedcb3bc482fc51b598752c8933f5cd169d18fa496f055',
                      label: { en: 'All Macs (Intel + Apple silicon)', zh: '所有 Mac（Intel + Apple 芯片）' } },
                    { name: 'MyCoins_0.1.8_aarch64.dmg', size: 5391839, sha256: '7acade613ca1a10f4e09a4ff9a5754eae10a4617350c566e629c89ffa448c8d7',
                      label: { en: 'Apple silicon only, smaller', zh: '仅 Apple 芯片，体积更小' } },
                    { name: 'DIDS.sig.json', size: 672, sha256: 'c9fed200a5e0271db048dab9bf070f1ed395c814657b018681a9a043f3a6f285',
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
                    { name: 'DIDS.sig.json', size: 543, sha256: 'd5c3cd2427680b87a8e2d1ab13ca8b8aa85e911bd0d615e5e5fb2960769b10df',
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
                    { name: 'DIDS.sig.json', size: 544, sha256: '26a30e895ada7b8d044ba3543aa419dbba3c47169b9a9f581894796f0bbc8fcd',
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
                version: '0.4.6',
                tag: 'v0.4.6',
                date: '2026-12-14',
                prerelease: true,
                requirements: {
                    en: 'Java 17+; ApipServer.war needs Tomcat 10+ (Jakarta Servlet); parsers and servers need Elasticsearch 8.8.0+. Run jars in an interactive terminal: they read the password from the console.',
                    zh: 'Java 17+；ApipServer.war 需要 Tomcat 10+（Jakarta Servlet）；解析器和服务端需要 Elasticsearch 8.8.0+。请在交互式终端中运行 jar，程序会从控制台读取密码。'
                },
                notice: {
                    en: 'From v0.4.5: replace FeipParser.jar only; if you ever ran Start New Parse from file with v0.4.5 or older, run it again. From v0.4.4 or older: after upgrading FeipParser, run a full reparse (remarks now carry onId, rootId and depth), and redeploy ApipServer and FapiServer; APIP entityByIds and entitySearch moved from /sn0/ to /sn1/. From v0.4.2 or older, also run Repair Freer balances once from the FchParser menu; from v0.3.1 or older, rename config/FEIP_v2.1_settings.json to FEIP_settings.json.',
                    zh: '从 v0.4.5 升级：只需替换 FeipParser.jar；如曾用 v0.4.5 或更早版本运行过“Start New Parse from file”，请用新版本再运行一次。从 v0.4.4 或更早版本升级：升级 FeipParser 后请全量重新解析（评论新增 onId、rootId 和 depth 字段），并重新部署 ApipServer 和 FapiServer；APIP 的 entityByIds 和 entitySearch 从 /sn0/ 移到 /sn1/。从 v0.4.2 或更早版本升级时，还需在 FchParser 菜单中运行一次“Repair Freer balances”；从 v0.3.1 或更早版本升级时，需将 config/FEIP_v2.1_settings.json 改名为 FEIP_settings.json。'
                },
                changes: {
                    en: [
                        'FeipParser, Start New Parse from file: it kept the FEIP fields on the freer index, so each FEIP6 Master op found its master "already set" and left no freer_history record. A new parse now clears those fields first.',
                        'Protocols: the PIDs of FAPI12 DISK, FAPI16 CALL and FIMP5 Call are filled in.',
                        'Only FeipParser changed: every other file is the v0.4.5 file, byte for byte, and those jars print v0.4.5 at startup.'
                    ],
                    zh: [
                        'FeipParser 的“Start New Parse from file”：此前保留了 freer 索引上的 FEIP 字段，导致每个 FEIP6 Master 操作都发现主人“已设置”，不留下 freer_history 记录。现在新的解析会先清除这些字段。',
                        '协议：补填了 FAPI12 DISK、FAPI16 CALL 和 FIMP5 Call 的 PID。',
                        '只有 FeipParser 有变化：其余文件与 v0.4.5 完全相同（逐字节），这些 jar 启动时显示 v0.4.5。'
                    ]
                },
                assets: [
                    { name: 'FchParser.jar', size: 56902098, sha256: 'cceeb1ca2867a5915dabe4df3a5c6c3470a9e1e9e547e4c72909c44114e782ea',
                      label: { en: 'Freecash chain parser: blocks, transactions, cash and inscriptions', zh: 'Freecash 链解析器：区块、交易、现金与刻字' } },
                    { name: 'FeipParser.jar', size: 57670381, sha256: 'c76dc4c247648b0fa0b2a0284190b106fb70214fa8c8eb0e3e1505cbe7a27d4c',
                      label: { en: 'FEIP parser: identity, organization and social data', zh: 'FEIP 解析器：身份、组织与社交数据' } },
                    { name: 'FapiServer.jar', size: 56772097, sha256: '0da6e1b8e387293a73e7aa374fa7f90772091ff7d01ac85f5a78c09a4672f0bf',
                      label: { en: 'FAPI server: API provider for Freer over FUDP', zh: 'FAPI 服务端：基于 FUDP 为 Freer 提供 API' } },
                    { name: 'FapiClient.jar', size: 56772096, sha256: 'a91d6ef61c72c2768ab338a4b55c70fe50000743a6a37ef6cedec116ae50a2cb',
                      label: { en: 'FAPI client', zh: 'FAPI 客户端' } },
                    { name: 'ApipServer.war', size: 62276020, sha256: '0502a9b33282ef7ab94bd30d20598bf51ed7aa78b1fca8351897a2b2fcc721ee',
                      label: { en: 'APIP server (web app) for the Freeverse explorer over HTTP', zh: 'APIP 服务端（Web 应用），通过 HTTP 为 Freeverse 浏览器提供 API' } },
                    { name: 'ApipManager.jar', size: 56729204, sha256: '2aafc21627462c2eb00e800fdc6bd6d90890e1d8762de977ffa39d18be7bbdc9',
                      label: { en: 'APIP manager: configure ApipServer before launching it', zh: 'APIP 管理器：启动 ApipServer 前配置参数' } },
                    { name: 'ApipClient.jar', size: 56829245, sha256: '964d34f72b9d68722835ffeee2bcd6c188222aaec116517284d897a33f9cee46',
                      label: { en: 'APIP client', zh: 'APIP 客户端' } },
                    { name: 'CryptoSign.jar', size: 56772092, sha256: '5391e0e7fda09d4c19768eef15f9327609b728d811a8e5abd8357b471f69ff4d',
                      label: { en: 'CryptoSign tool', zh: 'CryptoSign 工具' } },
                    { name: 'FC-JDK-all.jar', size: 56772074, sha256: 'b56e543355b9f37b2cb9344c7e7bcf6a042c13a3686418dea14502e74a70673a',
                      label: { en: 'FC-JDK library with all dependencies', zh: '含全部依赖的 FC-JDK 库' } },
                    { name: 'SHA256SUMS', size: 729, sha256: 'd6b3db73db45b6adb1914076c4f0738fcd50b576e8a1011dd403651393aecf23',
                      label: { en: 'Checksums: shasum -a 256 -c SHA256SUMS', zh: '校验文件：shasum -a 256 -c SHA256SUMS' } },
                    { name: 'DIDS.sig.json', size: 1900, sha256: '81a2cb0852bea6da7f4a2a2bfc86e47c15de2626d9ae68e6ac94fa29299c5fa7',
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
                    { name: 'DIDS.sig.json', size: 654, sha256: 'aae6537f86b94ce1dce4ee41050ae01b0b1b6cca89ca48642ed319d3c43741a1',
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
            { name: 'Protocols.zip', size: 610949, sha256: '8a6f0f5c2b375ea862aa291e21402d3dd276b66450f03f1f3ce6adcdbecd56df',
              href: 'https://github.com/nobodyoffc/Freeverse/releases/download/protocols-2026-12-12/Protocols.zip',
              label: { en: 'Protocol specifications, 2026-12-12 (FAPI, FBP, FBSP, FEIP, FTSP, FUDP, FVEP, IM)', zh: '协议规范，2026-12-12（FAPI、FBP、FBSP、FEIP、FTSP、FUDP、FVEP、IM）' } },
            { name: 'DIDS.sig.json', size: 567, sha256: '3ecaa0d54cb85098ca81d0bc5f470709439a04e50489898ec85e33039e94af98',
              href: 'https://github.com/nobodyoffc/Freeverse/releases/download/protocols-2026-12-12/DIDS.sig.json',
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
