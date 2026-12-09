<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · **Français** · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![Page de réglages des bots IM : la barre des canaux à gauche, une carte de bot avec espace de travail, modèle et preset à droite, et l’état de connexion de chaque canal](images/imbot_en.png)

**DSH-IM** relie des bots de messagerie à DeepSeek Harness. Un QR code, un App Manifest ou des identifiants existants suffisent : le modèle, les outils et l’espace de travail sont alors accessibles depuis Feishu, WeChat, DingTalk, WeCom, QQ, Slack, Telegram, Discord, WhatsApp, iMessage et Matrix.

## Fonctionnalités

- 12 canaux sur une seule page de réglages : Feishu, WeChat, DingTalk, WeCom (robot et application interne), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix et l’AI Office Connector.
- Tout est par bot : espace de travail, modèle et effort de raisonnement, Agent Preset, liaison de session, politique d’accès et options de réponse sont enregistrés séparément.
- Commandes dans le chat : `/new`, `/status`, `/model`, `/sessions`, `/stop` et d’autres sont traitées par le pont sans consommer de tour du modèle.
- Historique des groupes : les messages et pièces jointes reçus sont conservés 14 jours (réglable) ; mentionnez le bot pour consulter, résumer ou lire les fichiers.
- Fichiers et images dans les deux sens : les images et fichiers entrants parviennent au modèle, les résultats reviennent en pièces jointes natives selon le canal.
- 19 langues d’interface (suivent la langue de DSH) ; chaque bot peut suivre la langue de l’hôte.

## Installation

- Recherchez `dsh-im` dans la place de marché des plugins et installez-le ; ou
- `dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- Redémarrez DSH (⌘Q sous macOS) ou actualisez (⌘R), puis ouvrez **Réglages → Bots IM**.

## Utilisation

1. Choisissez un canal dans la barre et suivez le parcours QR code ou identifiants.
2. Dans la carte du bot, définissez l’espace de travail, le modèle et l’Agent Preset.
3. Écrivez au bot en privé ou mentionnez-le dans un groupe pour démarrer une session.

## Limites

- Les identifiants ne sont transmis qu’au Host local et stockés dans son coffre protégé ; l’API d’état ne les renvoie jamais.
- iMessage nécessite macOS et un compte Messages.app ; le chiffrement Matrix est expérimental.
- Nécessite DSH `>= 0.2.2-rc.5`.

## Liens

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [Journal des modifications](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
