<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · **Bahasa Indonesia** · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![Halaman pengaturan bot IM: bilah kanal di kiri, kartu bot dengan workspace, model, dan preset di kanan, serta status koneksi tiap kanal](images/imbot_en.png)

**DSH-IM** menghubungkan bot IM ke DeepSeek Harness. Lewat kode QR, App Manifest, atau kredensial bot yang ada, model, alat, dan workspace tersedia di Feishu, WeChat, DingTalk, WeCom, QQ, Slack, Telegram, Discord, WhatsApp, iMessage, dan Matrix.

## Fitur

- 12 kanal dalam satu halaman pengaturan: Feishu, WeChat, DingTalk, WeCom (bot dan aplikasi mandiri), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix, dan AI Office Connector.
- Semua per bot: workspace, model dan kedalaman penalaran, Agent Preset, pengikatan sesi, kebijakan akses, dan opsi balasan disimpan per bot.
- Perintah di chat: `/new`, `/status`, `/model`, `/sessions`, `/stop` dan lainnya dijawab bridge tanpa memakai giliran model.
- Riwayat grup: pesan dan lampiran grup yang diterima disimpan 14 hari (dapat diubah); sebut bot untuk mencari, merangkum, atau membaca berkas.
- Berkas dan gambar dua arah: gambar/berkas masuk diteruskan ke model, hasilnya kembali sebagai lampiran asli bila kanal mendukung.
- 19 bahasa antarmuka (mengikuti bahasa DSH); tiap bot dapat mengikuti bahasa host.

## Instalasi

- Cari `dsh-im` di pasar plugin dan pasang; atau
- `dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- Mulai ulang DSH (⌘Q di macOS) atau muat ulang (⌘R), lalu buka **Pengaturan → Bot IM**.

## Penggunaan

1. Pilih kanal di bilah lalu ikuti alur kode QR atau kredensial.
2. Di kartu bot atur workspace, model, dan Agent Preset.
3. Kirim pesan pribadi ke bot atau sebut bot di grup untuk memulai sesi.

## Batasan

- Kredensial hanya dikirim ke Host lokal dan disimpan di penyimpanan terlindungi; API status tidak pernah mengembalikannya.
- iMessage memerlukan macOS dan akun Messages.app; enkripsi Matrix masih eksperimental.
- Membutuhkan DSH `>= 0.2.2-rc.5`.

## Tautan

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [Catatan perubahan](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
