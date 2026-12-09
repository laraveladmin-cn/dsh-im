<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · **Italiano** · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![Pagina impostazioni dei bot IM: barra dei canali a sinistra, scheda del bot con workspace, modello e preset a destra, e lo stato di connessione di ogni canale](images/imbot_en.png)

**DSH-IM** collega i bot di messaggistica a DeepSeek Harness. Con un QR code, un App Manifest o le credenziali esistenti del bot, modello, strumenti e workspace sono disponibili da Feishu, WeChat, DingTalk, WeCom, QQ, Slack, Telegram, Discord, WhatsApp, iMessage e Matrix.

## Funzionalità

- 12 canali in un’unica pagina di impostazioni: Feishu, WeChat, DingTalk, WeCom (bot e applicazione interna), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix e l’AI Office Connector.
- Tutto per singolo bot: workspace, modello e intensità di ragionamento, Agent Preset, collegamento della sessione, criteri di accesso e opzioni di risposta sono salvati per bot.
- Comandi in chat: `/new`, `/status`, `/model`, `/sessions`, `/stop` e altri sono gestiti dal bridge senza consumare turni del modello.
- Cronologia gruppi: messaggi e allegati ricevuti restano 14 giorni (modificabile); menziona il bot per consultare, riassumere o leggere i file.
- File e immagini nei due sensi: immagini e file in ingresso arrivano al modello, i risultati tornano come allegati nativi quando il canale lo supporta.
- 19 lingue dell’interfaccia (seguono la lingua di DSH); ogni bot può seguire la lingua dell’host.

## Installazione

- Cerca `dsh-im` nel market dei plugin e installalo; oppure
- `dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- Riavvia DSH (⌘Q su macOS) o aggiorna (⌘R) e apri **Impostazioni → Bot IM**.

## Uso

1. Scegli un canale nella barra e segui il flusso QR code o credenziali.
2. Nella scheda del bot imposta workspace, modello e Agent Preset.
3. Scrivi al bot in privato o menzionalo in un gruppo per avviare la sessione.

## Limiti

- Le credenziali vengono inviate solo all’Host locale e conservate nel suo archivio protetto; l’API di stato non le restituisce mai.
- iMessage richiede macOS e un account Messages.app; la cifratura Matrix è sperimentale.
- Richiede DSH `>= 0.2.2-rc.5`.

## Link

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [Registro modifiche](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
