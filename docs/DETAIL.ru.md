<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · **Русский** · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![Страница настроек IM-ботов: слева список каналов, справа карточка бота с рабочим пространством, моделью и пресетом и состояние подключения каналов](images/imbot_en.png)

**DSH-IM** подключает IM-ботов к DeepSeek Harness. Подключитесь по QR-коду, через App Manifest или по готовым учётным данным — и модель, инструменты и рабочее пространство будут доступны из Feishu, WeChat, DingTalk, WeCom, QQ, Slack, Telegram, Discord, WhatsApp, iMessage и Matrix.

## Возможности

- 12 каналов на одной странице настроек: Feishu, WeChat, DingTalk, WeCom (робот и собственное приложение), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix и AI Office Connector.
- Всё своё у каждого бота: рабочее пространство, модель и глубина рассуждений, Agent Preset, привязка сессии, политика доступа и переключатели содержимого ответа.
- Команды в чате: `/new`, `/status`, `/model`, `/sessions`, `/stop` и другие отвечает мост, не расходуя ход модели.
- История группы: полученные сообщения и вложения хранятся 14 дней (настраивается); упомяните бота, чтобы найти, суммировать или прочитать файлы.
- Файлы и изображения в обе стороны: входящие изображения и файлы передаются модели, результаты возвращаются вложениями, если канал это поддерживает.
- 19 языков интерфейса (следуют языку DSH); каждый бот может следовать языку хоста.

## Установка

- Найдите `dsh-im` в магазине плагинов и установите; или
- `dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- Перезапустите DSH (⌘Q на macOS) или обновите (⌘R) и откройте **Настройки → IM-боты**.

## Использование

1. Выберите канал в левой панели и пройдите шаги с QR-кодом или учётными данными.
2. В карточке бота задайте рабочее пространство, модель и Agent Preset.
3. Напишите боту в личные сообщения или упомяните его в группе — сессия начнётся.

## Ограничения

- Учётные данные передаются только локальному Host и хранятся в защищённом хранилище; API состояния их не возвращает.
- iMessage требует macOS и учётную запись Messages.app; шифрование Matrix экспериментально.
- Требуется DSH `>= 0.2.2-rc.5`.

## Ссылки

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [Журнал изменений](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
