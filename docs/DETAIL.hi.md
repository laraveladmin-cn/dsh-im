<!--LANG_SWITCH-->
[简体中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh.md) · [繁體中文](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.zh-Hant.md) · [English](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.en.md) · [العربية](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ar.md) · [Deutsch](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.de.md) · [Español](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.es.md) · [Français](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.fr.md) · **हिन्दी** · [Bahasa Indonesia](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.id.md) · [Italiano](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.it.md) · [日本語](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ja.md) · [한국어](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ko.md) · [Nederlands](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.nl.md) · [Polski](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pl.md) · [Português](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.pt.md) · [Русский](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.ru.md) · [ไทย](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.th.md) · [Türkçe](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.tr.md) · [Tiếng Việt](https://github.com/laraveladmin-cn/dsh-im/blob/main/docs/DETAIL.vi.md)

![IM बॉट सेटिंग्स पेज: बाईं ओर चैनल पट्टी, दाईं ओर वर्कस्पेस, मॉडल और प्रीसेट वाला बॉट कार्ड, और हर चैनल की कनेक्शन स्थिति](images/imbot_en.png)

**DSH-IM** IM बॉट को DeepSeek Harness से जोड़ता है। QR कोड, App Manifest या मौजूदा बॉट क्रेडेंशियल से जुड़ें और मॉडल, टूल व वर्कस्पेस Feishu, WeChat, DingTalk, WeCom, QQ, Slack, Telegram, Discord, WhatsApp, iMessage और Matrix से इस्तेमाल करें।

## विशेषताएँ

- एक ही सेटिंग्स पेज में 12 चैनल: Feishu, WeChat, DingTalk, WeCom (बॉट और स्व-निर्मित ऐप), QQ, Slack, Telegram, Discord, WhatsApp, iMessage, Matrix और AI Office Connector।
- हर बॉट के लिए अलग: वर्कस्पेस, मॉडल और सोच की गहराई, Agent Preset, सत्र बाइंडिंग, एक्सेस नीति और उत्तर के विकल्प बॉट के अनुसार सहेजे जाते हैं।
- चैट कमांड: `/new`, `/status`, `/model`, `/sessions`, `/stop` आदि ब्रिज स्वयं उत्तर देता है, मॉडल का टर्न खर्च नहीं होता।
- ग्रुप इतिहास: प्राप्त संदेश और अनुलग्नक 14 दिन (बदला जा सकता है) रखे जाते हैं; खोजने, सारांश या फ़ाइल पढ़ने के लिए बॉट को @ करें।
- फ़ाइल और छवियाँ दोनों दिशाओं में: आने वाली छवियाँ/फ़ाइलें मॉडल तक पहुँचती हैं, परिणाम चैनल के समर्थन पर मूल अनुलग्नक के रूप में लौटते हैं।
- 19 इंटरफ़ेस भाषाएँ (DSH भाषा का अनुसरण); हर बॉट होस्ट भाषा का अनुसरण कर सकता है।

## इंस्टॉल

- प्लगइन मार्केट में `dsh-im` खोजकर इंस्टॉल करें; या
- `dsh plugin --profile <profile> add @laraveladmin/dsh-im`
- DSH रीस्टार्ट करें (macOS पर ⌘Q) या रीलोड करें (⌘R), फिर **सेटिंग्स → IM बॉट** खोलें।

## उपयोग

1. पट्टी से चैनल चुनें और QR कोड या क्रेडेंशियल प्रक्रिया अपनाएँ।
2. बॉट कार्ड में वर्कस्पेस, मॉडल और Agent Preset सेट करें।
3. बॉट को निजी संदेश भेजें या ग्रुप में @ करें, सत्र शुरू हो जाएगा।

## सीमाएँ

- क्रेडेंशियल केवल स्थानीय Host को भेजे जाते हैं और उसके सुरक्षित भंडार में रहते हैं; स्थिति API उन्हें कभी नहीं लौटाती।
- iMessage के लिए macOS और Messages.app खाता आवश्यक है; Matrix एन्क्रिप्शन प्रयोगात्मक है।
- DSH `>= 0.2.2-rc.5` आवश्यक है।

## लिंक

[GitHub](https://github.com/laraveladmin-cn/dsh-im) · [npm](https://www.npmjs.com/package/@laraveladmin/dsh-im) · [चेंजलॉग](https://github.com/laraveladmin-cn/dsh-im/blob/main/CHANGELOG.md)
