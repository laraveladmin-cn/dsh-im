<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · **Türkçe** · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![IM bot ayarları sayfası: solda kanal şeridi, sağda çalışma alanı, model ve ön ayar içeren bot kartı ile her kanalın bağlantı durumu](images/imbot_en.png)

**DSH-IM**, IM botlarını DeepSeek Harness’a bağlar. QR kod, App Manifest veya mevcut bot kimlik bilgileriyle bağlanın; model, araçlar ve çalışma alanı Feishu, WeChat, DingTalk, WeCom, QQ, Slack, Telegram, Discord, WhatsApp, iMessage ve Matrix’ten kullanılabilir olsun.

## Özellikler

- Tek ayar sayfasında 12 kanal: Feishu, WeChat, DingTalk, WeCom (bot ve kendi uygulaması), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix ve AI Office Connector.
- Her bot için ayrı: çalışma alanı, model ve düşünme derinliği, Agent Preset, oturum bağlantısı, erişim politikası ve yanıt seçenekleri bot bazında saklanır.
- Sohbet komutları: `/new`, `/status`, `/model`, `/sessions`, `/stop` ve diğerleri köprü tarafından yanıtlanır, model turu harcamaz.
- Grup geçmişi: alınan grup mesajları ve ekler 14 gün (ayarlanabilir) saklanır; botu @ ile anarak arayın, özetleyin veya dosyaları okuyun.
- Dosya ve görseller iki yönlü: gelen görsel ve dosyalar modele iletilir, sonuçlar kanal destekliyorsa yerel ek olarak döner.
- 19 arayüz dili (DSH dilini izler); her bot ana makine dilini izleyebilir.

## Kurulum

- Eklenti mağazasında `dsh-im` arayıp kurun; veya
- `dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- DSH’yi yeniden başlatın (macOS’ta ⌘Q) veya yenileyin (⌘R) ve **Ayarlar → IM botları**’nı açın.

## Kullanım

1. Şeritten bir kanal seçin ve QR kod veya kimlik bilgisi akışını izleyin.
2. Bot kartında çalışma alanını, modeli ve Agent Preset’i ayarlayın.
3. Bota özel mesaj gönderin veya grupta @ ile anın; oturum başlar.

## Sınırlar

- Kimlik bilgileri yalnızca yerel Host’a gönderilir ve korumalı kimlik deposunda tutulur; durum API’si bunları asla döndürmez.
- iMessage macOS ve Messages.app hesabı gerektirir; Matrix şifrelemesi deneyseldir.
- DSH `>= 0.2.2-rc.5` gerekir.

## Bağlantılar

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [Değişiklik günlüğü](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
