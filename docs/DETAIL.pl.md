<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · **Polski** · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![Strona ustawień botów IM: pasek kanałów po lewej, karta bota z obszarem roboczym, modelem i presetem po prawej oraz stan połączenia każdego kanału](images/imbot_en.png)

**DSH-IM** łączy boty komunikatorów z DeepSeek Harness. Dzięki kodowi QR, App Manifest lub istniejącym danym bota model, narzędzia i obszar roboczy są dostępne w Feishu, WeChat, DingTalk, WeCom, QQ, Slack, Telegram, Discord, WhatsApp, iMessage i Matrix.

## Funkcje

- 12 kanałów na jednej stronie ustawień: Feishu, WeChat, DingTalk, WeCom (bot i własna aplikacja), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix oraz AI Office Connector.
- Wszystko dla każdego bota osobno: obszar roboczy, model i głębokość rozumowania, Agent Preset, powiązanie sesji, zasady dostępu i opcje odpowiedzi.
- Polecenia w czacie: `/new`, `/status`, `/model`, `/sessions`, `/stop` i inne obsługuje most bez zużywania tury modelu.
- Historia grup: odebrane wiadomości i załączniki są przechowywane 14 dni (można zmienić); wspomnij bota, aby wyszukać, podsumować lub odczytać pliki.
- Pliki i obrazy w obie strony: przychodzące obrazy i pliki trafiają do modelu, a wyniki wracają jako natywne załączniki, gdy kanał to obsługuje.
- 19 języków interfejsu (zgodnie z językiem DSH); każdy bot może podążać za językiem hosta.

## Instalacja

- Znajdź `dsh-im` w sklepie wtyczek i zainstaluj; lub
- `dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- Uruchom ponownie DSH (⌘Q na macOS) lub odśwież (⌘R) i otwórz **Ustawienia → Boty IM**.

## Użycie

1. Wybierz kanał na pasku i przejdź proces kodu QR lub danych logowania.
2. W karcie bota ustaw obszar roboczy, model i Agent Preset.
3. Napisz do bota prywatnie lub wspomnij go w grupie, aby rozpocząć sesję.

## Ograniczenia

- Dane logowania trafiają tylko do lokalnego Hosta i są przechowywane w chronionym magazynie; API stanu ich nie zwraca.
- iMessage wymaga macOS i konta Messages.app; szyfrowanie Matrix jest eksperymentalne.
- Wymaga DSH `>= 0.2.2-rc.5`.

## Linki

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [Dziennik zmian](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
