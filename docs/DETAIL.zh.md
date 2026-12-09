<!--LANG_SWITCH-->
**简体中文** · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![IM 机器人设置页：左侧渠道导航，右侧一张机器人卡片带有工作区、模型与预设，并显示各渠道连接状态](images/imbot.png)

**DSH-IM** 把 IM 机器人接入 DeepSeek Harness：扫码、App Manifest 或已有机器人凭据，把模型、工具和工作区带进飞书、微信、钉钉、企微、QQ、Slack、Telegram、Discord、WhatsApp、iMessage 与 Matrix。每个渠道可接多个机器人，每个机器人独立保存工作区、模型、Agent Preset、访问策略与会话绑定。

## 能力

- **一个设置页管 12 个渠道**：飞书、微信、钉钉、企业微信（智能机器人与自建应用）、QQ、Slack、Telegram、Discord、WhatsApp、iMessage、Matrix，以及 AI Office Connector。
- **每个机器人各自独立**：工作区、模型与思考强度、Agent Preset、会话绑定、访问策略、回复内容开关都按机器人保存，改一个不影响其他。
- **聊天内命令**：`/new`、`/status`、`/model`、`/sessions`、`/stop` 等由桥接直接应答，不消耗模型回合。
- **群聊天记录**：实际收到的群消息与附件滚动保存 14 天（可调），@ 机器人即可查询、总结或读取文件。
- **文件与图片双向**：收到的图片/文件交给模型，结果按渠道能力以原生附件回传。
- **19 种界面语言**（跟随 DSH 语言），每个机器人可单独跟随宿主语言。

## 安装

- 插件市场搜索 `dsh-im` 一键安装；或
- 命令行：`dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- 重启 DSH（macOS 用 ⌘Q）或刷新（⌘R），打开 **设置 → IM 机器人**。

## 使用

1. 在左侧选择渠道，按提示扫码或填写机器人凭据。
2. 在机器人卡片中设置工作区、模型与 Agent Preset。
3. 私聊机器人，或在群里 @ 机器人，即可开始会话。

## 限制

- 所有凭据只提交给本机 Host 并写入受保护的凭据存储，状态接口不会回传凭据。
- iMessage 需要 macOS 与 Messages.app 账号；Matrix 加密为实验性能力。
- 需要 DSH `>= 0.2.2-rc.5`。

## 链接

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [更新日志](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
