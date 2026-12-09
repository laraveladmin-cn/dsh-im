<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · **한국어** · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![IM 봇 설정 페이지: 왼쪽 채널 레일, 오른쪽에 워크스페이스·모델·프리셋이 있는 봇 카드와 각 채널 연결 상태](images/imbot_en.png)

**DSH-IM**은 IM 봇을 DeepSeek Harness에 연결합니다. QR 코드, App Manifest, 기존 봇 자격 증명 중 하나로 연결하면 모델과 도구, 워크스페이스를 Feishu, WeChat, DingTalk, WeCom, QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix에서 그대로 사용할 수 있습니다.

## 기능

- 설정 페이지 하나로 12개 채널 관리: Feishu, WeChat, DingTalk, WeCom(로봇과 자체 앱), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix, AI Office Connector.
- 봇마다 독립적: 워크스페이스, 모델과 추론 강도, Agent Preset, 세션 바인딩, 접근 정책, 응답 내용 스위치를 따로 저장합니다.
- 채팅 명령: `/new`, `/status`, `/model`, `/sessions`, `/stop` 등을 브리지가 직접 응답하며 모델 턴을 쓰지 않습니다.
- 그룹 기록: 받은 그룹 메시지와 첨부 파일을 14일(조정 가능) 동안 보관하고 @ 로 조회·요약·파일 읽기가 가능합니다.
- 파일과 이미지 양방향: 받은 이미지·파일을 모델에 전달하고 결과는 채널 지원에 따라 네이티브 첨부로 돌려줍니다.
- 19개 UI 언어(DSH 언어 따름), 봇별로 호스트 언어를 따를 수 있습니다.

## 설치

- 플러그인 마켓에서 `dsh-im` 검색 후 설치, 또는
- `dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- DSH 재시작(macOS는 ⌘Q) 또는 새로 고침(⌘R) 후 **설정 → IM 봇**을 엽니다.

## 사용

1. 레일에서 채널을 고르고 QR 코드나 자격 증명 절차를 따릅니다.
2. 봇 카드에서 워크스페이스, 모델, Agent Preset을 설정합니다.
3. 봇에게 DM을 보내거나 그룹에서 @ 하면 세션이 시작됩니다.

## 제한

- 자격 증명은 로컬 Host에만 제출되어 보호된 자격 증명 저장소에 기록되며, 상태 API는 반환하지 않습니다.
- iMessage는 macOS와 Messages.app 계정이 필요합니다. Matrix 암호화는 실험적 기능입니다.
- DSH `>= 0.2.2-rc.5` 가 필요합니다.

## 링크

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [변경 로그](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
