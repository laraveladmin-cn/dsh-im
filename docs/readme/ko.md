# IM 봇 · dsh-im

WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord, iMessage, Matrix를 DeepSeek Harness에 연결합니다.

<!--LANG_SWITCH-->
[简体中文](../../README.md) · [繁體中文](zh-Hant.md) · [English](en.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [हिन्दी](hi.md) · [Bahasa Indonesia](id.md) · [Italiano](it.md) · [日本語](ja.md) · **한국어** · [Nederlands](nl.md) · [Polski](pl.md) · [Português](pt.md) · [Русский](ru.md) · [ไทย](th.md) · [Türkçe](tr.md) · [Tiếng Việt](vi.md)


`@laraveladmin/dsh-im` · v5.14.0 · macOS / Windows / Linux · DSH `>= 0.2.2-rc.5` · MIT

## 무엇인가

IM 봇을 DeepSeek Harness에 연결합니다. QR 코드를 스캔하거나 App Manifest, 기존 봇 자격 증명을 사용하면 모델과 도구, 워크스페이스를 IM 채팅에서 그대로 쓸 수 있습니다. 설정 페이지 하나로 12개 채널을 관리합니다.

## 지원 채널

Feishu, WeChat, DingTalk, WeCom(로봇과 자체 앱), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix, 그리고 AI Office Connector.

채널마다 여러 봇을 연결할 수 있고, 봇마다 워크스페이스, 모델, Agent Preset, 접근 정책, 세션 바인딩을 따로 저장합니다.

## 설치

```sh
dsh plugin --profile desktop add -w @laraveladmin/dsh-im
```

설치 후 Desktop을 다시 시작하거나 `dsh web`을 재시작하고, 웹에서는 브라우저를 새로 고친 뒤 **설정 → IM 봇**을 엽니다.

## 시작하기

1. 왼쪽 레일에서 채널을 고르고 QR 코드를 스캔하거나 자격 증명을 입력합니다.
2. 봇 카드에서 워크스페이스, 모델, Agent Preset을 설정합니다.
3. 봇에게 DM을 보내거나 그룹에서 @ 하면 세션이 시작됩니다.

## 채팅 명령

`/new`, `/status`, `/model`, `/sessions`, `/stop`, `/help` 등은 브리지가 직접 응답하며 모델 턴을 소모하지 않습니다.

## 데이터와 보안

- 자격 증명은 로컬 Host에만 제출되고 상태 API로 반환되지 않습니다.
- 그룹 메시지 기록은 기본 14일 보관되며 「일반 설정」에서 조정할 수 있습니다.
- 세션은 채팅별로 바인딩되어 다른 채널에 영향을 주지 않습니다.

## 링크

[변경 로그](../../CHANGELOG.md) · [사전 전달](../../PROACTIVE_DELIVERY.md) · [중국어 전체 설명](../../README.md)

## 라이선스
