<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · **العربية** · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · [हिन्दी](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.hi.md) · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![صفحة إعدادات بوتات IM: شريط القنوات على اليسار، وبطاقة البوت مع مساحة العمل والنموذج والضبط المسبق على اليمين، وحالة اتصال كل قناة](images/imbot_en.png)

**DSH-IM** يربط بوتات المراسلة بـ DeepSeek Harness. عبر رمز QR أو App Manifest أو بيانات الاعتماد الموجودة، يصبح النموذج والأدوات ومساحة العمل متاحة من Feishu وWeChat وDingTalk وWeCom وQQ وSlack وTelegram وDiscord وWhatsApp وiMessage وMatrix.

## المزايا

- 12 قناة في صفحة إعدادات واحدة: Feishu وWeChat وDingTalk وWeCom (البوت والتطبيق المخصص) وQQ وSlack وTelegram وDiscord وWhatsApp وiMessage وMatrix وAI Office Connector.
- كل شيء لكل بوت: مساحة العمل والنموذج وعمق التفكير وAgent Preset وربط الجلسة وسياسة الوصول وخيارات الرد تُحفظ لكل بوت على حدة.
- أوامر الدردشة: `/new` و`/status` و`/model` و`/sessions` و`/stop` وغيرها يجيب عنها الجسر دون استهلاك دور النموذج.
- سجل المجموعات: تُحفظ الرسائل والمرفقات الواردة 14 يومًا (قابل للتعديل)، واذكر البوت للبحث أو التلخيص أو قراءة الملفات.
- الملفات والصور في الاتجاهين: الصور والملفات الواردة تصل إلى النموذج، وتعود النتائج كمرفقات أصلية حيث تدعم القناة ذلك.
- 19 لغة واجهة (تتبع لغة DSH)، ويمكن لكل بوت أن يتبع لغة المضيف.

## التثبيت

- ابحث عن `dsh-im` في متجر الإضافات وثبّتها؛ أو
- `dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- أعد تشغيل DSH (⌘Q على macOS) أو حدّث (⌘R) ثم افتح **الإعدادات → بوتات IM**.

## الاستخدام

1. اختر قناة من الشريط واتبع خطوات رمز QR أو بيانات الاعتماد.
2. في بطاقة البوت اضبط مساحة العمل والنموذج وAgent Preset.
3. راسل البوت خاصةً أو اذكره في مجموعة لبدء الجلسة.

## القيود

- تُرسل بيانات الاعتماد إلى Host المحلي فقط وتُحفظ في مخزنه المحمي، ولا تعيدها واجهة الحالة أبدًا.
- iMessage يتطلب macOS وحساب Messages.app، وتشفير Matrix تجريبي.
- يتطلب DSH `>= 0.2.2-rc.5`.

## روابط

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [سجل التغييرات](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
