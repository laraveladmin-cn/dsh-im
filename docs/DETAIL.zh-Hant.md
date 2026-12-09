<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · **繁體中文** · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![IM 機器人設定頁：左側頻道導覽，右側一張機器人卡片帶有工作區、模型與預設，並顯示各頻道連線狀態](images/imbot.png)

**DSH-IM** 把 IM 機器人接入 DeepSeek Harness：掃碼、App Manifest 或既有機器人憑證，把模型、工具與工作區帶進飛書、微信、釘釘、企微、QQ、Slack、Telegram、Discord、WhatsApp、iMessage 與 Matrix。每個頻道可接多個機器人，每個機器人獨立保存工作區、模型、Agent Preset、存取策略與會話綁定。

## 能力

- **一個設定頁管理 12 個頻道**：飛書、微信、釘釘、企業微信（智慧機器人與自建應用）、QQ、Slack、Telegram、Discord、WhatsApp、iMessage、Matrix，以及 AI Office Connector。
- **每個機器人各自獨立**：工作區、模型與思考強度、Agent Preset、會話綁定、存取策略、回覆內容開關都按機器人保存，改一個不影響其他。
- **聊天內指令**：`/new`、`/status`、`/model`、`/sessions`、`/stop` 等由橋接直接回應，不消耗模型回合。
- **群聊天記錄**：實際收到的群訊息與附件滾動保存 14 天（可調整），@ 機器人即可查詢、摘要或讀取檔案。
- **檔案與圖片雙向**：收到的圖片／檔案交給模型，結果按頻道能力以原生附件回傳。
- **19 種介面語言**（跟隨 DSH 語言），每個機器人可單獨跟隨宿主語言。

## 安裝

- 外掛市場搜尋 `dsh-im` 一鍵安裝；或
- 命令列：`dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- 重新啟動 DSH（macOS 用 ⌘Q）或重新整理（⌘R），開啟 **設定 → IM 機器人**。

## 使用

1. 在左側選擇頻道，依提示掃碼或填寫機器人憑證。
2. 在機器人卡片中設定工作區、模型與 Agent Preset。
3. 私訊機器人，或在群組中 @ 機器人，即可開始會話。

## 限制

- 所有憑證只提交給本機 Host 並寫入受保護的憑證儲存，狀態介面不會回傳憑證。
- iMessage 需要 macOS 與 Messages.app 帳號；Matrix 加密為實驗性能力。
- 需要 DSH `>= 0.2.2-rc.5`。

## 連結

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [更新日誌](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
