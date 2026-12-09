# Bots de IM · dsh-im

Liga WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord, iMessage e Matrix ao DeepSeek Harness.

<!--LANG_SWITCH-->
[简体中文](../../README.md) · [繁體中文](zh-Hant.md) · [English](en.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [हिन्दी](hi.md) · [Bahasa Indonesia](id.md) · [Italiano](it.md) · [日本語](ja.md) · [한국어](ko.md) · [Nederlands](nl.md) · [Polski](pl.md) · **Português** · [Русский](ru.md) · [ไทย](th.md) · [Türkçe](tr.md) · [Tiếng Việt](vi.md)


`@laraveladmin/dsh-im` · v5.14.0 · macOS / Windows / Linux · DSH `>= 0.2.2-rc.5` · MIT

## O que é

O plugin liga bots de mensagem ao DeepSeek Harness. Basta ler um QR code, usar um App Manifest ou colar as credenciais já existentes do bot para ter modelo, ferramentas e espaço de trabalho direto no chat. Uma única página de ajustes administra 12 canais.

## Canais compatíveis

Feishu, WeChat, DingTalk, WeCom (bot e aplicativo próprio), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix e o AI Office Connector.

Cada canal aceita vários bots; cada bot guarda seu espaço de trabalho, modelo, Agent Preset, política de acesso e vínculo de sessão.

## Instalação

```sh
dsh plugin --profile desktop add -w @laraveladmin/dsh-im
```

Depois de instalar, reinicie o Desktop ou o `dsh web` (no navegador recarregue a página) e abra **Configurações → Bots de IM**.

## Primeiros passos

1. Escolha um canal na barra à esquerda e leia o QR code ou informe as credenciais.
2. No cartão do bot, defina espaço de trabalho, modelo e Agent Preset.
3. Fale com o bot no privado ou marque-o num grupo para iniciar a sessão.

## Comandos no chat

`/new`, `/status`, `/model`, `/sessions`, `/stop`, `/help` e outros são respondidos pela ponte, sem gastar um turno do modelo.

## Dados e segurança

- As credenciais vão apenas para o Host local e nunca são devolvidas pela API de estado.
- O histórico de grupos é mantido por 14 dias (ajustável em «Configurações gerais»).
- Cada sessão fica ligada à conversa e não afeta outros canais.

## Links

[Registro de alterações](../../CHANGELOG.md) · [Entrega proativa](../../PROACTIVE_DELIVERY.md) · [Descrição completa em chinês](../../README.md)

## Licença
