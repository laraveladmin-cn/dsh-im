<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · **Deutsch** · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![Einstellungsseite der IM-Bots: links die Kanalleiste, rechts eine Bot-Karte mit Arbeitsbereich, Modell und Preset sowie der Verbindungsstatus jedes Kanals](images/imbot_en.png)

**DSH-IM** verbindet IM-Bots mit DeepSeek Harness. Verbunden wird per QR-Code, App-Manifest oder vorhandenen Zugangsdaten; Modell, Werkzeuge und Arbeitsbereich stehen dann in Feishu, WeChat, DingTalk, WeCom, QQ, Slack, Telegram, Discord, WhatsApp, iMessage und Matrix bereit.

## Funktionen

- 12 Kanäle auf einer Einstellungsseite: Feishu, WeChat, DingTalk, WeCom (Bot und eigene App), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix und der AI Office Connector.
- Alles pro Bot: Arbeitsbereich, Modell und Denkaufwand, Agent-Preset, Sitzungsbindung, Zugriffsrichtlinie und Antwortschalter werden je Bot gespeichert.
- Befehle im Chat: `/new`, `/status`, `/model`, `/sessions`, `/stop` und weitere beantwortet die Brücke selbst, ohne Modellzug.
- Gruppenverlauf: Empfangene Gruppennachrichten und Anhänge werden 14 Tage (einstellbar) aufbewahrt und lassen sich per Erwähnung abfragen, zusammenfassen oder als Datei lesen.
- Dateien und Bilder in beide Richtungen: Eingehende Bilder und Dateien erreichen das Modell, Ergebnisse kommen als native Anhänge zurück, soweit der Kanal das unterstützt.
- 19 UI-Sprachen (folgen der DSH-Sprache); jeder Bot kann der Host-Sprache folgen.

## Installation

- Im Plugin-Markt nach `dsh-im` suchen und installieren; oder
- `dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- DSH neu starten (⌘Q unter macOS) oder aktualisieren (⌘R) und **Einstellungen → IM-Bots** öffnen.

## Verwendung

1. Kanal in der Leiste wählen und dem QR-Code- oder Zugangsdaten-Ablauf folgen.
2. In der Bot-Karte Arbeitsbereich, Modell und Agent-Preset festlegen.
3. Dem Bot schreiben oder ihn in einer Gruppe erwähnen, um eine Sitzung zu starten.

## Grenzen

- Zugangsdaten gehen nur an den lokalen Host und liegen in seinem geschützten Speicher; die Status-API gibt sie nie zurück.
- iMessage benötigt macOS und ein Messages.app-Konto; die Matrix-Verschlüsselung ist experimentell.
- Erfordert DSH `>= 0.2.2-rc.5`.

## Links

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [Änderungsprotokoll](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
