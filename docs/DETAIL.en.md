<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · **English** · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![The IM bot settings page: a channel rail on the left, one bot card with workspace, model and preset on the right, and each channel's connection state](images/imbot_en.png)

**DSH-IM** connects IM bots to DeepSeek Harness: scan a QR code, use an App Manifest or paste existing bot credentials, and the model, tools and workspace come along to Feishu, Weixin, DingTalk, WeCom, QQ, Slack, Telegram, Discord, WhatsApp, iMessage and Matrix. Every channel supports multiple bots, and each bot keeps its own workspace, model, agent preset, access policy and session binding.

## What it does

- **12 channels behind one settings page**: Feishu, Weixin, DingTalk, WeCom (robot and self-built app), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix and the AI Office Connector.
- **Per-bot everything**: workspace, model and reasoning effort, agent preset, session binding, access policy and reply-content switches are stored per bot; changing one leaves the others alone.
- **Chat-side commands**: `/new`, `/status`, `/model`, `/sessions`, `/stop` and more are answered by the bridge itself without spending a model turn.
- **Group history**: received group messages and attachments roll for 14 days (adjustable); @-mention the bot to query, summarise or read the files.
- **Files and images both ways**: inbound images and files reach the model; results come back as native attachments where the channel supports it.
- **19 UI languages** following the DSH locale; each bot can follow the host language.

## Install

- Plugin market: search `dsh-im` and install it; or
- CLI: `dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- Restart DSH (⌘Q on macOS) or refresh (⌘R), then open **Settings → IM bots**.

## Use

1. Pick a channel in the rail and follow the QR-code or credential flow.
2. Set the bot's workspace, model and agent preset in its card.
3. Message the bot privately, or @ it in a group, to start a session.

## Limits

- Credentials are submitted only to the local Host and stored in its protected credential store; the status API never returns them.
- iMessage needs macOS and the Messages.app account; Matrix encryption is experimental.
- Requires DSH `>= 0.2.2-rc.5`.

## Links

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [Changelog](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
