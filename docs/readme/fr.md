# Bots IM · dsh-im

Relie WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord, iMessage et Matrix à DeepSeek Harness.

<!--LANG_SWITCH-->
[简体中文](../../README.md) · [繁體中文](zh-Hant.md) · [English](en.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · **Français** · [हिन्दी](hi.md) · [Bahasa Indonesia](id.md) · [Italiano](it.md) · [日本語](ja.md) · [한국어](ko.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Português](pt.md) · [Русский](ru.md) · [ไทย](th.md) · [Türkçe](tr.md) · [Tiếng Việt](vi.md)


`@laraveladmin/dsh-im` · v5.14.0 · macOS / Windows / Linux · DSH `>= 0.2.2-rc.5` · MIT

## Présentation

Le plugin relie des bots de messagerie à DeepSeek Harness. Un QR code à scanner, un App Manifest ou des identifiants de bot existants suffisent pour retrouver le modèle, les outils et l’espace de travail directement dans le chat. Une seule page de réglages gère 12 canaux.

## Canaux pris en charge

Feishu, WeChat, DingTalk, WeCom (robot et application interne), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix, ainsi que l’AI Office Connector.

Chaque canal accepte plusieurs bots ; chaque bot conserve son espace de travail, son modèle, son Agent Preset, sa politique d’accès et sa liaison de session.

## Installation

```sh
dsh plugin --profile desktop add -w @laraveladmin/dsh-im
```

Après l’installation, redémarrez Desktop ou `dsh web` (rechargez la page dans le navigateur), puis ouvrez **Réglages → Bots IM**.

## Premiers pas

1. Choisissez un canal dans la barre de gauche, puis scannez le QR code ou saisissez les identifiants.
2. Dans la carte du bot, définissez l’espace de travail, le modèle et l’Agent Preset.
3. Écrivez au bot en privé ou mentionnez-le dans un groupe pour démarrer une session.

## Commandes dans le chat

`/new`, `/status`, `/model`, `/sessions`, `/stop`, `/help` et d’autres sont traitées par le pont, sans consommer de tour du modèle.

## Données et sécurité

- Les identifiants ne sont transmis qu’au Host local et ne sont jamais renvoyés par l’API d’état.
- L’historique des groupes est conservé 14 jours par défaut (réglable dans « Réglages généraux »).
- Chaque session est liée à sa conversation et n’affecte pas les autres canaux.

## Liens

[Journal des modifications](../../CHANGELOG.md) · [Livraison proactive](../../PROACTIVE_DELIVERY.md) · [Description complète en chinois](../../README.md)

## Licence
