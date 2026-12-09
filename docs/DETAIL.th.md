<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · **ไทย** · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![หน้าตั้งค่าบอต IM: แถบช่องทางด้านซ้าย บัตรบอตที่มีเวิร์กสเปซ โมเดล และพรีเซ็ตด้านขวา พร้อมสถานะการเชื่อมต่อของแต่ละช่องทาง](images/imbot_en.png)

**DSH-IM** เชื่อมบอต IM เข้ากับ DeepSeek Harness ผ่านคิวอาร์โค้ด App Manifest หรือข้อมูลรับรองของบอตที่มีอยู่ แล้วใช้โมเดล เครื่องมือ และเวิร์กสเปซได้จาก Feishu, WeChat, DingTalk, WeCom, QQ, Slack, Telegram, Discord, WhatsApp, iMessage และ Matrix

## ความสามารถ

- 12 ช่องทางในหน้าตั้งค่าเดียว: Feishu, WeChat, DingTalk, WeCom (บอตและแอปที่สร้างเอง), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix และ AI Office Connector
- แยกตามบอต: เวิร์กสเปซ โมเดลและระดับการคิด Agent Preset การผูกเซสชัน นโยบายการเข้าถึง และตัวเลือกการตอบ เก็บแยกต่อบอต
- คำสั่งในแชต: `/new`, `/status`, `/model`, `/sessions`, `/stop` และอื่น ๆ ตอบโดยบริดจ์ ไม่กินเทิร์นของโมเดล
- ประวัติกลุ่ม: ข้อความและไฟล์แนบที่ได้รับเก็บ 14 วัน (ปรับได้) และ @ บอตเพื่อค้นหา สรุป หรืออ่านไฟล์
- ไฟล์และรูปภาพสองทาง: รูป/ไฟล์ขาเข้าส่งถึงโมเดล ผลลัพธ์ส่งกลับเป็นไฟล์แนบแบบเนทีฟเมื่อช่องทางรองรับ
- 19 ภาษาของอินเทอร์เฟซ (ตามภาษาของ DSH) และแต่ละบอตเลือกตามภาษาของโฮสต์ได้

## การติดตั้ง

- ค้นหา `dsh-im` ในตลาดปลั๊กอินแล้วติดตั้ง หรือ
- `dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- รีสตาร์ต DSH (⌘Q บน macOS) หรือรีเฟรช (⌘R) แล้วเปิด **ตั้งค่า → บอต IM**

## การใช้งาน

1. เลือกช่องทางบนแถบแล้วทำตามขั้นตอนคิวอาร์โค้ดหรือข้อมูลรับรอง
2. ในบัตรบอต ตั้งค่าเวิร์กสเปซ โมเดล และ Agent Preset
3. ส่งข้อความส่วนตัวหาบอต หรือ @ บอตในกลุ่มเพื่อเริ่มเซสชัน

## ข้อจำกัด

- ข้อมูลรับรองส่งไปยัง Host ในเครื่องเท่านั้นและเก็บในที่จัดเก็บที่ป้องกันไว้ API สถานะไม่ส่งกลับ
- iMessage ต้องใช้ macOS และบัญชี Messages.app ส่วนการเข้ารหัส Matrix เป็นฟีเจอร์ทดลอง
- ต้องใช้ DSH `>= 0.2.2-rc.5`

## ลิงก์

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [บันทึกการเปลี่ยนแปลง](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
