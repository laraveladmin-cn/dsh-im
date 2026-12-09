<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · **Tiếng Việt**

![Trang cài đặt bot IM: thanh kênh bên trái, thẻ bot với không gian làm việc, mô hình và preset bên phải, cùng trạng thái kết nối của từng kênh](images/imbot_en.png)

**DSH-IM** kết nối bot IM với DeepSeek Harness. Qua mã QR, App Manifest hoặc thông tin xác thực sẵn có, mô hình, công cụ và không gian làm việc có thể dùng từ Feishu, WeChat, DingTalk, WeCom, QQ, Slack, Telegram, Discord, WhatsApp, iMessage và Matrix.

## Tính năng

- 12 kênh trong một trang cài đặt: Feishu, WeChat, DingTalk, WeCom (bot và ứng dụng tự xây), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix và AI Office Connector.
- Riêng cho từng bot: không gian làm việc, mô hình và độ sâu suy luận, Agent Preset, liên kết phiên, chính sách truy cập và tùy chọn trả lời được lưu theo bot.
- Lệnh trong trò chuyện: `/new`, `/status`, `/model`, `/sessions`, `/stop` và các lệnh khác do cầu nối trả lời, không tốn lượt mô hình.
- Lịch sử nhóm: tin nhắn và tệp đính kèm nhận được lưu 14 ngày (có thể chỉnh); @ bot để tra cứu, tóm tắt hoặc đọc tệp.
- Tệp và ảnh hai chiều: ảnh/tệp đến được chuyển cho mô hình, kết quả trả về dưới dạng tệp đính kèm gốc khi kênh hỗ trợ.
- 19 ngôn ngữ giao diện (theo ngôn ngữ DSH); mỗi bot có thể theo ngôn ngữ máy chủ.

## Cài đặt

- Tìm `dsh-im` trong chợ tiện ích và cài đặt; hoặc
- `dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- Khởi động lại DSH (⌘Q trên macOS) hoặc tải lại (⌘R) rồi mở **Cài đặt → Bot IM**.

## Sử dụng

1. Chọn kênh trên thanh và làm theo quy trình mã QR hoặc thông tin xác thực.
2. Trong thẻ bot đặt không gian làm việc, mô hình và Agent Preset.
3. Nhắn riêng cho bot hoặc @ bot trong nhóm để bắt đầu phiên.

## Giới hạn

- Thông tin xác thực chỉ gửi tới Host cục bộ và lưu trong kho bảo vệ; API trạng thái không bao giờ trả lại.
- iMessage cần macOS và tài khoản Messages.app; mã hóa Matrix còn thử nghiệm.
- Yêu cầu DSH `>= 0.2.2-rc.5`.

## Liên kết

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [Nhật ký thay đổi](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
