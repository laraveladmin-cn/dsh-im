# IM बॉट · dsh-im

WeChat, Feishu, WeCom, DingTalk, QQ, Telegram, WhatsApp, Slack, Discord, iMessage और Matrix को DeepSeek Harness से जोड़ता है।

<!--LANG_SWITCH-->
[简体中文](../../README.md) · [繁體中文](zh-Hant.md) · [English](en.md) · [العربية](ar.md) · [Deutsch](de.md) · [Español](es.md) · [Français](fr.md) · **हिन्दी** · [Bahasa Indonesia](id.md) · [Italiano](it.md) · [日本語](ja.md) · [한국어](ko.md) · [Nederlands](nl.md) · [Polski](pl.md) · [Português](pt.md) · [Русский](ru.md) · [ไทย](th.md) · [Türkçe](tr.md) · [Tiếng Việt](vi.md)


`@laraveladmin/dsh-im` · v5.14.0 · macOS / Windows / Linux · DSH `>= 0.2.2-rc.5` · MIT

## यह क्या है

यह प्लगइन IM बॉट को DeepSeek Harness से जोड़ता है। QR कोड स्कैन करें, App Manifest इस्तेमाल करें या मौजूदा बॉट क्रेडेंशियल डालें — मॉडल, टूल और वर्कस्पेस सीधे चैट में उपलब्ध हो जाते हैं। एक ही सेटिंग्स पेज 12 चैनल संभालता है।

## समर्थित चैनल

Feishu, WeChat, DingTalk, WeCom (बॉट और स्व-निर्मित ऐप), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix और AI Office Connector।

हर चैनल में कई बॉट जुड़ सकते हैं; हर बॉट अपना वर्कस्पेस, मॉडल, Agent Preset, एक्सेस नीति और सत्र बाइंडिंग अलग रखता है।

## इंस्टॉल

```sh
dsh plugin --profile desktop add -w @laraveladmin/dsh-im
```

इंस्टॉल के बाद Desktop या `dsh web` रीस्टार्ट करें (ब्राउज़र में पेज रीलोड करें) और **सेटिंग्स → IM बॉट** खोलें।

## शुरुआत

1. बाईं पट्टी से चैनल चुनें और QR कोड स्कैन करें या क्रेडेंशियल भरें।
2. बॉट कार्ड में वर्कस्पेस, मॉडल और Agent Preset सेट करें।
3. बॉट को निजी संदेश भेजें या ग्रुप में @ करें, सत्र शुरू हो जाएगा।

## चैट कमांड

`/new`, `/status`, `/model`, `/sessions`, `/stop`, `/help` आदि ब्रिज स्वयं उत्तर देता है, मॉडल का टर्न खर्च नहीं होता।

## डेटा और सुरक्षा

- क्रेडेंशियल केवल स्थानीय Host को भेजे जाते हैं और स्थिति API उन्हें कभी नहीं लौटाती।
- ग्रुप इतिहास डिफ़ॉल्ट रूप से 14 दिन रखा जाता है (सामान्य सेटिंग्स में बदलें)।
- हर सत्र चैट से बंधा होता है और दूसरे चैनलों को प्रभावित नहीं करता।

## लिंक

[चेंजलॉग](../../CHANGELOG.md) · [सक्रिय डिलीवरी](../../PROACTIVE_DELIVERY.md) · [पूरा चीनी विवरण](../../README.md)

## लाइसेंस
