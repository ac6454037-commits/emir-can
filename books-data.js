/* SİBERKALKAN AKADEMİ — Kitaplık veri kataloğu.
   Türkçe ana kaynaktır. Kitaplar tamamlandıkça ders içerikleri bu dosyaya eklenir.
   Hiçbir kitap tamamlanmış olarak işaretlenmez; içerik durumu açıkça gösterilir. */
window.SIBERKALKAN_BOOKS = [
{id:"fundamentals",level:"Başlangıç → Orta",status:"planning",icon:"🛡️",
title:{tr:"Siber Güvenliğe Giriş",ar:"مقدمة في الأمن السيبراني",en:"Introduction to Cybersecurity",ru:"Введение в кибербезопасность"},
description:{tr:"Bilgi güvenliği ilkeleri, tehditler, risk yönetimi ve güvenlik kültürü.",ar:"مبادئ أمن المعلومات والتهديدات وإدارة المخاطر والثقافة الأمنية.",en:"Information security principles, threats, risk management, and security culture.",ru:"Принципы информационной безопасности, угрозы, управление рисками и культура безопасности."},
chapters:[
{tr:"Bilgi Güvenliğinin Temelleri",ar:"أساسيات أمن المعلومات",en:"Foundations of Information Security",ru:"Основы информационной безопасности"},
{tr:"Tehditler, Zafiyetler ve Risk",ar:"التهديدات والثغرات والمخاطر",en:"Threats, Vulnerabilities, and Risk",ru:"Угрозы, уязвимости и риски"},
{tr:"Kimlik, Erişim ve Parola Güvenliği",ar:"الهوية والتحكم بالوصول وأمن كلمات المرور",en:"Identity, Access, and Password Security",ru:"Идентификация, доступ и безопасность паролей"},
{tr:"Kriptografinin Temelleri",ar:"أساسيات التشفير",en:"Cryptography Fundamentals",ru:"Основы криптографии"},
{tr:"Güvenlik Politikaları ve Farkındalık",ar:"سياسات الأمن والتوعية",en:"Security Policies and Awareness",ru:"Политики безопасности и осведомлённость"},
{tr:"Güvenlik Yaşam Döngüsü ve Kariyer",ar:"دورة حياة الأمن والمسار المهني",en:"Security Lifecycle and Career",ru:"Жизненный цикл безопасности и карьера"}]},
{id:"linux",level:"Başlangıç → İleri",status:"planning",icon:"🐧",
title:{tr:"Linux ve Kali Linux",ar:"Linux وKali Linux",en:"Linux and Kali Linux",ru:"Linux и Kali Linux"},
description:{tr:"Linux mimarisi, terminal, kullanıcılar, izinler, servisler ve güvenli laboratuvar.",ar:"بنية Linux والطرفية والمستخدمون والصلاحيات والخدمات والمختبر الآمن.",en:"Linux architecture, terminal, users, permissions, services, and safe labs.",ru:"Архитектура Linux, терминал, пользователи, права, службы и безопасная лаборатория."},
chapters:[
{tr:"Linux Mimarisi ve Dağıtımlar",ar:"بنية Linux والتوزيعات",en:"Linux Architecture and Distributions",ru:"Архитектура Linux и дистрибутивы"},
{tr:"Dosya Sistemi ve Terminal",ar:"نظام الملفات والطرفية",en:"File System and Terminal",ru:"Файловая система и терминал"},
{tr:"Kullanıcılar, Gruplar ve İzinler",ar:"المستخدمون والمجموعات والصلاحيات",en:"Users, Groups, and Permissions",ru:"Пользователи, группы и права"},
{tr:"Süreçler, Servisler ve Paket Yönetimi",ar:"العمليات والخدمات وإدارة الحزم",en:"Processes, Services, and Package Management",ru:"Процессы, службы и управление пакетами"},
{tr:"Ağ Araçları ve Sistem Günlükleri",ar:"أدوات الشبكة وسجلات النظام",en:"Network Tools and System Logs",ru:"Сетевые инструменты и системные журналы"},
{tr:"Kali Linux ile İzole Laboratuvar",ar:"مختبر معزول باستخدام Kali Linux",en:"Isolated Lab with Kali Linux",ru:"Изолированная лаборатория с Kali Linux"}]},
{id:"network",level:"Başlangıç → İleri",status:"planning",icon:"🌐",
title:{tr:"Ağ Güvenliği",ar:"أمن الشبكات",en:"Network Security",ru:"Безопасность сетей"},
description:{tr:"TCP/IP, yönlendirme, DNS, kablosuz ağlar, güvenlik duvarları ve izleme.",ar:"TCP/IP والتوجيه وDNS والشبكات اللاسلكية والجدران النارية والمراقبة.",en:"TCP/IP, routing, DNS, wireless networks, firewalls, and monitoring.",ru:"TCP/IP, маршрутизация, DNS, беспроводные сети, межсетевые экраны и мониторинг."},
chapters:[
{tr:"Ağ Modelleri ve TCP/IP",ar:"نماذج الشبكات وTCP/IP",en:"Network Models and TCP/IP",ru:"Сетевые модели и TCP/IP"},
{tr:"IP Adresleme ve Alt Ağlar",ar:"عنونة IP والشبكات الفرعية",en:"IP Addressing and Subnets",ru:"IP-адресация и подсети"},
{tr:"DNS, DHCP ve Temel Servisler",ar:"DNS وDHCP والخدمات الأساسية",en:"DNS, DHCP, and Core Services",ru:"DNS, DHCP и основные службы"},
{tr:"Yönlendirme ve Ağ Segmentasyonu",ar:"التوجيه وتقسيم الشبكات",en:"Routing and Network Segmentation",ru:"Маршрутизация и сегментация сети"},
{tr:"Firewall ve Kablosuz Ağ Güvenliği",ar:"الجدار الناري وأمن الشبكات اللاسلكية",en:"Firewalls and Wireless Security",ru:"Межсетевые экраны и безопасность Wi-Fi"},
{tr:"Ağ İzleme ve Olay Analizi",ar:"مراقبة الشبكة وتحليل الحوادث",en:"Network Monitoring and Incident Analysis",ru:"Мониторинг сети и анализ инцидентов"}]},
{id:"pentest",level:"Orta → İleri",status:"planning",icon:"🧪",
title:{tr:"Etik Sızma Testi",ar:"اختبار الاختراق الأخلاقي",en:"Ethical Penetration Testing",ru:"Этичное тестирование на проникновение"},
description:{tr:"Yazılı izin, kapsam, metodoloji, güvenli test ve sorumlu raporlama.",ar:"الإذن المكتوب والنطاق والمنهجية والاختبار الآمن وإعداد التقارير المسؤول.",en:"Written authorization, scope, methodology, safe testing, and responsible reporting.",ru:"Письменное разрешение, рамки, методология, безопасное тестирование и отчётность."},
chapters:[
{tr:"Etik, Hukuk ve Yazılı Yetkilendirme",ar:"الأخلاقيات والقانون والتفويض المكتوب",en:"Ethics, Law, and Written Authorization",ru:"Этика, право и письменное разрешение"},
{tr:"Kapsam ve Test Planı",ar:"النطاق وخطة الاختبار",en:"Scope and Test Plan",ru:"Объём и план тестирования"},
{tr:"Keşif ve Varlık Envanteri",ar:"الاستطلاع وجرد الأصول",en:"Discovery and Asset Inventory",ru:"Разведка и инвентаризация активов"},
{tr:"Web Uygulama Güvenliği",ar:"أمن تطبيقات الويب",en:"Web Application Security",ru:"Безопасность веб-приложений"},
{tr:"Kontrollü Doğrulama ve Kanıt",ar:"التحقق المنضبط والأدلة",en:"Controlled Validation and Evidence",ru:"Контролируемая проверка и доказательства"},
{tr:"Raporlama ve Düzeltme Takibi",ar:"التقارير ومتابعة المعالجة",en:"Reporting and Remediation Tracking",ru:"Отчётность и контроль исправлений"}]},
{id:"vulnerability",level:"Orta → İleri",status:"planning",icon:"🔎",
title:{tr:"Zafiyet Analizi ve Savunma",ar:"تحليل الثغرات والدفاع",en:"Vulnerability Analysis and Defense",ru:"Анализ уязвимостей и защита"},
description:{tr:"Varlık yönetimi, zafiyet doğrulama, risk önceliklendirme, yamalama ve savunma.",ar:"إدارة الأصول والتحقق من الثغرات وترتيب المخاطر والتحديثات والدفاع.",en:"Asset management, vulnerability validation, risk prioritization, patching, and defense.",ru:"Управление активами, проверка уязвимостей, приоритизация рисков, обновления и защита."},
chapters:[
{tr:"Varlık Envanteri ve Güvenli Yapılandırma",ar:"جرد الأصول والتهيئة الآمنة",en:"Asset Inventory and Secure Configuration",ru:"Инвентаризация активов и безопасная настройка"},
{tr:"Zafiyet Türleri ve CVE/CVSS",ar:"أنواع الثغرات وCVE/CVSS",en:"Vulnerability Types and CVE/CVSS",ru:"Типы уязвимостей и CVE/CVSS"},
{tr:"Tarama Sonuçlarını Doğrulama",ar:"التحقق من نتائج الفحص",en:"Validating Scan Results",ru:"Проверка результатов сканирования"},
{tr:"Risk Önceliklendirme ve Yama Yönetimi",ar:"ترتيب المخاطر وإدارة التحديثات",en:"Risk Prioritization and Patch Management",ru:"Приоритизация рисков и управление исправлениями"},
{tr:"Günlükler, SIEM ve Tespit",ar:"السجلات وSIEM والكشف",en:"Logs, SIEM, and Detection",ru:"Журналы, SIEM и обнаружение"},
{tr:"Olay Müdahalesi ve İyileştirme",ar:"الاستجابة للحوادث والتحسين",en:"Incident Response and Improvement",ru:"Реагирование на инциденты и улучшение"}]},
{id:"forensics",level:"Orta → İleri",status:"planning",icon:"🧬",
title:{tr:"Dijital Adli Bilişim ve Proje",ar:"الأدلة الجنائية الرقمية والمشروع",en:"Digital Forensics and Capstone Project",ru:"Цифровая криминалистика и итоговый проект"},
description:{tr:"Kanıt koruma, disk ve bellek inceleme, zaman çizelgesi, raporlama ve bitirme projesi.",ar:"حفظ الأدلة وفحص الأقراص والذاكرة والخط الزمني والتقارير ومشروع التخرج.",en:"Evidence preservation, disk and memory analysis, timelines, reporting, and capstone.",ru:"Сохранение доказательств, анализ дисков и памяти, временные шкалы, отчёты и итоговый проект."},
chapters:[
{tr:"Dijital Adli Bilişime Giriş",ar:"مقدمة في الأدلة الجنائية الرقمية",en:"Introduction to Digital Forensics",ru:"Введение в цифровую криминалистику"},
{tr:"Kanıt Bütünlüğü ve Zincirleme Muhafaza",ar:"سلامة الأدلة وسلسلة الحيازة",en:"Evidence Integrity and Chain of Custody",ru:"Целостность доказательств и цепочка хранения"},
{tr:"Disk Görüntüleme ve Dosya Sistemleri",ar:"تصوير الأقراص وأنظمة الملفات",en:"Disk Imaging and File Systems",ru:"Создание образов дисков и файловые системы"},
{tr:"Bellek ve Sistem Günlüğü İncelemesi",ar:"تحليل الذاكرة وسجلات النظام",en:"Memory and System Log Analysis",ru:"Анализ памяти и системных журналов"},
{tr:"Zaman Çizelgesi ve Olayın Yeniden Kurulması",ar:"الخط الزمني وإعادة بناء الحادث",en:"Timeline and Incident Reconstruction",ru:"Временная шкала и реконструкция инцидента"},
{tr:"Bitirme Projesi ve Teknik Rapor",ar:"مشروع التخرج والتقرير التقني",en:"Capstone Project and Technical Report",ru:"Итоговый проект и технический отчёт"}]}
];

/* First published chapter: full lesson text in all supported interface languages. */
window.SIBERKALKAN_BOOKS[0].chapterContent = {
  tr: `
  <h3>Bu bölümün öğrenme hedefleri</h3>
  <p>Bu bölümün sonunda bilgi varlığı, tehdit, zafiyet ve risk kavramlarını birbirinden ayırabilecek; gizlilik, bütünlük ve erişilebilirlik ilkelerini örneklerle açıklayabilecek ve basit bir varlık için temel güvenlik önlemleri önerebileceksin.</p>
  <h3>1. Bilgi güvenliği nedir?</h3>
  <p><strong>Bilgi güvenliği</strong>, bilginin ve onu işleyen sistemlerin yetkisiz erişimden, uygunsuz değişiklikten, kayıptan ve hizmet kesintisinden korunmasıdır. Korunması gereken şey yalnızca bilgisayar değildir: müşteri kayıtları, öğrenci notları, yazışmalar, yedekler, telefonlar, sunucular, ağ cihazları ve hatta basılı belgeler de bilgi varlığıdır.</p>
  <p>Güvenlik tek bir yazılım kurup işi bitirmek değildir. İnsanları, süreçleri ve teknolojiyi birlikte ele alan sürekli bir yönetim faaliyetidir. Güçlü bir teknik önlem, yanlış yapılandırılırsa veya kullanıcılar güvenli davranış konusunda bilgilendirilmezse yeterli olmayabilir.</p>
  <h3>2. CIA üçlüsü: üç temel güvenlik ilkesi</h3>
  <p><strong>Gizlilik (Confidentiality):</strong> Bilgiye yalnızca erişme yetkisi olan kişiler ulaşabilmelidir. Örnek: Bir öğrencinin özel notlarını yalnızca kendisi ve yetkili öğretmeni görebilmelidir. Erişim kontrolü, güçlü kimlik doğrulama ve şifreleme gizliliği destekler.</p>
  <p><strong>Bütünlük (Integrity):</strong> Bilgi izinsiz veya fark edilmeden değiştirilmemelidir. Örnek: Bir sınav puanı, yetkisiz biri tarafından yükseltilmemeli; değişiklikler kayıt altına alınmalıdır. Yetkilendirme, sürümleme, dijital imza ve denetim kayıtları bütünlüğe yardımcı olur.</p>
  <p><strong>Erişilebilirlik (Availability):</strong> Yetkili kullanıcılar ihtiyaç duyduklarında sistem ve bilgiye ulaşabilmelidir. Örnek: Ders platformu dönem sonu sınavında da çalışmalıdır. Yedekleme, güncelleme, kapasite planlaması ve hizmet sürekliliği çalışmaları erişilebilirliği destekler.</p>
  <p>Bir güvenlik kararı bu üç ilkeyi farklı biçimlerde etkileyebilir. Örneğin çok katı erişim kısıtlaması gizliliği artırırken, yanlış uygulanırsa yetkili kullanıcıların sisteme ulaşmasını engelleyebilir. Amaç, iş ihtiyacına uygun dengedir.</p>
  <h3>3. Bilgi varlıkları ve sahiplik</h3>
  <p><strong>Varlık</strong>, kurum veya kişi için değeri olan ve korunması gereken her şeydir. Varlık envanteri; varlığın adını, sahibini, nerede tutulduğunu, kimlerin kullandığını, önemini ve nasıl yedeklendiğini kaydeder. Varlık sahibi, bilginin iş açısından önemini ve kimlerin erişmesi gerektiğini belirler; teknik ekip ise kontrolleri uygular.</p>
  <p>Verileri sınıflandırırken örneğin <em>herkese açık</em>, <em kurum içi</em>, <em>gizli</em> ve <em>çok hassas</em> seviyeleri kullanılabilir. Kurum kendi sınıflandırma adlarını belirlemelidir. Daha hassas bilgi, daha sıkı erişim ve saklama kuralları gerektirir.</p>
  <h3>4. Tehdit, zafiyet ve risk</h3>
  <p><strong>Tehdit</strong>, zarara yol açabilecek olay veya etkendir. <strong>Zafiyet</strong>, bir varlığın tehdit tarafından kullanılabilecek zayıflığıdır. <strong>Risk</strong> ise bir tehdidin zafiyetten yararlanması sonucunda ortaya çıkabilecek etkinin ve olasılığın birlikte değerlendirilmesidir.</p>
  <p>Örnek: Güncellenmemiş bir sunucu zafiyettir; bu zafiyeti hedef alan kötü niyetli faaliyet tehdit olabilir; sunucudaki müşteri kayıtlarının açığa çıkma ihtimali ve etkisi ise risktir. Yama uygulamak zafiyeti azaltabilir; ağ segmentasyonu ve izleme olası etkinin kapsamını sınırlayabilir.</p>
  <h3>5. Savunma katmanları ve temel kontroller</h3>
  <p>Tek bir önleme güvenmek yerine katmanlı savunma yaklaşımı kullanılır. Örnek kontroller: her kullanıcıya yalnızca gerekli yetkiyi vermek (en az ayrıcalık), çok faktörlü kimlik doğrulama, düzenli güncelleme, çevrimdışı veya değiştirilemez yedek, uç nokta koruması, ağ bölümlendirme, günlük kaydı ve olay müdahale planı.</p>
  <p>Kontroller idari (politika ve eğitim), fiziksel (kilit, kamera, kontrollü alan) ve teknik (şifreleme, güvenlik duvarı, erişim kontrolü) olabilir. Etkili program bu türleri birlikte kullanır.</p>
  <h3>6. Örnek olay: öğrenci kayıt sistemi</h3>
  <p>Bir okulun öğrenci kayıt sisteminde ad, iletişim bilgisi ve sınav notları tutuluyor. Notların herkesçe görülmesi gizlilik ihlalidir. Bir notun izinsiz değiştirilmesi bütünlük ihlalidir. Sunucunun sınav günü çalışmaması erişilebilirlik ihlalidir. Bu nedenle rol tabanlı erişim, değişiklik günlüğü, yedekleme, çok faktörlü doğrulama ve düzenli güvenlik gözden geçirmesi birlikte düşünülmelidir.</p>
  <h3>Güvenli uygulama</h3>
  <ol><li>Kendi cihazında veya yalnızca sana ait örnek bir çalışma dosyasında üç bilgi varlığı belirle.</li><li>Her varlık için gizlilik, bütünlük ve erişilebilirlik ihtiyacını düşük/orta/yüksek olarak değerlendir.</li><li>Her varlığa erişmesi gereken rolleri yaz; kişisel gerçek veriler kullanma.</li><li>Her varlık için en az iki koruma önlemi öner ve hangi CIA ilkesini desteklediğini açıkla.</li></ol>
  <p><strong>Güvenlik sınırı:</strong> Bu alıştırma yalnızca kendi verilerin veya açıkça izin verilmiş örnek veriler üzerinde yapılır. Başkasının hesabını, cihazını ya da sistemini test etme.</p>
  <h3>Alıştırma soruları</h3>
  <ol><li>CIA üçlüsündeki üç ilkeyi kendi cümlelerinle tanımla.</li><li>Bir veritabanındaki kaydın izinsiz değiştirilmesi hangi güvenlik ilkesini doğrudan etkiler? Neden?</li><li>Tehdit ile zafiyet arasındaki farkı bir örnekle açıkla.</li><li>Yedekleme hangi güvenlik hedefini destekler? Başka hangi hedeflere dolaylı katkı sağlayabilir?</li><li>En az ayrıcalık ilkesi ne anlama gelir?</li><li>Öğrenci kayıt sistemi örneğinde iki olası riski ve bunlara karşı birer kontrolü yaz.</li></ol>
  <h3>Kendini değerlendirme</h3>
  <p>Bu bölümü tamamlamış sayılmadan önce CIA üçlüsünü ezberden değil, yeni örnekler üzerinden açıklayabilmeli; varlık, tehdit, zafiyet ve risk kavramlarını karıştırmadan kullanabilmeli ve önerdiğin kontrolün hangi ihtiyacı karşıladığını gerekçelendirebilmelisin.</p>`,
  ar: `
  <h3>أهداف التعلّم</h3>
  <p>بنهاية هذا الفصل ستكون قادراً على التمييز بين الأصل المعلوماتي والتهديد والثغرة والمخاطر، وشرح مبادئ السرية والسلامة والتوافر بأمثلة، واقتراح ضوابط حماية أساسية لأصل بسيط.</p>
  <h3>1. ما أمن المعلومات؟</h3>
  <p><strong>أمن المعلومات</strong> هو حماية المعلومات والأنظمة التي تعالجها من الوصول غير المصرح به أو التعديل غير المناسب أو الفقدان أو انقطاع الخدمة. ولا تقتصر الأصول على الحواسيب؛ فسجلات العملاء ودرجات الطلاب والرسائل والنسخ الاحتياطية والهواتف والخوادم وأجهزة الشبكة والوثائق الورقية كلها أصول معلوماتية.</p>
  <p>الأمن ليس تثبيت برنامج واحد ثم اعتبار المهمة منتهية. إنه نشاط إداري مستمر يجمع الأشخاص والإجراءات والتقنيات. وقد لا يكفي الإجراء التقني القوي إذا أسيء ضبطه أو لم يتلق المستخدمون توعية بالسلوك الآمن.</p>
  <h3>2. ثلاثية CIA: المبادئ الأساسية</h3>
  <p><strong>السرية (Confidentiality):</strong> يجب أن تصل المعلومات إلى الأشخاص المخولين فقط. مثال: لا يرى درجات الطالب الخاصة إلا الطالب والمعلم المخول. وتدعم السريةَ ضوابطُ الوصول والمصادقة القوية والتشفير.</p>
  <p><strong>السلامة أو التكامل (Integrity):</strong> يجب ألا تتغير المعلومات دون إذن أو دون إمكانية اكتشاف التغيير. مثال: لا يجوز لشخص غير مخول رفع علامة امتحان، ويجب تسجيل التعديلات. ويساعد التفويض وإدارة الإصدارات والتوقيع الرقمي وسجلات التدقيق في حماية السلامة.</p>
  <p><strong>التوافر (Availability):</strong> ينبغي أن يتمكن المستخدم المخول من الوصول إلى النظام والمعلومات عند الحاجة. مثال: يجب أن تعمل منصة الدروس أثناء امتحانات نهاية الفصل. وتدعم النسخ الاحتياطية والتحديثات وتخطيط السعة واستمرارية الأعمال التوافر.</p>
  <p>قد يؤثر القرار الأمني في المبادئ الثلاثة بطرق مختلفة. فالتقييد الشديد للوصول قد يعزز السرية، لكنه إذا طُبق خطأً قد يمنع المستخدم المخول من الدخول. المطلوب هو التوازن وفق حاجة العمل.</p>
  <h3>3. الأصول المعلوماتية والملكية</h3>
  <p><strong>الأصل</strong> هو كل شيء له قيمة للفرد أو المؤسسة ويجب حمايته. يسجل جرد الأصول اسم الأصل ومالكه ومكان حفظه ومستخدميه وأهميته وطريقة نسخه احتياطياً. يحدد مالك الأصل أهميته العملية ومن يحتاج إلى الوصول إليه، بينما ينفذ الفريق التقني الضوابط.</p>
  <p>يمكن تصنيف البيانات إلى مستويات مثل: <em>عام</em> و<em>داخلي</em> و<em>سري</em> و<em>شديد الحساسية</em>. على كل مؤسسة اعتماد تسمياتها الخاصة. وكلما زادت حساسية البيانات، احتاجت إلى قواعد أشد للوصول والاحتفاظ.</p>
  <h3>4. التهديد والثغرة والمخاطر</h3>
  <p><strong>التهديد</strong> حدث أو عامل قد يسبب ضرراً. <strong>الثغرة</strong> نقطة ضعف يمكن أن يستغلها التهديد. أما <strong>المخاطر</strong> فهي تقدير احتمال وقوع الأثر وحجمه عندما يستغل تهديدٌ ثغرةً ما.</p>
  <p>مثال: الخادم غير المحدّث يمثل ثغرة؛ والنشاط الخبيث الذي يستهدفها يمثل تهديداً؛ واحتمال كشف سجلات العملاء وما يترتب عليه يمثل خطراً. قد يقلل تثبيت التحديث الثغرة، بينما يحد تقسيم الشبكة والمراقبة من نطاق الأثر المحتمل.</p>
  <h3>5. الدفاع متعدد الطبقات والضوابط الأساسية</h3>
  <p>بدلاً من الاعتماد على إجراء واحد، نستخدم دفاعاً متعدد الطبقات. ومن أمثلته: منح كل مستخدم الحد الأدنى اللازم من الصلاحيات، والمصادقة متعددة العوامل، والتحديث المنتظم، والنسخ الاحتياطية غير المتصلة أو المحمية من التعديل، وحماية الأجهزة الطرفية، وتقسيم الشبكة، وتسجيل الأحداث، وخطة الاستجابة للحوادث.</p>
  <p>قد تكون الضوابط إدارية مثل السياسات والتدريب، أو مادية مثل الأقفال والكاميرات والمناطق المقيدة، أو تقنية مثل التشفير والجدران النارية والتحكم بالوصول. ويجمع البرنامج الفعال بين هذه الأنواع.</p>
  <h3>6. حالة تطبيقية: نظام سجلات الطلاب</h3>
  <p>يحتفظ نظام مدرسة بأسماء الطلاب وبيانات الاتصال ودرجات الامتحانات. إتاحة الدرجات للجميع انتهاك للسرية. وتغيير درجة دون إذن انتهاك للسلامة. وتعطل الخادم يوم الامتحان انتهاك للتوافر. لذلك ينبغي الجمع بين الوصول حسب الدور وسجل التعديلات والنسخ الاحتياطي والمصادقة متعددة العوامل والمراجعة الأمنية الدورية.</p>
  <h3>تطبيق آمن</h3>
  <ol><li>حدد ثلاثة أصول معلوماتية في جهازك أو في ملف تدريبي نموذجي تملكه.</li><li>قيّم حاجة كل أصل إلى السرية والسلامة والتوافر: منخفضة أو متوسطة أو مرتفعة.</li><li>اكتب الأدوار التي تحتاج إلى الوصول لكل أصل، ولا تستخدم بيانات شخصية حقيقية.</li><li>اقترح وسيلتي حماية على الأقل لكل أصل، واشرح مبدأ CIA الذي تدعمه كل وسيلة.</li></ol>
  <p><strong>حدود السلامة:</strong> ينفذ هذا التدريب على بياناتك أو بيانات نموذجية مصرح بها صراحة فقط. لا تختبر حسابات أو أجهزة أو أنظمة الآخرين.</p>
  <h3>أسئلة التدريب</h3>
  <ol><li>عرّف مبادئ CIA الثلاثة بأسلوبك.</li><li>أي مبدأ أمني يتأثر مباشرة عند تعديل سجل في قاعدة بيانات دون إذن؟ ولماذا؟</li><li>اشرح الفرق بين التهديد والثغرة بمثال.</li><li>أي هدف أمني تدعمه النسخ الاحتياطية؟ وكيف قد تدعم أهدافاً أخرى بصورة غير مباشرة؟</li><li>ماذا يعني مبدأ الحد الأدنى من الصلاحيات؟</li><li>اذكر خطرين محتملين في نظام سجلات الطلاب، واقترح ضابطاً لكل منهما.</li></ol>
  <h3>التقييم الذاتي</h3>
  <p>قبل اعتبار الفصل مكتملاً، ينبغي أن تشرح ثلاثية CIA بأمثلة جديدة، وأن تستخدم مفاهيم الأصل والتهديد والثغرة والمخاطر دون خلط، وأن تبرر الحاجة التي يعالجها كل ضابط تقترحه.</p>`,
  en: `
  <h3>Learning objectives</h3>
  <p>By the end of this chapter, you should be able to distinguish an information asset, a threat, a vulnerability, and risk; explain confidentiality, integrity, and availability with examples; and recommend basic safeguards for a simple asset.</p>
  <h3>1. What is information security?</h3>
  <p><strong>Information security</strong> protects information and the systems that process it from unauthorized access, improper alteration, loss, and service disruption. Assets are not limited to computers: customer records, student grades, messages, backups, phones, servers, network devices, and printed documents are all information assets.</p>
  <p>Security is not a one-time software installation. It is an ongoing management activity involving people, processes, and technology. A strong technical control may fail if it is misconfigured or users are not taught safe practices.</p>
  <h3>2. The CIA triad: three core principles</h3>
  <p><strong>Confidentiality:</strong> Information should be available only to authorized people. Example: only a student and an authorized teacher should see that student's private grades. Access controls, strong authentication, and encryption support confidentiality.</p>
  <p><strong>Integrity:</strong> Information should not be changed without authorization or without the change being detectable. Example: an unauthorized person must not raise an exam score, and changes should be logged. Authorization, versioning, digital signatures, and audit logs help protect integrity.</p>
  <p><strong>Availability:</strong> Authorized users should be able to access systems and information when needed. Example: the learning platform should remain available during final exams. Backups, updates, capacity planning, and continuity planning support availability.</p>
  <p>A security decision can affect these principles differently. Very strict access restrictions may improve confidentiality but, if misapplied, can prevent legitimate users from working. The goal is a balance that meets the business need.</p>
  <h3>3. Information assets and ownership</h3>
  <p>An <strong>asset</strong> is anything valuable to a person or organization that needs protection. An asset inventory records its name, owner, storage location, users, importance, and backup arrangements. The asset owner determines its business importance and who should access it; technical teams implement the controls.</p>
  <p>Data can be classified, for example, as <em>public</em>, <em>internal</em>, <em>confidential</em>, or <em>highly sensitive</em>. Each organization should define its own labels. More sensitive information requires stricter access and retention rules.</p>
  <h3>4. Threat, vulnerability, and risk</h3>
  <p>A <strong>threat</strong> is an event or actor that could cause harm. A <strong>vulnerability</strong> is a weakness that a threat could exploit. <strong>Risk</strong> evaluates the likelihood and impact of harm when a threat exploits a vulnerability.</p>
  <p>Example: an unpatched server is a vulnerability; malicious activity targeting it is a threat; the likelihood and impact of customer records being exposed is the risk. Applying a patch can reduce the vulnerability; network segmentation and monitoring can limit the scope of a possible impact.</p>
  <h3>5. Defense in depth and basic controls</h3>
  <p>Rather than relying on one safeguard, organizations use defense in depth. Examples include least privilege, multi-factor authentication, regular updates, offline or tamper-resistant backups, endpoint protection, network segmentation, logging, and an incident response plan.</p>
  <p>Controls may be administrative (policies and training), physical (locks, cameras, restricted areas), or technical (encryption, firewalls, access control). An effective program combines these categories.</p>
  <h3>6. Case study: a student records system</h3>
  <p>A school's student records system stores names, contact details, and exam grades. Making grades visible to everyone violates confidentiality. Changing a grade without permission violates integrity. A server outage on exam day violates availability. Role-based access, change logs, backups, multi-factor authentication, and regular security reviews should therefore work together.</p>
  <h3>Safe practical exercise</h3>
  <ol><li>Identify three information assets on your own device or in a sample training file that you own.</li><li>Rate each asset's confidentiality, integrity, and availability needs as low, medium, or high.</li><li>List the roles that should access each asset; do not use real personal data.</li><li>Recommend at least two safeguards for each asset and explain which CIA principle each supports.</li></ol>
  <p><strong>Safety boundary:</strong> Perform this exercise only with your own data or explicitly authorized sample data. Do not test another person's account, device, or system.</p>
  <h3>Practice questions</h3>
  <ol><li>Define the three CIA principles in your own words.</li><li>Which security principle is directly affected when a database record is changed without permission, and why?</li><li>Explain the difference between a threat and a vulnerability with an example.</li><li>Which security objective do backups support? How might they indirectly support other objectives?</li><li>What does the principle of least privilege mean?</li><li>Identify two possible risks in the student records case and propose one control for each.</li></ol>
  <h3>Self-assessment</h3>
  <p>Before considering this chapter complete, you should be able to explain the CIA triad using new examples, distinguish assets, threats, vulnerabilities, and risks, and justify which need each proposed control addresses.</p>`,
  ru: `
  <h3>Цели обучения</h3>
  <p>После изучения главы вы сможете различать информационный актив, угрозу, уязвимость и риск; объяснять конфиденциальность, целостность и доступность на примерах; предлагать базовые меры защиты для простого актива.</p>
  <h3>1. Что такое информационная безопасность?</h3>
  <p><strong>Информационная безопасность</strong> защищает информацию и обрабатывающие её системы от несанкционированного доступа, неправомерного изменения, потери и перебоев в работе. Активами являются не только компьютеры: записи клиентов, оценки студентов, сообщения, резервные копии, телефоны, серверы, сетевые устройства и бумажные документы также относятся к информационным активам.</p>
  <p>Безопасность — это не разовая установка программы, а постоянная управленческая деятельность, объединяющая людей, процессы и технологии. Даже сильная техническая мера может оказаться недостаточной при неправильной настройке или отсутствии обучения пользователей безопасному поведению.</p>
  <h3>2. Триада CIA: три основных принципа</h3>
  <p><strong>Конфиденциальность (Confidentiality):</strong> информация должна быть доступна только уполномоченным лицам. Пример: личные оценки студента могут видеть только он сам и уполномоченный преподаватель. Конфиденциальность поддерживают контроль доступа, надёжная аутентификация и шифрование.</p>
  <p><strong>Целостность (Integrity):</strong> информация не должна изменяться без разрешения или незаметно для контроля. Пример: посторонний не должен повышать экзаменационную оценку; изменения необходимо регистрировать. Целостности помогают авторизация, управление версиями, цифровые подписи и журналы аудита.</p>
  <p><strong>Доступность (Availability):</strong> уполномоченные пользователи должны получать доступ к системам и данным тогда, когда это необходимо. Пример: учебная платформа должна работать во время итоговых экзаменов. Доступность поддерживают резервное копирование, обновления, планирование ресурсов и обеспечение непрерывности работы.</p>
  <p>Решение по безопасности может по-разному влиять на эти принципы. Слишком строгие ограничения могут повысить конфиденциальность, но при ошибочном применении помешать законным пользователям. Цель — баланс в соответствии с задачами организации.</p>
  <h3>3. Информационные активы и владельцы</h3>
  <p><strong>Актив</strong> — это всё, что имеет ценность для человека или организации и нуждается в защите. Реестр активов содержит название, владельца, место хранения, пользователей, важность и сведения о резервном копировании. Владелец определяет деловую ценность актива и круг лиц, которым нужен доступ; техническая команда внедряет меры защиты.</p>
  <p>Данные можно классифицировать, например, как <em>общедоступные</em>, <em>внутренние</em>, <em>конфиденциальные</em> и <em>особо чувствительные</em>. Организация должна определить собственные категории. Чем чувствительнее информация, тем строже должны быть правила доступа и хранения.</p>
  <h3>4. Угроза, уязвимость и риск</h3>
  <p><strong>Угроза</strong> — событие или фактор, способный причинить вред. <strong>Уязвимость</strong> — слабое место, которым может воспользоваться угроза. <strong>Риск</strong> — оценка вероятности и последствий вреда при использовании угрозой уязвимости.</p>
  <p>Пример: не обновлённый сервер — уязвимость; вредоносная активность, направленная на него, — угроза; вероятность и последствия раскрытия клиентских записей — риск. Установка исправления снижает уязвимость, а сегментация сети и мониторинг могут ограничить масштаб возможного ущерба.</p>
  <h3>5. Многоуровневая защита и основные меры</h3>
  <p>Вместо одной меры организации используют многоуровневую защиту. Примеры: принцип минимальных привилегий, многофакторная аутентификация, регулярные обновления, автономные или защищённые от изменения резервные копии, защита конечных устройств, сегментация сети, ведение журналов и план реагирования на инциденты.</p>
  <p>Меры бывают административными (политики и обучение), физическими (замки, камеры, зоны ограниченного доступа) и техническими (шифрование, межсетевые экраны, контроль доступа). Эффективная программа сочетает все категории.</p>
  <h3>6. Пример: система учёта студентов</h3>
  <p>В системе школы хранятся имена, контакты и экзаменационные оценки. Публикация оценок для всех нарушает конфиденциальность. Несанкционированное изменение оценки нарушает целостность. Отказ сервера в день экзамена нарушает доступность. Поэтому следует сочетать ролевой доступ, журнал изменений, резервное копирование, многофакторную аутентификацию и регулярные проверки безопасности.</p>
  <h3>Безопасное практическое задание</h3>
  <ol><li>Определите три информационных актива на собственном устройстве или в принадлежащем вам учебном файле.</li><li>Оцените потребность каждого актива в конфиденциальности, целостности и доступности как низкую, среднюю или высокую.</li><li>Перечислите роли, которым нужен доступ к каждому активу; не используйте реальные персональные данные.</li><li>Предложите не менее двух мер защиты для каждого актива и объясните, какой принцип CIA поддерживает каждая мера.</li></ol>
  <p><strong>Граница безопасности:</strong> выполняйте задание только со своими данными или с учебными данными, на использование которых дано явное разрешение. Не проверяйте чужие аккаунты, устройства или системы.</p>
  <h3>Вопросы для практики</h3>
  <ol><li>Определите три принципа CIA своими словами.</li><li>Какой принцип безопасности напрямую нарушается при изменении записи базы данных без разрешения и почему?</li><li>Объясните разницу между угрозой и уязвимостью на примере.</li><li>Какую цель безопасности поддерживают резервные копии? Как они могут косвенно помогать другим целям?</li><li>Что означает принцип минимальных привилегий?</li><li>Назовите два возможных риска для системы учёта студентов и предложите по одной мере защиты для каждого.</li></ol>
  <h3>Самооценка</h3>
  <p>Прежде чем считать главу завершённой, вы должны уметь объяснить триаду CIA на новых примерах, не путать понятия актива, угрозы, уязвимости и риска, а также обосновывать, какую потребность решает каждая предложенная мера защиты.</p>`
};
