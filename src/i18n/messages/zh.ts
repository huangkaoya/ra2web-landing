import type { Messages } from '../types';

export const zh: Messages = {
  meta: {
    title: '红警下载与在线玩｜RA2WEB 红色井界｜尤里的复仇、共和国之辉',
    description:
      'RA2WEB 红色井界提供红警下载、红色警戒2下载、尤里的复仇下载与共和国之辉相关玩法说明。支持红警在线玩、网页版直玩，以及 Windows、macOS、Linux 客户端和安卓、iOS 手机玩红警。',
    keywords:
      '红警下载,红色警戒2下载,尤里的复仇下载,共和国之辉下载,红警在线玩,网页版直玩,红警客户端下载,安卓玩红警,iOS玩红警,Windows玩红警2,macOS玩红警2,Linux玩尤里的复仇,RA2WEB,红色井界,RERA21',
    pages: {
      news: '查看 RA2WEB 红色井界的官方新闻、游戏更新、赛事活动与社区公告。',
      patchNotes: '查阅 RA2WEB 红色井界的历史版本更新记录，了解各版本的功能与修复。',
      privacy: '阅读 RA2WEB 红色井界的隐私政策，了解个人数据如何收集、使用和保护。',
      cookies: '了解 RA2WEB 红色井界如何使用 Cookie，以及如何管理相关设置。',
      tos: '阅读 RA2WEB 红色井界的服务条款，了解账号、游戏服务和网站的使用规则。',
      download:
        '下载 RERA21 v0.0.5：Windows、macOS、Linux 客户端，以及 Android APK 与 iOS IPA。安装包不含游戏资源，首次启动请导入自备文件。',
    },
  },
  switcher: {
    label: '语言',
    zh: '中文',
    en: 'English',
  },
  nav: {
    home: '首页',
    launchpad: '启动台',
    features: '核心特色',
    community: '社区',
    media: '频道',
    news: '新闻',
    download: '下载',
    faq: '问答',
    play: '开玩',
    logoAria: '返回首页',
    openMenu: '打开菜单',
    closeMenu: '关闭菜单',
  },
  banner: {
    kicker: '战术指挥中心 · 技术门户',
    welcome: '欢迎回来，指挥官',
    heading: 'RA2WEB 红色井界',
    intro:
      '红警下载、红警在线玩与网页版直玩集中在同一指挥台。浏览器可立即开局，也可获取 RERA21 客户端，在 Windows、macOS、Linux、安卓与 iOS 上运行红色警戒2和尤里的复仇。',
    playRera: 'RERA21 网页直玩',
    playNow: '网页开玩',
    playYuri: '尤里的复仇直玩',
    reliable: 'Bilibili Toy',
    stable: '稳定服',
    download: '客户端下载',
    platforms: '安卓、iOS、Windows、macOS、Linux 全平台支持',
    slides: [
      { title: '激烈跨海苏盟对决', subtitle: '对战实况展示' },
      {
        title: '安卓平板上畅玩',
        subtitle: '移动端演示（图为摇杆高速移动地图中所以会有重影）',
      },
      { title: '击败敌人！', subtitle: '对战实况展示' },
    ],
    goToSlide: '转到第 {n} 张',
  },
  launchpad: {
    title: '多平台启动台',
    intro: '按设备选择入口：网页直玩、桌面客户端，或安卓与 iOS 移动端。所有客户端与移动端安装包均为 RERA21 v0.0.5。',
    tabWeb: '网页直玩',
    tabDesktop: '桌面客户端',
    tabMobile: '安卓与 iOS',
    webLead: '无需安装即可开局。RERA21 网页版、红色井界网页服、Bilibili Toy 与尤里的复仇网页入口均保留。',
    desktopLead: '下载对应系统的 RERA21 v0.0.5 安装包。Windows 与 Linux 需先解压，macOS 请按芯片选择 Apple Silicon 或 Intel。',
    mobileLead: '安卓下载 ARM64 APK；iOS 下载未签名 IPA，需自行签名后安装。手机与平板同样需要导入自备游戏资源。',
    reraWebTitle: 'RERA21 网页直玩',
    reraWebBody: '打开 RERA21 网页版，按当前语言进入对局。适合想先体验开源引擎、再决定是否安装客户端的指挥官。',
    browserTitle: '红色井界网页开玩',
    browserBody: '进入 game.ra2web.com，使用浏览器进行联机、战役或遭遇战。电脑与手机浏览器均可打开。',
    biliTitle: 'Bilibili Toy 直玩',
    biliBody: '保留哔哩哔哩 Toy 入口，便于在常用平台中直接打开游戏。',
    yuriTitle: '尤里的复仇网页直玩',
    yuriBody: '通过尤里的复仇网页入口加载资料片资源，开始单机或联机。',
    open: '立即进入',
    download: '下载安装包',
    notes: '安装包不含游戏资源。遭遇战开局规则已在 v0.0.5 变更，若要继续已有遭遇战存档，请保留先前版本。',
  },
  install: {
    title: '安装与资源导入',
    intro: '红警客户端下载完成后，按系统完成解压或安装，再导入你拥有的《红色警戒2》与《尤里的复仇》文件。玩资料片时仍需要原版基础资源。',
    steps: [
      {
        title: '选择平台安装包',
        body: 'Windows x64 下载 ZIP 并完整解压；Linux x64 解压 tar.gz 后运行客户端。Mac 请先打开“关于本机”：M 系列选 Apple Silicon，Intel 处理器选 Intel，打开 DMG 后将应用拖到“应用程序”。',
      },
      {
        title: '准备移动端',
        body: '安卓安装 ARM64 APK。iOS 提供未签名 IPA，需使用你自己的签名方式安装。Android 与 iOS 均为测试构建，触控操作仍在持续改进。',
      },
      {
        title: '导入游戏资源',
        body: '电脑上可自动查找或手动选择游戏目录。手机和平板上请通过文件选择器导入。首次启动也可使用「获取游戏文件」。共和国之辉等经典模组需在已导入的原版资源上另行配置。',
      },
    ],
    saveNote: 'v0.0.5 调整了遭遇战开局规则。若要继续已有的遭遇战存档，请保留先前版本客户端。',
    dataNote: 'RERA21 安装包不含商业游戏资源。请通过 EA 或授权商店获取原版《红色警戒2》和《尤里的复仇》。',
    more: '查看 v0.0.5 发布说明与校验值',
  },
  faq: {
    title: '下载与游玩问答',
    intro: '围绕红警下载、尤里的复仇下载、网页版直玩和各平台客户端，整理指挥官最常问的问题。',
    items: [
      {
        q: '在哪里进行红警下载和红色警戒2下载？',
        a: '本站提供 RA2WEB 团队全面自研的 RERA21 引擎安装包，覆盖 Windows、macOS、Linux、Android 与 iOS。安装包不含原版游戏资源，红色警戒2本体请通过 EA 或授权商店获取后再导入。',
      },
      {
        q: '尤里的复仇下载后要另装一个客户端吗？',
        a: '不必。同一个 RERA21 客户端可管理原版与资料片。导入《红色警戒2》基础资源和《尤里的复仇》文件后，在客户端内切换模式即可。',
      },
      {
        q: '共和国之辉下载和红警客户端是什么关系？',
        a: '共和国之辉是基于红色警戒2的经典模组。请先完成红警客户端下载并导入原版资源，再按模组说明配置。本站提供引擎与启动入口，不捆绑模组文件。',
      },
      {
        q: '怎样红警在线玩或使用网页版直玩？',
        a: '可打开 RERA21 网页直玩入口，或进入红色井界网页服 game.ra2web.com。Bilibili Toy 与尤里的复仇网页入口也继续保留，电脑和手机浏览器都能使用。',
      },
      {
        q: '安卓和 iOS 手机怎么玩红警？',
        a: '安卓下载 RERA21 ARM64 APK；iPhone 与 iPad 下载未签名 IPA 并自行签名安装。也可以不装客户端，直接用手机浏览器打开网页版直玩。',
      },
      {
        q: 'Windows、macOS、Linux 如何玩红警2与尤里的复仇？',
        a: '下载对应系统的 RERA21 v0.0.5 安装包，解压或安装后导入自备游戏文件。macOS 需区分 Apple Silicon 与 Intel。Linux 需要 X11 或 XWayland、Vulkan 驱动和 ALSA。',
      },
      {
        q: 'RERA21 支持哪些平台？',
        a: '安卓、iOS、Windows、macOS、Linux 全平台支持，并提供网页版直玩。首次启动请导入你拥有的游戏资源。',
      },
      {
        q: '社区群和 QQ 群信息从哪里获取？',
        a: '请关注微信公众号「王二火大」获取社区、加速器、攻略与 QQ 群等资讯。本站不公布具体群号。',
      },
    ],
  },
  about: {
    title: '关于红色井界™',
    paragraphs: [
      '红色井界™是 RA2WEB 团队全面自研的即时战略平台，对标《红色警戒2》与《尤里的复仇》，人们常称其为“网页红警”。电脑、手机和平板打开浏览器即可游玩，也深受全球玩家喜爱。',
      '项目持续完善全平台体验：中文界面、移动端快捷面板（摇杆、快捷键等）、战役、高级 AI、全面移动端适配与赛车等功能都在其中，并持续打击盗版、维护游戏秩序。',
      '网页端目前使用《王二火大》游戏引擎，继续为全球用户提供服务。桌面与移动端则可通过开源引擎 RERA21 获取客户端，覆盖 Windows、macOS、Linux、Android 与 iOS。',
      '真诚欢迎各位有志之士一同参与社区建设，共同促进新社区繁荣！',
    ],
    yuriGuideBefore: '第一次用浏览器玩《尤里的复仇》，可以先看',
    yuriGuideLink: '尤里的复仇网页版指南',
    yuriGuideAfter: '，了解如何加载游戏资源、开始单机遭遇战和加入联机房间。',
    tabNews: '新闻',
    tabSpecs: '配置要求',
    lobbyAlt: '游戏大厅',
    progressTitle: '开发进展',
    progressStatus: '持续更新中……',
    progressBody:
      '当前已经支持联机、单机，游戏地图持续增加中，并支持游玩自定义地图，而且可以免费查看对战录像回放。',
    progressBefore: '你可以在 ',
    progressLink: '新闻中心',
    progressAfter:
      ' 查看游戏更新的最新情报，或者微信关注公众号 王二火大 获取各类周边资讯（包括加速器、攻略、QQ群等）。',
    specsTitle: '建议游戏配置',
    specs: [
      'CPU: Intel Atom Z3700+ @1.33GHz (安卓、苹果等建议使用2018年及之后的新设备)',
      'OS: 64位操作系统 (并且需要支持能打开浏览器)',
      'Memory: 4GB (如果更大则更好)',
      'GPU: Intel HD Graphics (安卓、苹果等建议使用2018年及之后的新设备)',
      '分辨率: 1024x768 最低',
      '浏览器: 最新版本的 Google Chrome, Mozilla Firefox, Microsoft Edge or Safari (尽可能避免使用 Firefox)',
    ],
  },
  rera21: {
    title: 'RERA21',
    status: '火热开发中',
    platforms: '安卓、iOS、Windows、macOS、Linux 全平台支持',
    paragraphs: [
      'RERA21 是 RA2WEB 团队全面自研的开源引擎，面向《尤里的复仇》，也覆盖《红色警戒2》。项目采用 Rust 与现代架构，以 MIT 许可证开放源码。红警2战役和尤里的复仇战役均已支持，联机功能也在逐步完善中。',
      '安卓、iOS、Windows、macOS、Linux 全平台支持，并提供网页版直玩。当前客户端与移动端安装包均为 v0.0.5。首次启动时，请导入你拥有的游戏资源，或选择「获取游戏文件」。',
      '欢迎到仓库一起开发，试用后反馈问题。社区群信息请关注微信公众号「王二火大」获取。',
    ],
    webPlay: '打开网页直玩',
    repo: '开源仓库',
    site: '项目官网',
    issues: '反馈问题',
    community: '社区资讯',
    downloads: '客户端下载',
    guide: '查看安装与资源导入指南',
  },
  features: {
    title: '核心特色',
    items: [
      {
        title: '跨平台',
        description:
          '几乎在所有的设备上游玩，包括经典的个人电脑、笔记本、MAC、Iphone、安卓手机，甚至电冰箱或者小天才电话手表😂',
      },
      {
        title: 'B-S架构',
        description:
          '并非局域网联机意味着你可以和全球玩家在线切磋，使用HTTP访问意味着不再有古早即时战略类游戏打联机需要额外的防火墙配置这一场景！',
      },
      {
        title: '现代操作体验',
        description:
          '在电脑端打开可以体验经典的键盘+鼠标操作，而转到移动端则会自动切换到触摸+按钮+摇杆操作，一套实现，妙不可言。',
      },
      {
        title: '支持外设API和MOD',
        description:
          '无论是想开发属于自己的摇杆和快捷面板来增强操控体验，还是开发类似"共和国之辉"这样风靡华人的经典MOD提升游戏乐趣，都可行且易于上手！',
      },
    ],
  },
  community: {
    title: '社区',
    intro: '从微信公众号 王二火大 获取各类周边资讯（包括加速器、攻略、QQ群等）。',
    qrAlt: '微信公众号二维码',
    followBefore: '扫描关注微信公众号',
    followName: '王二火大',
    followAfter: '获取更多资讯',
  },
  media: {
    title: '频道',
    screenshot: '游戏截图 {n}',
    screenshotFull: '游戏截图大图',
    close: '关闭',
  },
  sponsors: {
    title: '赞助与合作',
    intro: '感谢以下伙伴对红色井界™的支持与合作',
    gold: '金牌赞助商',
    goldAlt: '金牌赞助商',
    personal: '个人赞助',
    namingNote: '捐赠 200 元以上的，可以自由决定挂名内容。',
    loading: '加载中…',
    empty: '暂无个人赞助记录',
  },
  support: {
    title: '支持红色井界™',
    channelNotice:
      '先前这里存在直通原合作方的捐赠渠道，由于合作中止，目前捐赠渠道已经移除。为防止误解，此处暂时不展示任何的捐赠渠道。如果您希望给此站点背后运营者捐款，请自行想办法通过私人渠道转交或者接洽。',
    costsTitle: '当前网站费用',
    costsLead: '目前不存在任何商业化行为，站点运营费用全部由运营方承担。',
    cdnLabel: '腾讯云 CDN',
    cdnDetail: '已获得赞助免费套餐',
    serversLabel: '服务器',
    serversAmount: '500 元',
    serversCaption: '每月 · 6 台合计',
  },
  donors: {
    loading: '加载捐赠记录…',
    // 以下文案对应的名单已在页面上隐藏。这些款项都直接打给了 Chronodivide 创始人，与本站点无关。
    title: '感谢捐赠',
    intro: '以下名单经人工核对后公开，感谢每一位支持红色井界™的朋友。',
    empty: '暂无公开捐赠记录',
    anonymous: '匿名支持者',
    supporter: '热心支持者',
    supported: '已支持',
    other: '其他',
    crypto: '加密货币',
    bmc: 'Buy Me A Coffee',
    receipt: '凭证',
  },
  footer: {
    playNow: '现在开玩',
    privacy: '隐私政策',
    cookies: 'Cookie政策',
    tos: '服务条款',
    contact: 'contact@ra2web.com',
    legal:
      '法律声明：RA2WEB® 是 RA2WEB LTD 的注册商标，红色井界™ 王二火大™ 网页红井™ 及 "红围巾鸟"卡通形象 和 "战争策略游戏" 徽标 是 RA2WEB LTD 的商标，受法律保护。本页面宣传和游戏中出现的《Red Alert2》相关美术素材为玩家自行下载导入，与 RA2WEB LTD 无关。',
    linksTitle: '友情链接',
    more: '更多链接',
    less: '收起',
    links: [
      { name: '盼之游戏交易', description: '领先的游戏交易代售网站' },
      { name: '共和国之辉', description: '共和国之辉官网' },
      { name: '王二火大', description: '王二火大官网' },
      { name: '尤里的复仇官网', description: '红色警戒2：尤里的复仇网页入口、安卓与 iOS 客户端下载' },
      { name: 'Bun中文网', description: 'Bun中文网' },
      { name: '狗狗币官网', description: '狗狗币官网' },
      { name: 'OpenRA', description: 'OpenRA官网' },
      { name: 'GTA5MOD', description: 'GTA5MOD' },
    ],
  },
  subpage: { back: '返回主页' },
  news: {
    title: '新闻中心',
    latest: '最新动态',
    author: '作者：{name}',
    readMore: '阅读全文 →',
    empty: '暂无新闻动态',
    published: '发布于 {date}',
    updated: '最后更新：{date}',
    back: '返回新闻中心',
    share: '分享',
    shareTo: '分享到 {name}',
    print: '打印文章',
    shareArticle: '分享文章:',
    categories: {
      公告: '公告',
      新闻: '新闻',
      百科: '百科',
      活动: '活动',
    },
    defaultCategory: '公告',
  },
  notFound: {
    title: '页面不存在',
    body: '这个页面不存在，或已经挪走了。',
  },
  privacy: {
    title: '隐私政策',
    heading: '红色井界™ 隐私政策',
    updated: '最后更新日期：2024年4月1日',
    sections: [
      {
        heading: '1. 引言',
        blocks: [
          {
            type: 'p',
            text: '感谢您使用红色井界™！本隐私政策旨在帮助您了解我们如何收集、使用、存储和共享您的个人信息。',
          },
        ],
      },
      {
        heading: '2. 我们收集的信息',
        blocks: [
          { type: 'p', text: '我们可能会收集以下类型的信息：' },
          {
            type: 'ul',
            items: [
              '您在注册和使用我们服务时提供的信息，如电子邮件地址、用户名',
              '游戏数据，如游戏统计数据、游戏进度',
              '设备信息，如IP地址、浏览器类型、操作系统',
              '日志数据，如您访问我们服务的时间、所用功能',
            ],
          },
        ],
      },
      {
        heading: '3. 我们如何使用信息',
        blocks: [
          { type: 'p', text: '我们使用收集的信息用于：' },
          {
            type: 'ul',
            items: [
              '提供、维护和改进我们的服务',
              '开发新的服务和功能',
              '理解用户如何使用我们的服务',
              '监控和分析趋势、使用情况和活动',
              '检测、调查和预防欺诈行为和违规活动',
            ],
          },
        ],
      },
      {
        heading: '4. 信息共享',
        blocks: [
          { type: 'p', text: '我们不会出售您的个人信息。我们仅在以下情况下共享您的信息：' },
          {
            type: 'ul',
            items: [
              '当您同意或指示我们这样做时',
              '与我们的服务提供商和合作伙伴共享，以帮助我们提供服务',
              '为遵守法律法规',
              '在我们的组织结构发生变更时，如合并、收购或资产出售',
            ],
          },
        ],
      },
      {
        heading: '5. 您的权利',
        blocks: [
          {
            type: 'p',
            text: '您有权访问、更正或删除您的个人信息。如需行使这些权利，请通过contact@ra2web.com联系我们。',
          },
        ],
      },
      {
        heading: '6. 联系我们',
        blocks: [
          {
            type: 'p',
            text: '如果您对本隐私政策有任何疑问，请通过contact@ra2web.com联系我们。',
          },
        ],
      },
    ],
  },
  cookies: {
    title: 'Cookie政策',
    heading: '红色井界™ Cookie政策',
    updated: '最后更新日期：2024年4月1日',
    sections: [
      {
        heading: '1. 什么是Cookie？',
        blocks: [
          {
            type: 'p',
            text: 'Cookie是存储在您计算机或移动设备上的小型文本文件。它们使网站能够记住您的操作和偏好（如登录、语言、字体大小和其他显示偏好）以便您每次访问该网站时不必再次设置这些偏好。',
          },
        ],
      },
      {
        heading: '2. 我们如何使用Cookie',
        blocks: [
          { type: 'p', text: '我们使用Cookie出于多种目的，包括：' },
          {
            type: 'ul',
            items: [
              '保持您的登录状态',
              '记住您的游戏设置和偏好',
              '记住您手动选择的界面语言',
              '收集关于您如何与我们的网站互动的信息',
              '提高我们网站的功能和性能',
              '分析和测量我们网站流量和使用情况',
            ],
          },
        ],
      },
      {
        heading: '3. 我们使用的Cookie类型',
        blocks: [
          {
            type: 'h4',
            heading: '必要Cookie',
            text: '这些Cookie对于网站的运行至关重要，您不能在我们的系统中关闭它们。它们通常只是为了响应您的操作而设置，如填写表格、设置您的隐私偏好、登录或购物车功能。',
          },
          {
            type: 'h4',
            heading: '性能Cookie',
            text: '这些Cookie使我们能够统计访问量和流量来源，以便我们可以衡量和改进我们网站的性能。它们帮助我们了解哪些页面最受欢迎和最不受欢迎，以及访问者如何在网站上移动。',
          },
          {
            type: 'h4',
            heading: '功能性Cookie',
            text: '这些Cookie使网站能够提供增强的功能和个性化。它们可能由我们或我们已经添加到页面上的第三方提供商设置。如果您不允许这些Cookie，那么这些服务可能无法正常工作。',
          },
          {
            type: 'h4',
            heading: '定向Cookie',
            text: '这些Cookie可能由我们的广告合作伙伴通过我们的网站设置。这些公司可能使用它们来建立您的兴趣档案，并在其他网站上向您展示相关广告。',
          },
        ],
      },
      {
        heading: '4. 如何管理Cookie',
        blocks: [
          { type: 'p', text: '大多数网络浏览器允许您通过浏览器设置控制Cookie。您可以：' },
          {
            type: 'ul',
            items: [
              '查看您的浏览器中存储的Cookie',
              '允许或阻止Cookie',
              '设置浏览器通知您何时收到Cookie',
              '删除Cookie',
            ],
          },
          {
            type: 'p',
            text: '请注意，删除或阻止Cookie可能会影响您在我们网站上的体验，某些功能可能无法正常工作。',
          },
        ],
      },
      {
        heading: '5. 联系我们',
        blocks: [
          {
            type: 'p',
            text: '如果您对我们的Cookie政策有任何疑问，请通过contact@ra2web.com联系我们。',
          },
        ],
      },
    ],
  },
  tos: {
    title: '服务条款',
    heading: '红色井界™ 服务条款',
    updated: '最后更新日期：2024年4月1日',
    sections: [
      {
        heading: '1. 接受条款',
        blocks: [
          {
            type: 'p',
            text: '通过使用红色井界™，您同意受本服务条款的约束。如果您不同意这些条款，请勿使用我们的服务。',
          },
        ],
      },
      {
        heading: '2. 服务描述',
        blocks: [
          {
            type: 'p',
            text: '红色井界™是一款基于浏览器的实时战略游戏，允许用户在各种设备上进行游戏。我们可能会不时更新、修改或暂时中断服务，恕不另行通知。',
          },
        ],
      },
      {
        heading: '3. 用户账户',
        blocks: [
          { type: 'p', text: '您可能需要创建账户才能使用某些功能。您同意：' },
          {
            type: 'ul',
            items: [
              '提供准确、完整和最新的信息',
              '保护您的账户安全，包括密码',
              '对您账户下的所有活动负责',
              '遵守所有适用的法律和规定',
            ],
          },
        ],
      },
      {
        heading: '4. 用户行为',
        blocks: [
          { type: 'p', text: '您同意不会：' },
          {
            type: 'ul',
            items: [
              '以任何可能损害、禁用或过度负担我们服务的方式使用我们的服务',
              '使用任何机器人、爬虫或其他自动化方式访问我们的服务',
              '尝试获取未经授权的访问',
              '干扰或中断服务或与服务相连的服务器',
              '传播恶意软件或其他有害代码',
              '骚扰、威胁或伤害其他用户',
            ],
          },
        ],
      },
      {
        heading: '5. 知识产权',
        blocks: [
          {
            type: 'p',
            text: '红色井界™及其内容（包括但不限于文本、图形、徽标、按钮图标、图像、音频剪辑、数据编辑和软件）是RA2WEB LTD的财产，受国际版权法保护。未经我们明确许可，您不得复制、修改、分发我们的内容。',
          },
        ],
      },
      {
        heading: '6. 免责声明',
        blocks: [
          {
            type: 'p',
            text: '我们的服务按"原样"提供，不附带任何形式的明示或暗示的保证。我们不保证服务将不间断、及时、安全或无错误，也不保证通过使用服务获得的结果将准确或可靠。',
          },
        ],
      },
      {
        heading: '7. 责任限制',
        blocks: [
          {
            type: 'p',
            text: '在法律允许的最大范围内，RA2WEB LTD及其员工、管理人员、董事、代理人、供应商或许可方对因使用或无法使用我们的服务而导致的任何直接、间接、偶然、特殊、后果性或惩罚性损害不承担责任。',
          },
        ],
      },
      {
        heading: '8. 条款修改',
        blocks: [
          {
            type: 'p',
            text: '我们可能会不时修改这些条款。修改后的条款将在我们的网站上发布时生效。您继续使用我们的服务即表示您同意修改后的条款。',
          },
        ],
      },
      {
        heading: '9. 联系我们',
        blocks: [
          {
            type: 'p',
            text: '如果您对这些条款有任何疑问，请通过contact@ra2web.com联系我们。',
          },
        ],
      },
    ],
  },
  patchNotes: {
    title: '更新日志',
    heading: '游戏更新记录',
    version: '版本 {version}',
    latest: '最新版本',
    entries: [
      {
        version: '1.0.5',
        date: '2025-03-25',
        changes: [
          '修复了多人游戏中偶尔出现的同步问题',
          '优化了移动设备上的触控操作',
          '增加了新地图：红色峡谷',
          '改进了AI对单位的微操控制',
        ],
      },
      {
        version: '1.0.4',
        date: '2025-02-15',
        changes: [
          '加入了录像回放功能',
          '优化了游戏加载速度',
          '修复了部分单位技能错误的问题',
          '调整了平衡性：弱化了苏联的磁暴坦克，增强了盟军的幻影坦克',
        ],
      },
      {
        version: '1.0.3',
        date: '2025-01-20',
        changes: [
          '增加了自定义游戏设置选项',
          '优化了网络连接稳定性',
          '修复了一些与UI相关的问题',
          '改进了游戏内聊天系统',
        ],
      },
      {
        version: '1.0.2',
        date: '2024-12-12',
        changes: [
          '增加了单人游戏挑战模式',
          '修复了若干崩溃问题',
          '优化了高分辨率下的显示效果',
          '增加了新的成就系统',
        ],
      },
      {
        version: '1.0.1',
        date: '2024-11-10',
        changes: [
          '修复了多个游戏平衡性问题',
          '改进了移动设备上的操作体验',
          '增加了游戏内教程',
          '优化了游戏性能',
        ],
      },
      {
        version: '1.0.0',
        date: '2024-10-01',
        changes: [
          '游戏正式发布',
          '支持跨平台游玩',
          '多人游戏对战功能',
          '单人游戏AI对战',
          '经典红警2单位和建筑',
        ],
      },
    ],
  },
};
