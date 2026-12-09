# Bot IM · dsh-im

Menghubungkan WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord, iMessage, dan Matrix ke DeepSeek Harness.

<!--LANG_SWITCH-->
[简体中文](../../README.md) · [繁體中文](zh-Hant.md) · [English](en.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [हिन्दी](hi.md) · **Bahasa Indonesia** · [Italiano](it.md) · [日本語](ja.md) · [한국어](ko.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Português](pt.md) · [Русский](ru.md) · [ไทย](th.md) · [Türkçe](tr.md) · [Tiếng Việt](vi.md)


`@laraveladmin/dsh-im` · v5.14.0 · macOS / Windows / Linux · DSH `>= 0.2.2-rc.5` · MIT

## Apa ini

Plugin ini menghubungkan bot IM ke DeepSeek Harness. Cukup pindai kode QR, pakai App Manifest, atau tempel kredensial bot yang sudah ada, lalu model, alat, dan workspace tersedia langsung di dalam chat. Satu halaman pengaturan mengelola 12 kanal.

## Kanal yang didukung

Feishu, WeChat, DingTalk, WeCom (bot dan aplikasi mandiri), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix, serta AI Office Connector.

Setiap kanal mendukung beberapa bot; setiap bot menyimpan workspace, model, Agent Preset, kebijakan akses, dan pengikatan sesi sendiri.

## Instalasi

```sh
dsh plugin --profile desktop add -w @laraveladmin/dsh-im
```

Setelah instalasi, mulai ulang Desktop atau `dsh web` (muat ulang halaman di browser), lalu buka **Pengaturan → Bot IM**.

## Mulai

1. Pilih kanal di bilah kiri, lalu pindai kode QR atau isi kredensial.
2. Di kartu bot, atur workspace, model, dan Agent Preset.
3. Kirim pesan pribadi ke bot atau sebut bot di grup untuk memulai sesi.

## Perintah di chat

`/new`, `/status`, `/model`, `/sessions`, `/stop`, `/help` dan lainnya dijawab langsung oleh bridge tanpa memakai giliran model.

## Data dan keamanan

- Kredensial hanya dikirim ke Host lokal dan tidak pernah dikembalikan API status.
- Riwayat grup disimpan 14 hari secara bawaan (dapat diubah di 「Pengaturan umum」).
- Setiap sesi terikat pada chat dan tidak memengaruhi kanal lain.

## Tautan

[Catatan perubahan](../../CHANGELOG.md) · [Pengiriman proaktif](../../PROACTIVE_DELIVERY.md) · [Penjelasan lengkap bahasa Mandarin](../../README.md)

## Lisensi
