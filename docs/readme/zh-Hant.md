# IM 機器人 · dsh-im

把微信、飛書、企微、釘釘、QQ、Telegram、WhatsApp、Slack、Discord、iMessage、Matrix 接入 DeepSeek Harness。

<!--LANG_SWITCH-->
[简体中文](../../README.md) · **繁體中文** · [English](en.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [हिन्दी](hi.md) · [Bahasa Indonesia](id.md) · [Italiano](it.md) · [日本語](ja.md) · [한국어](ko.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Português](pt.md) · [Русский](ru.md) · [ไทย](th.md) · [Türkçe](tr.md) · [Tiếng Việt](vi.md)


`@laraveladmin/dsh-im` · v5.14.0 · macOS / Windows / Linux · DSH `>= 0.2.2-rc.5` · MIT

## 這是什麼

這個外掛把 IM 機器人接入 DeepSeek Harness。掃碼、使用 App Manifest 或既有的機器人憑證，就能在聊天裡直接用上模型、工具與工作區；一個設定頁管理 12 個渠道。

## 支援的渠道

飛書、微信、釘釘、企業微信（智慧機器人與自建應用）、QQ、Slack、Telegram、Discord、WhatsApp、iMessage、Matrix，以及 AI Office Connector。

每個渠道都能接入多個機器人；每個機器人各自保存工作區、模型、Agent Preset、存取策略與會話綁定。

## 安裝

```sh
dsh plugin --profile desktop add -w @laraveladmin/dsh-im
```

安裝後重啟 Desktop 或 `dsh web`（Web 請重新整理瀏覽器），再打開 **設定 → IM 機器人**。

## 開始使用

1. 在左側選擇渠道，依提示掃碼或填寫機器人憑證。
2. 在機器人卡片中設定工作區、模型與 Agent Preset。
3. 私訊機器人，或在群組中 @ 機器人，即可開始會話。

## 聊天內指令

`/new`、`/status`、`/model`、`/sessions`、`/stop`、`/help` 等由橋接直接回應，不消耗模型回合。

## 資料與安全

- 憑證只提交給本機 Host，狀態介面不會回傳憑證。
- 群訊息記錄預設保存 14 天，可在「一般設定」調整。
- 會話按聊天綁定，切換不影響其他渠道。

## 相關連結

[更新日誌](../../CHANGELOG.md) · [主動投遞](../../PROACTIVE_DELIVERY.md) · [完整中文說明](../../README.md)

## 授權
