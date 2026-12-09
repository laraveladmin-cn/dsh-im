# بوتات IM · dsh-im

يربط WeChat وFeishu وWeCom وDingTalk وQQ وTelegram وWhatsApp وSlack وDiscord وiMessage وMatrix بـ DeepSeek Harness.

<!--LANG_SWITCH-->
[简体中文](../../README.md) · [繁體中文](zh-Hant.md) · [English](en.md) · **العربية** · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · [हिन्दी](hi.md) · [Bahasa Indonesia](id.md) · [Italiano](it.md) · [日本語](ja.md) · [한국어](ko.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Português](pt.md) · [Русский](ru.md) · [ไทย](th.md) · [Türkçe](tr.md) · [Tiếng Việt](vi.md)


`@laraveladmin/dsh-im` · v5.14.0 · macOS / Windows / Linux · DSH `>= 0.2.2-rc.5` · MIT

## ما هو

تربط الإضافة بوتات المراسلة بـ DeepSeek Harness. امسح رمز QR أو استخدم App Manifest أو الصق بيانات اعتماد البوت الموجودة، ليصبح النموذج والأدوات ومساحة العمل متاحة داخل الدردشة. صفحة إعدادات واحدة تدير 12 قناة.

## القنوات المدعومة

Feishu وWeChat وDingTalk وWeCom (البوت والتطبيق المخصص) وQQ وSlack وTelegram وDiscord وWhatsApp وiMessage وMatrix إضافة إلى AI Office Connector.

تدعم كل قناة عدة بوتات، ويحفظ كل بوت مساحة عمله ونموذجه وAgent Preset وسياسة الوصول وربط الجلسة على حدة.

## التثبيت

```sh
dsh plugin --profile desktop add -w @laraveladmin/dsh-im
```

بعد التثبيت أعد تشغيل Desktop أو `dsh web` (في المتصفح أعد تحميل الصفحة) ثم افتح **الإعدادات → بوتات IM**.

## البدء

1. اختر قناة من الشريط الأيسر ثم امسح رمز QR أو أدخل بيانات الاعتماد.
2. في بطاقة البوت اضبط مساحة العمل والنموذج وAgent Preset.
3. راسل البوت خاصةً أو اذكره في مجموعة لبدء الجلسة.

## أوامر الدردشة

`/new` و`/status` و`/model` و`/sessions` و`/stop` و`/help` وغيرها يجيب عنها الجسر مباشرة دون استهلاك دور من النموذج.

## البيانات والأمان

- تُرسل بيانات الاعتماد إلى Host المحلي فقط ولا يعيدها واجهة الحالة أبدًا.
- يُحفظ سجل المجموعات 14 يومًا افتراضيًا (قابل للتعديل في «الإعدادات العامة»).
- ترتبط كل جلسة بالدردشة ولا تؤثر على القنوات الأخرى.

## روابط

[سجل التغييرات](../../CHANGELOG.md) · [التسليم الاستباقي](../../PROACTIVE_DELIVERY.md) · [الشرح الكامل بالصينية](../../README.md)

## الترخيص
