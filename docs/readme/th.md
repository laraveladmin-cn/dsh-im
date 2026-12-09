# บอต IM · dsh-im

เชื่อม WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord, iMessage และ Matrix เข้ากับ DeepSeek Harness

<!--LANG_SWITCH-->
[简体中文](../../README.md) · [繁體中文](zh-Hant.md) · [English](en.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [हिन्दी](hi.md) · [Bahasa Indonesia](id.md) · [Italiano](it.md) · [日本語](ja.md) · [한국어](ko.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Português](pt.md) · [Русский](ru.md) · **ไทย** · [Türkçe](tr.md) · [Tiếng Việt](vi.md)


`@laraveladmin/dsh-im` · v5.14.0 · macOS / Windows / Linux · DSH `>= 0.2.2-rc.5` · MIT

## คืออะไร

ปลั๊กอินนี้เชื่อมบอต IM เข้ากับ DeepSeek Harness เพียงสแกนคิวอาร์โค้ด ใช้ App Manifest หรือใส่ข้อมูลรับรองของบอตที่มีอยู่ ก็ใช้โมเดล เครื่องมือ และเวิร์กสเปซได้จากในแชต หน้าตั้งค่าเดียวจัดการได้ 12 ช่องทาง

## ช่องทางที่รองรับ

Feishu, WeChat, DingTalk, WeCom (บอตและแอปที่สร้างเอง), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix และ AI Office Connector

แต่ละช่องทางรองรับหลายบอต และแต่ละบอตเก็บเวิร์กสเปซ โมเดล Agent Preset นโยบายการเข้าถึง และการผูกเซสชันแยกกัน

## การติดตั้ง

```sh
dsh plugin --profile desktop add -w @laraveladmin/dsh-im
```

หลังติดตั้งให้รีสตาร์ต Desktop หรือ `dsh web` (บนเบราว์เซอร์ให้รีเฟรชหน้า) แล้วเปิด **ตั้งค่า → บอต IM**

## เริ่มใช้งาน

1. เลือกช่องทางที่แถบด้านซ้าย แล้วสแกนคิวอาร์โค้ดหรือกรอกข้อมูลรับรอง
2. ในบัตรของบอต ตั้งค่าเวิร์กสเปซ โมเดล และ Agent Preset
3. ส่งข้อความส่วนตัวหาบอต หรือ @ บอตในกลุ่มเพื่อเริ่มเซสชัน

## คำสั่งในแชต

`/new`, `/status`, `/model`, `/sessions`, `/stop`, `/help` และอื่น ๆ ตอบโดยบริดจ์เอง ไม่กินเทิร์นของโมเดล

## ข้อมูลและความปลอดภัย

- ข้อมูลรับรองส่งไปยัง Host ในเครื่องเท่านั้น และ API สถานะจะไม่ส่งกลับ
- ประวัติกลุ่มเก็บ 14 วันโดยค่าเริ่มต้น (ปรับได้ที่ «ตั้งค่าทั่วไป»)
- เซสชันผูกกับแชตนั้น ไม่กระทบช่องทางอื่น

## ลิงก์

[บันทึกการเปลี่ยนแปลง](../../CHANGELOG.md) · [การส่งเชิงรุก](../../PROACTIVE_DELIVERY.md) · [คำอธิบายฉบับภาษาจีนแบบเต็ม](../../README.md)

## สัญญาอนุญาต
