<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · **Nederlands** · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![Instellingenpagina voor IM-bots: links de kanalenbalk, rechts een botkaart met werkruimte, model en preset, en de verbindingsstatus van elk kanaal](images/imbot_en.png)

**DSH-IM** verbindt IM-bots met DeepSeek Harness. Via een QR-code, een App Manifest of bestaande botgegevens zijn model, tools en werkruimte beschikbaar in Feishu, WeChat, DingTalk, WeCom, QQ, Slack, Telegram, Discord, WhatsApp, iMessage en Matrix.

## Functies

- 12 kanalen op één instellingenpagina: Feishu, WeChat, DingTalk, WeCom (bot en eigen app), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix en de AI Office Connector.
- Alles per bot: werkruimte, model en denksterkte, Agent Preset, sessiekoppeling, toegangsbeleid en antwoordopties worden per bot opgeslagen.
- Opdrachten in de chat: `/new`, `/status`, `/model`, `/sessions`, `/stop` en meer worden door de brug beantwoord zonder modelbeurt.
- Groepsgeschiedenis: ontvangen groepsberichten en bijlagen blijven 14 dagen (aanpasbaar) bewaard; vermeld de bot om te zoeken, samen te vatten of bestanden te lezen.
- Bestanden en afbeeldingen beide kanten op: binnenkomende afbeeldingen en bestanden gaan naar het model, resultaten komen terug als native bijlagen waar het kanaal dat ondersteunt.
- 19 UI-talen (volgen de DSH-taal); elke bot kan de hosttaal volgen.

## Installatie

- Zoek `dsh-im` in de pluginmarkt en installeer; of
- `dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- Herstart DSH (⌘Q op macOS) of vernieuw (⌘R) en open **Instellingen → IM-bots**.

## Gebruik

1. Kies een kanaal in de balk en volg de QR-code- of gegevensstroom.
2. Stel in de botkaart de werkruimte, het model en de Agent Preset in.
3. Stuur de bot een privébericht of vermeld hem in een groep om een sessie te starten.

## Beperkingen

- Inloggegevens gaan alleen naar de lokale Host en staan in de beveiligde opslag; de status-API geeft ze nooit terug.
- iMessage vereist macOS en een Messages.app-account; Matrix-versleuteling is experimenteel.
- Vereist DSH `>= 0.2.2-rc.5`.

## Links

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [Wijzigingslogboek](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
