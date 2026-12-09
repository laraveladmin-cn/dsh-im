# IM-bots · dsh-im

Verbindt WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord, iMessage en Matrix met DeepSeek Harness.

<!--LANG_SWITCH-->
[简体中文](../../README.md) · [繁體中文](zh-Hant.md) · [English](en.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [हिन्दी](hi.md) · [Bahasa Indonesia](id.md) · [Italiano](it.md) · [日本語](ja.md) · [한국어](ko.md) · **Nederlands** · [Polski](pl.md) · [Português](pt.md) · [Русский](ru.md) · [ไทย](th.md) · [Türkçe](tr.md) · [Tiếng Việt](vi.md)


`@laraveladmin/dsh-im` · v5.14.0 · macOS / Windows / Linux · DSH `>= 0.2.2-rc.5` · MIT

## Wat het is

De plugin verbindt IM-bots met DeepSeek Harness. Scan een QR-code, gebruik een App Manifest of plak bestaande botgegevens, en model, tools en werkruimte zijn direct in de chat beschikbaar. Eén instellingenpagina beheert 12 kanalen.

## Ondersteunde kanalen

Feishu, WeChat, DingTalk, WeCom (bot en eigen app), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix en de AI Office Connector.

Elk kanaal kan meerdere bots bevatten; elke bot bewaart zijn eigen werkruimte, model, Agent Preset, toegangsbeleid en sessiekoppeling.

## Installatie

```sh
dsh plugin --profile desktop add -w @laraveladmin/dsh-im
```

Herstart na de installatie Desktop of `dsh web` (vernieuw de pagina in de browser) en open **Instellingen → IM-bots**.

## Aan de slag

1. Kies een kanaal in de balk links en scan de QR-code of vul de gegevens in.
2. Stel in de botkaart de werkruimte, het model en de Agent Preset in.
3. Stuur de bot een privébericht of vermeld hem in een groep om een sessie te starten.

## Opdrachten in de chat

`/new`, `/status`, `/model`, `/sessions`, `/stop`, `/help` en meer worden door de brug beantwoord zonder een modelbeurt te verbruiken.

## Gegevens en veiligheid

- Inloggegevens gaan alleen naar de lokale Host en worden nooit door de status-API teruggegeven.
- Groepsgeschiedenis wordt standaard 14 dagen bewaard (aanpasbaar in «Algemene instellingen»).
- Elke sessie is aan de chat gekoppeld en beïnvloedt andere kanalen niet.

## Links

[Wijzigingslogboek](../../CHANGELOG.md) · [Proactieve levering](../../PROACTIVE_DELIVERY.md) · [Volledige Chinese beschrijving](../../README.md)

## Licentie
