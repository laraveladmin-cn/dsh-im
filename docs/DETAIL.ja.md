<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · **日本語** · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![IM ボット設定ページ：左にチャネル一覧、右にワークスペース・モデル・プリセットを備えたボットカードと各チャネルの接続状態](images/imbot_en.png)

**DSH-IM** は IM ボットを DeepSeek Harness に接続します。QR コード、App Manifest、既存のボット認証情報のいずれかで接続し、モデル・ツール・ワークスペースを Feishu、WeChat、DingTalk、WeCom、QQ、Slack、Telegram、Discord、WhatsApp、iMessage、Matrix から利用できます。

## できること

- 1 つの設定ページで 12 チャネルを管理：Feishu、WeChat、DingTalk、WeCom（ロボットと自建アプリ）、QQ、Slack、Telegram、Discord、WhatsApp、iMessage、Matrix、AI Office Connector。
- ボットごとに独立：ワークスペース、モデルと思考の強さ、Agent Preset、セッション バインディング、アクセス ポリシー、返信内容のスイッチを個別に保存します。
- チャット内コマンド：`/new`、`/status`、`/model`、`/sessions`、`/stop` などはブリッジが応答し、モデルのターンを消費しません。
- グループ履歴：受信したグループ メッセージと添付ファイルを 14 日間（変更可）保存し、@ で照会・要約・ファイル読み取りができます。
- ファイルと画像の双方向：受信した画像・ファイルをモデルに渡し、結果はチャネルの対応に応じてネイティブ添付として返します。
- 19 の UI 言語（DSH の言語に追従）。ボットごとにホスト言語に追従できます。

## インストール

- プラグイン マーケットで `dsh-im` を検索してインストール。または
- `dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- DSH を再起動（macOS は ⌘Q）または更新（⌘R）し、**設定 → IM ボット** を開きます。

## 使い方

1. レールでチャネルを選び、QR コードまたは認証情報の手順に従います。
2. ボットのカードでワークスペース、モデル、Agent Preset を設定します。
3. ボットに DM するかグループで @ するとセッションが始まります。

## 制限

- 認証情報はローカルの Host にのみ送信され、保護された資格情報ストアに保存されます。状態 API は返しません。
- iMessage は macOS と Messages.app のアカウントが必要です。Matrix の暗号化は実験的機能です。
- DSH `>= 0.2.2-rc.5` が必要です。

## リンク

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [変更履歴](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
