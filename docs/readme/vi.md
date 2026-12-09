# Bot IM · dsh-im

Kết nối WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord, iMessage và Matrix với DeepSeek Harness.

<!--LANG_SWITCH-->
[简体中文](../../README.md) · [繁體中文](zh-Hant.md) · [English](en.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [हिन्दी](hi.md) · [Bahasa Indonesia](id.md) · [Italiano](it.md) · [日本語](ja.md) · [한국어](ko.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Português](pt.md) · [Русский](ru.md) · [ไทย](th.md) · [Türkçe](tr.md) · **Tiếng Việt**


`@laraveladmin/dsh-im` · v5.14.0 · macOS / Windows / Linux · DSH `>= 0.2.2-rc.5` · MIT

## Đây là gì

Tiện ích kết nối bot IM với DeepSeek Harness. Chỉ cần quét mã QR, dùng App Manifest hoặc dán thông tin xác thực sẵn có của bot, mô hình, công cụ và không gian làm việc sẽ có ngay trong cuộc trò chuyện. Một trang cài đặt quản lý 12 kênh.

## Kênh hỗ trợ

Feishu, WeChat, DingTalk, WeCom (bot và ứng dụng tự xây), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix và AI Office Connector.

Mỗi kênh nhận nhiều bot; mỗi bot lưu riêng không gian làm việc, mô hình, Agent Preset, chính sách truy cập và liên kết phiên.

## Cài đặt

```sh
dsh plugin --profile desktop add -w @laraveladmin/dsh-im
```

Sau khi cài, khởi động lại Desktop hoặc `dsh web` (trên trình duyệt hãy tải lại trang) rồi mở **Cài đặt → Bot IM**.

## Bắt đầu

1. Chọn kênh ở thanh bên trái, quét mã QR hoặc nhập thông tin xác thực.
2. Trong thẻ bot, đặt không gian làm việc, mô hình và Agent Preset.
3. Nhắn riêng cho bot hoặc @ bot trong nhóm để bắt đầu phiên.

## Lệnh trong trò chuyện

`/new`, `/status`, `/model`, `/sessions`, `/stop`, `/help` và các lệnh khác do cầu nối trả lời, không tốn lượt của mô hình.

## Dữ liệu và bảo mật

- Thông tin xác thực chỉ gửi tới Host cục bộ và không bao giờ được API trạng thái trả lại.
- Lịch sử nhóm được lưu 14 ngày mặc định (chỉnh trong «Cài đặt chung»).
- Phiên gắn với cuộc trò chuyện, không ảnh hưởng kênh khác.

## Liên kết

[Nhật ký thay đổi](../../CHANGELOG.md) · [Gửi chủ động](../../PROACTIVE_DELIVERY.md) · [Mô tả đầy đủ bằng tiếng Trung](../../README.md)

## Giấy phép
