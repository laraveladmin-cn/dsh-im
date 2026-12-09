# IM ボット · dsh-im

WeChat・Feishu・WeCom・DingTalk・QQ・Telegram・WhatsApp・Slack・Discord・iMessage・Matrix を DeepSeek Harness につなぐ。

<!--LANG_SWITCH-->
[简体中文](../../README.md) · [繁體中文](zh-Hant.md) · [English](en.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [हिन्दी](hi.md) · [Bahasa Indonesia](id.md) · [Italiano](it.md) · **日本語** · [한국어](ko.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Português](pt.md) · [Русский](ru.md) · [ไทย](th.md) · [Türkçe](tr.md) · [Tiếng Việt](vi.md)


`@laraveladmin/dsh-im` · v5.14.0 · macOS / Windows / Linux · DSH `>= 0.2.2-rc.5` · MIT

## これは何か

IM ボットを DeepSeek Harness に接続します。QR コードを読み取るか、App Manifest や既存のボット認証情報を使うだけで、モデル・ツール・ワークスペースを IM のチャットから操作できます。1 つの設定ページで 12 のチャネルを管理します。

## 対応チャネル

Feishu、WeChat、DingTalk、WeCom（ロボットと自建アプリ）、QQ、Slack、Telegram、Discord、WhatsApp、iMessage、Matrix、そして AI Office Connector。

各チャネルは複数のボットを接続でき、ボットごとにワークスペース、モデル、Agent Preset、アクセス ポリシー、セッション バインディングを独立して保存します。

## インストール

```sh
dsh plugin --profile desktop add -w @laraveladmin/dsh-im
```

インストール後に Desktop を再起動するか `dsh web` を再起動し、Web ではブラウザを更新してから **設定 → IM ボット** を開きます。

## はじめかた

1. 左のレールでチャネルを選び、QR コードを読み取るか認証情報を入力します。
2. ボットのカードでワークスペース、モデル、Agent Preset を設定します。
3. ボットに DM するか、グループで @ するとセッションが始まります。

## チャット内コマンド

`/new`、`/status`、`/model`、`/sessions`、`/stop`、`/help` などはブリッジが直接応答し、モデルのターンを消費しません。

## データと安全性

- 認証情報はローカルの Host にのみ送信され、状態 API から返されることはありません。
- グループのメッセージ記録は既定で 14 日間保存され、「一般設定」で変更できます。
- セッションはチャットごとにバインドされ、切り替えても他のチャネルに影響しません。

## リンク

[変更履歴](../../CHANGELOG.md) · [プロアクティブ配信](../../PROACTIVE_DELIVERY.md) · [中国語の完全な説明](../../README.md)

## ライセンス
