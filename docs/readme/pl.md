# Boty IM · dsh-im

Łączy WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord, iMessage i Matrix z DeepSeek Harness.

<!--LANG_SWITCH-->
[简体中文](../../README.md) · [繁體中文](zh-Hant.md) · [English](en.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [हिन्दी](hi.md) · [Bahasa Indonesia](id.md) · [Italiano](it.md) · [日本語](ja.md) · [한국어](ko.md) · [Nederlands](nl.md) · **Polski** · [Português](pt.md) · [Русский](ru.md) · [ไทย](th.md) · [Türkçe](tr.md) · [Tiếng Việt](vi.md)


`@laraveladmin/dsh-im` · v5.14.0 · macOS / Windows / Linux · DSH `>= 0.2.2-rc.5` · MIT

## Co to jest

Wtyczka łączy boty komunikatorów z DeepSeek Harness. Wystarczy zeskanować kod QR, użyć App Manifest albo wkleić istniejące dane bota, aby model, narzędzia i obszar roboczy były dostępne prosto w czacie. Jedna strona ustawień obsługuje 12 kanałów.

## Obsługiwane kanały

Feishu, WeChat, DingTalk, WeCom (bot i własna aplikacja), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix oraz AI Office Connector.

Każdy kanał może mieć wiele botów; każdy bot przechowuje własny obszar roboczy, model, Agent Preset, zasady dostępu i powiązanie sesji.

## Instalacja

```sh
dsh plugin --profile desktop add -w @laraveladmin/dsh-im
```

Po instalacji uruchom ponownie Desktop lub `dsh web` (w przeglądarce odśwież stronę) i otwórz **Ustawienia → Boty IM**.

## Pierwsze kroki

1. Wybierz kanał na pasku po lewej i zeskanuj kod QR lub wpisz dane logowania.
2. W karcie bota ustaw obszar roboczy, model i Agent Preset.
3. Napisz do bota prywatnie lub wspomnij go w grupie, aby rozpocząć sesję.

## Polecenia w czacie

`/new`, `/status`, `/model`, `/sessions`, `/stop`, `/help` i inne obsługuje sam most, bez zużywania tury modelu.

## Dane i bezpieczeństwo

- Dane logowania trafiają wyłącznie do lokalnego Hosta i nigdy nie są zwracane przez API stanu.
- Historia grup jest przechowywana 14 dni (można zmienić w „Ustawieniach ogólnych”).
- Sesja jest powiązana z czatem i nie wpływa na inne kanały.

## Linki

[Dziennik zmian](../../CHANGELOG.md) · [Dostarczanie proaktywne](../../PROACTIVE_DELIVERY.md) · [Pełny opis po chińsku](../../README.md)

## Licencja
