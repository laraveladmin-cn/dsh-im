<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · **Español** · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![Página de ajustes de bots de IM: barra de canales a la izquierda, tarjeta del bot con espacio de trabajo, modelo y preset a la derecha, y el estado de conexión de cada canal](images/imbot_en.png)

**DSH-IM** conecta bots de mensajería con DeepSeek Harness. Con un código QR, un App Manifest o las credenciales existentes del bot, el modelo, las herramientas y el espacio de trabajo quedan disponibles en Feishu, WeChat, DingTalk, WeCom, QQ, Slack, Telegram, Discord, WhatsApp, iMessage y Matrix.

## Qué hace

- 12 canales en una sola página de ajustes: Feishu, WeChat, DingTalk, WeCom (bot y aplicación propia), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix y el AI Office Connector.
- Todo por bot: espacio de trabajo, modelo y esfuerzo de razonamiento, Agent Preset, vínculo de sesión, política de acceso y opciones de respuesta se guardan por bot.
- Comandos en el chat: `/new`, `/status`, `/model`, `/sessions`, `/stop` y otros los responde el puente sin gastar turnos del modelo.
- Historial de grupos: los mensajes y adjuntos recibidos se guardan 14 días (ajustable); menciona al bot para consultar, resumir o leer archivos.
- Archivos e imágenes en ambos sentidos: las imágenes y archivos entrantes llegan al modelo y los resultados vuelven como adjuntos nativos cuando el canal lo permite.
- 19 idiomas de interfaz (siguen el idioma de DSH); cada bot puede seguir el idioma del host.

## Instalación

- Busca `dsh-im` en el mercado de complementos e instálalo; o
- `dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- Reinicia DSH (⌘Q en macOS) o recarga (⌘R) y abre **Ajustes → Bots de IM**.

## Uso

1. Elige un canal en la barra y sigue el flujo de código QR o credenciales.
2. En la tarjeta del bot define espacio de trabajo, modelo y Agent Preset.
3. Escríbele al bot en privado o menciónalo en un grupo para iniciar la sesión.

## Límites

- Las credenciales solo se envían al Host local y se guardan en su almacén protegido; la API de estado nunca las devuelve.
- iMessage requiere macOS y una cuenta de Messages.app; el cifrado de Matrix es experimental.
- Requiere DSH `>= 0.2.2-rc.5`.

## Enlaces

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [Registro de cambios](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
