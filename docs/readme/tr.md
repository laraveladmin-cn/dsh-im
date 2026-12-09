# IM botları · dsh-im

WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord, iMessage ve Matrix’i DeepSeek Harness’a bağlar.

<!--LANG_SWITCH-->
[简体中文](../../README.md) · [繁體中文](zh-Hant.md) · [English](en.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [हिन्दी](hi.md) · [Bahasa Indonesia](id.md) · [Italiano](it.md) · [日本語](ja.md) · [한국어](ko.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Português](pt.md) · [Русский](ru.md) · [ไทย](th.md) · **Türkçe** · [Tiếng Việt](vi.md)


`@laraveladmin/dsh-im` · v5.14.0 · macOS / Windows / Linux · DSH `>= 0.2.2-rc.5` · MIT

## Nedir

Eklenti, IM botlarını DeepSeek Harness’a bağlar. QR kodu okutun, App Manifest kullanın veya mevcut bot kimlik bilgilerini girin; model, araçlar ve çalışma alanı doğrudan sohbetin içinde hazır olsun. Tek bir ayar sayfası 12 kanalı yönetir.

## Desteklenen kanallar

Feishu, WeChat, DingTalk, WeCom (bot ve kendi uygulaması), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix ve AI Office Connector.

Her kanal birden çok bot barındırabilir; her bot kendi çalışma alanını, modelini, Agent Preset’ini, erişim politikasını ve oturum bağlantısını saklar.

## Kurulum

```sh
dsh plugin --profile desktop add -w @laraveladmin/dsh-im
```

Kurulumdan sonra Desktop’ı veya `dsh web`’i yeniden başlatın (tarayıcıda sayfayı yenileyin) ve **Ayarlar → IM botları**’nı açın.

## Başlangıç

1. Soldaki şeritten bir kanal seçin, QR kodu okutun veya kimlik bilgilerini girin.
2. Bot kartında çalışma alanını, modeli ve Agent Preset’i ayarlayın.
3. Bota özel mesaj gönderin veya grupta @ ile anın; oturum başlar.

## Sohbet komutları

`/new`, `/status`, `/model`, `/sessions`, `/stop`, `/help` ve diğerleri köprü tarafından yanıtlanır, model turu harcamaz.

## Veri ve güvenlik

- Kimlik bilgileri yalnızca yerel Host’a gönderilir ve durum API’si tarafından asla döndürülmez.
- Grup geçmişi varsayılan olarak 14 gün saklanır («Genel ayarlar»dan değiştirilebilir).
- Her oturum sohbete bağlıdır ve diğer kanalları etkilemez.

## Bağlantılar

[Değişiklik günlüğü](../../CHANGELOG.md) · [Proaktif teslimat](../../PROACTIVE_DELIVERY.md) · [Tam Çince açıklama](../../README.md)

## Lisans
