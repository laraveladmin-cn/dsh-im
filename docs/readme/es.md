# Bots de IM · dsh-im

Conecta WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord, iMessage y Matrix con DeepSeek Harness.

<!--LANG_SWITCH-->
[简体中文](../../README.md) · [繁體中文](zh-Hant.md) · [English](en.md) · [العربية](ar.md) · [Deutsch](de.md) · **Español** · [Français](fr.md) · [हिन्दी](hi.md) · [Bahasa Indonesia](id.md) · [Italiano](it.md) · [日本語](ja.md) · [한국어](ko.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Português](pt.md) · [Русский](ru.md) · [ไทย](th.md) · [Türkçe](tr.md) · [Tiếng Việt](vi.md)


`@laraveladmin/dsh-im` · v5.14.0 · macOS / Windows / Linux · DSH `>= 0.2.2-rc.5` · MIT

## Qué es

El complemento conecta bots de mensajería con DeepSeek Harness. Basta con escanear un código QR, usar un App Manifest o pegar las credenciales existentes del bot para tener el modelo, las herramientas y el espacio de trabajo dentro del chat. Una sola página de ajustes gestiona 12 canales.

## Canales compatibles

Feishu, WeChat, DingTalk, WeCom (bot y aplicación propia), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix y el AI Office Connector.

Cada canal admite varios bots; cada bot guarda su propio espacio de trabajo, modelo, Agent Preset, política de acceso y vínculo de sesión.

## Instalación

```sh
dsh plugin --profile desktop add -w @laraveladmin/dsh-im
```

Tras instalar, reinicia Desktop o `dsh web` (en el navegador recarga la página) y abre **Ajustes → Bots de IM**.

## Primeros pasos

1. Elige un canal en la barra izquierda y escanea el código QR o introduce las credenciales.
2. En la tarjeta del bot define el espacio de trabajo, el modelo y el Agent Preset.
3. Escríbele al bot en privado o menciónalo en un grupo para iniciar la sesión.

## Comandos en el chat

`/new`, `/status`, `/model`, `/sessions`, `/stop`, `/help` y otros los responde el puente, sin consumir un turno del modelo.

## Datos y seguridad

- Las credenciales solo se envían al Host local y la API de estado nunca las devuelve.
- El historial de grupos se guarda 14 días por defecto (ajustable en «Ajustes generales»).
- Cada sesión queda vinculada al chat y no afecta a otros canales.

## Enlaces

[Registro de cambios](../../CHANGELOG.md) · [Entrega proactiva](../../PROACTIVE_DELIVERY.md) · [Descripción completa en chino](../../README.md)

## Licencia
