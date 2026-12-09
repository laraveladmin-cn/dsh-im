# IM-Bots · dsh-im

Verbindet WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord, iMessage und Matrix mit DeepSeek Harness.

<!--LANG_SWITCH-->
[简体中文](../../README.md) · [繁體中文](zh-Hant.md) · [English](en.md) · [العربية](ar.md) · **Deutsch** · [Español](es.md) · [Français](fr.md) · [हिन्दी](hi.md) · [Bahasa Indonesia](id.md) · [Italiano](it.md) · [日本語](ja.md) · [한국어](ko.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Português](pt.md) · [Русский](ru.md) · [ไทย](th.md) · [Türkçe](tr.md) · [Tiếng Việt](vi.md)


`@laraveladmin/dsh-im` · v5.14.0 · macOS / Windows / Linux · DSH `>= 0.2.2-rc.5` · MIT

## Was es ist

Das Plugin verbindet IM-Bots mit DeepSeek Harness. QR-Code scannen, App-Manifest nutzen oder vorhandene Bot-Zugangsdaten eintragen — Modell, Werkzeuge und Arbeitsbereich stehen dann direkt im Chat bereit. Eine Einstellungsseite verwaltet 12 Kanäle.

## Unterstützte Kanäle

Feishu, WeChat, DingTalk, WeCom (Bot und eigene App), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix sowie der AI Office Connector.

Jeder Kanal kann mehrere Bots aufnehmen; jeder Bot speichert Arbeitsbereich, Modell, Agent-Preset, Zugriffsrichtlinie und Sitzungsbindung separat.

## Installation

```sh
dsh plugin --profile desktop add -w @laraveladmin/dsh-im
```

Nach der Installation Desktop oder `dsh web` neu starten (im Browser die Seite neu laden) und **Einstellungen → IM-Bots** öffnen.

## Erste Schritte

1. Kanal in der linken Leiste wählen und QR-Code scannen oder Zugangsdaten eintragen.
2. In der Bot-Karte Arbeitsbereich, Modell und Agent-Preset festlegen.
3. Dem Bot schreiben oder ihn in einer Gruppe erwähnen, um eine Sitzung zu starten.

## Befehle im Chat

`/new`, `/status`, `/model`, `/sessions`, `/stop`, `/help` und weitere beantwortet die Brücke selbst, ohne einen Modellzug zu verbrauchen.

## Daten und Sicherheit

- Zugangsdaten gehen nur an den lokalen Host und werden von der Status-API nie zurückgegeben.
- Gruppenverläufe werden standardmäßig 14 Tage aufbewahrt (in den „Allgemeinen Einstellungen“ änderbar).
- Sitzungen sind an den Chat gebunden und beeinflussen andere Kanäle nicht.

## Links

[Änderungsprotokoll](../../CHANGELOG.md) · [Proaktive Zustellung](../../PROACTIVE_DELIVERY.md) · [Vollständige chinesische Beschreibung](../../README.md)

## Lizenz
