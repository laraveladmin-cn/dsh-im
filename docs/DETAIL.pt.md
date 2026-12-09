<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · **Português** · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![Página de configurações dos bots de IM: barra de canais à esquerda, cartão do bot com espaço de trabalho, modelo e preset à direita, e o estado de conexão de cada canal](images/imbot_en.png)

**DSH-IM** liga bots de mensagem ao DeepSeek Harness. Com um QR code, um App Manifest ou as credenciais existentes do bot, o modelo, as ferramentas e o espaço de trabalho ficam disponíveis no Feishu, WeChat, DingTalk, WeCom, QQ, Slack, Telegram, Discord, WhatsApp, iMessage e Matrix.

## Funcionalidades

- 12 canais numa única página de configurações: Feishu, WeChat, DingTalk, WeCom (bot e aplicativo próprio), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix e o AI Office Connector.
- Tudo por bot: espaço de trabalho, modelo e esforço de raciocínio, Agent Preset, vínculo de sessão, política de acesso e opções de resposta são salvos por bot.
- Comandos no chat: `/new`, `/status`, `/model`, `/sessions`, `/stop` e outros são respondidos pela ponte sem gastar turnos do modelo.
- Histórico de grupos: mensagens e anexos recebidos ficam 14 dias (ajustável); marque o bot para consultar, resumir ou ler arquivos.
- Arquivos e imagens nos dois sentidos: imagens e arquivos recebidos chegam ao modelo e os resultados voltam como anexos nativos quando o canal permite.
- 19 idiomas de interface (seguem o idioma do DSH); cada bot pode seguir o idioma do host.

## Instalação

- Procure `dsh-im` na loja de plugins e instale; ou
- `dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- Reinicie o DSH (⌘Q no macOS) ou recarregue (⌘R) e abra **Configurações → Bots de IM**.

## Uso

1. Escolha um canal na barra e siga o fluxo de QR code ou credenciais.
2. No cartão do bot defina espaço de trabalho, modelo e Agent Preset.
3. Fale com o bot no privado ou marque-o num grupo para iniciar a sessão.

## Limites

- As credenciais vão apenas para o Host local e ficam no armazenamento protegido; a API de estado nunca as devolve.
- iMessage exige macOS e uma conta do Messages.app; a criptografia Matrix é experimental.
- Exige DSH `>= 0.2.2-rc.5`.

## Links

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [Registro de alterações](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
