# IM-бот · dsh-im

Подключает WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord, iMessage и Matrix к DeepSeek Harness.

<!--LANG_SWITCH-->
[简体中文](../../README.md) · [繁體中文](zh-Hant.md) · [English](en.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [हिन्दी](hi.md) · [Bahasa Indonesia](id.md) · [Italiano](it.md) · [日本語](ja.md) · [한국어](ko.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Português](pt.md) · **Русский** · [ไทย](th.md) · [Türkçe](tr.md) · [Tiếng Việt](vi.md)


`@laraveladmin/dsh-im` · v5.14.0 · macOS / Windows / Linux · DSH `>= 0.2.2-rc.5` · MIT

## Что это

Плагин подключает IM-ботов к DeepSeek Harness. Отсканируйте QR-код, используйте App Manifest или готовые учётные данные бота — и модель, инструменты и рабочее пространство будут доступны прямо из чата. Одна страница настроек управляет 12 каналами.

## Поддерживаемые каналы

Feishu, WeChat, DingTalk, WeCom (робот и собственное приложение), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix, а также AI Office Connector.

К каждому каналу можно подключить несколько ботов; у каждого бота свои рабочее пространство, модель, Agent Preset, политика доступа и привязка сессии.

## Установка

```sh
dsh plugin --profile desktop add -w @laraveladmin/dsh-im
```

После установки перезапустите Desktop или `dsh web` (в браузере обновите страницу) и откройте **Настройки → IM-боты**.

## Начало работы

1. Выберите канал в левой панели и отсканируйте QR-код либо введите учётные данные.
2. В карточке бота задайте рабочее пространство, модель и Agent Preset.
3. Напишите боту в личные сообщения или упомяните его в группе — сессия начнётся.

## Команды в чате

`/new`, `/status`, `/model`, `/sessions`, `/stop`, `/help` и другие отвечает сам мост, не расходуя ход модели.

## Данные и безопасность

- Учётные данные передаются только локальному Host и не возвращаются API состояния.
- История групповых сообщений хранится 14 дней (можно изменить в «Общих настройках»).
- Сессия привязывается к чату и не влияет на другие каналы.

## Ссылки

[Журнал изменений](../../CHANGELOG.md) · [Проактивная доставка](../../PROACTIVE_DELIVERY.md) · [Полное описание на китайском](../../README.md)

## Лицензия
