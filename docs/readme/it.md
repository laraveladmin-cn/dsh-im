# Bot IM · dsh-im

Collega WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord, iMessage e Matrix a DeepSeek Harness.

<!--LANG_SWITCH-->
[简体中文](../../README.md) · [繁體中文](zh-Hant.md) · [English](en.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [हिन्दी](hi.md) · [Bahasa Indonesia](id.md) · **Italiano** · [日本語](ja.md) · [한국어](ko.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Português](pt.md) · [Русский](ru.md) · [ไทย](th.md) · [Türkçe](tr.md) · [Tiếng Việt](vi.md)


`@laraveladmin/dsh-im` · v5.14.0 · macOS / Windows / Linux · DSH `>= 0.2.2-rc.5` · MIT

## Cos’è

Il plugin collega i bot di messaggistica a DeepSeek Harness. Basta scansionare un QR code, usare un App Manifest o incollare le credenziali esistenti del bot per avere modello, strumenti e workspace direttamente nella chat. Una sola pagina di impostazioni gestisce 12 canali.

## Canali supportati

Feishu, WeChat, DingTalk, WeCom (bot e applicazione interna), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix e l’AI Office Connector.

Ogni canale accetta più bot; ogni bot conserva workspace, modello, Agent Preset, criteri di accesso e collegamento della sessione.

## Installazione

```sh
dsh plugin --profile desktop add -w @laraveladmin/dsh-im
```

Dopo l’installazione riavvia Desktop o `dsh web` (nel browser ricarica la pagina) e apri **Impostazioni → Bot IM**.

## Primi passi

1. Scegli un canale nella barra a sinistra e scansiona il QR code o inserisci le credenziali.
2. Nella scheda del bot imposta workspace, modello e Agent Preset.
3. Scrivi al bot in privato o menzionalo in un gruppo per avviare la sessione.

## Comandi in chat

`/new`, `/status`, `/model`, `/sessions`, `/stop`, `/help` e altri sono gestiti dal bridge senza consumare un turno del modello.

## Dati e sicurezza

- Le credenziali vengono inviate solo all’Host locale e non sono mai restituite dall’API di stato.
- La cronologia dei gruppi è conservata 14 giorni per impostazione predefinita (modificabile in «Impostazioni generali»).
- Ogni sessione è legata alla chat e non influenza gli altri canali.

## Link

[Registro modifiche](../../CHANGELOG.md) · [Consegna proattiva](../../PROACTIVE_DELIVERY.md) · [Descrizione completa in cinese](../../README.md)

## Licenza
