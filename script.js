/* ==========================================================================
   EIB - ELITE INTEGRATED BUSINESS Brand Interactions
   Features: Services Explorer, Sectors Explorer, Dynamic Counters,
   Portfolio Filter, Smooth ScrollSpy, Entrance Animations & Validation.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- SERVICES DATA --- */
    const servicesData = {
        'general-contract': {
            cat: 'المقاولات والإنشاءات',
            idx: '01',
            title: 'المقاولات العامة',
            desc: 'نقدم حلول مقاولات متكاملة تبدأ من دراسة المشروع والتخطيط وحتى التنفيذ والتسليم، مع إدارة فعالة للوقت والتكلفة والجودة والتنسيق بين مختلف التخصصات.',
            img: 'assets/service_general.jpg',
            pills: ['إدارة كاملة', 'BIM COORDINATION', 'تحكم بالوقت والتكلفة']
        },
        'civil-const': {
            cat: 'المقاولات والإنشاءات',
            idx: '02',
            title: 'الأعمال المدنية والإنشائية',
            desc: 'تنفيذ أعمال الخرسانة المسلحة والهياكل والمباني والأعمال المدنية المرتبطة بالمشروع، وفق المخططات والمواصفات المعتمدة ومتطلبات الجودة والسلامة.',
            img: 'assets/service_civil.jpg',
            pills: ['أعمال خرسانية', 'هياكل معدنية', 'كود البناء السعودي']
        },
        'infra-const': {
            cat: 'المقاولات والإنشاءات',
            idx: '03',
            title: 'أعمال البنية التحتية',
            desc: 'تنفيذ شبكات المياه والصرف والخدمات والطرق والأعمال المدنية الخارجية والمرافق المرتبطة بالمشروعات والتطوير العمراني.',
            img: 'assets/infrastructure.jpg',
            pills: ['شبكات مياه وصرف', 'تأسيس طرق', 'مرافق عامة']
        },
        'mep-coordination': {
            cat: 'الأعمال الكهروميكانيكية',
            idx: '04',
            title: 'الأعمال الكهروميكانيكية MEP',
            desc: 'تنفيذ وتنسيق الأنظمة الكهربائية والميكانيكية والسباكة ضمن منظومة متكاملة تضمن كفاءة التشغيل وسهولة الصيانة وجودة التنفيذ.',
            img: 'assets/service_mep.jpg',
            pills: ['أنظمة متكاملة', 'مخططات تنسيقية', 'BIM MODELING']
        },
        'electrical-works': {
            cat: 'الأعمال الكهروميكانيكية',
            idx: '05',
            title: 'الأعمال الكهربائية',
            desc: 'تنفيذ أنظمة القوى والتوزيع والإنارة واللوحات الكهربائية وتمديدات الكابلات والأنظمة المساندة وفق المتطلبات الفنية للمشروع.',
            img: 'assets/service_electric.jpg',
            pills: ['لوحات تحكم وقوى', 'شبكات توزيع كهربائي', 'أنظمة إنارة ذكية']
        },
        'hvac-works': {
            cat: 'الأعمال الكهروميكانيكية',
            idx: '06',
            title: 'أعمال التكييف والتهوية HVAC',
            desc: 'تصميم وتنفيذ وتركيب أنظمة التكييف المركزي والتهوية والدكت ووحدات التبريد بما يحقق الراحة الحرارية وكفاءة التشغيل.',
            img: 'assets/service_hvac.jpg',
            pills: ['تكييف مركزي Chillers', 'تمديد دكت صاج', 'وحدات معالجة الهواء']
        },
        'plumbing-works': {
            cat: 'الأعمال الكهروميكانيكية',
            idx: '07',
            title: 'السباكة وشبكات المياه',
            desc: 'تنفيذ شبكات تغذية المياه والصرف الصحي والمضخات والخزانات والتمديدات الصحية بكفاءة واعتمادية عالية.',
            img: 'assets/service_plumbing.jpg',
            pills: ['مضخات وخزانات', 'شبكات تغذية وصرف', 'اعتمادية تشغيلية عالية']
        },
        'fire-fighting': {
            cat: 'الأعمال الكهروميكانيكية',
            idx: '08',
            title: 'أنظمة مكافحة الحريق',
            desc: 'تنفيذ شبكات الرش الآلي، مضخات الحريق، الهوزريل والأنظمة المرتبطة بالحماية من الحريق وفق متطلبات المشروع والاشتراطات المعتمدة والـ NFPA.',
            img: 'assets/service_fire.jpg',
            pills: ['رشاشات مياه آلية', 'مضخات حريق معتمدة', 'كود الدفاع المدني']
        },
        'interior-finishes': {
            cat: 'التشطيبات',
            idx: '09',
            title: 'التشطيبات الداخلية',
            desc: 'تنفيذ أعمال الجبس والدهانات والأرضيات والأسقف والديكورات والأعمال الخشبية والإضاءة والتفاصيل الداخلية بمستوى عالٍ من الجودة والفخامة.',
            img: 'assets/service_interior.jpg',
            pills: ['فخامة وجودة', 'ديكورات جبسية وخشبية', 'إضاءات فنية مدروسة']
        },
        'exterior-finishes': {
            cat: 'التشطيبات',
            idx: '10',
            title: 'التشطيبات الخارجية والواجهات',
            desc: 'تنفيذ واجهات الحجر والكلادينج والزجاج والدهانات الخارجية والعزل والتفاصيل المعمارية لإبراز هوية المبنى وتحسين أدائه ومظهره.',
            img: 'assets/service_exterior.jpg',
            pills: ['تركيب واجهات حجر', 'تغطية كلادينج وزجاج', 'عزل حراري ورطوبة']
        },
        'project-mgmt': {
            cat: 'الإدارة والخدمات المتخصصة',
            idx: '11',
            title: 'إدارة المشاريع',
            desc: 'إدارة متكاملة تشمل التخطيط والجدولة والتنسيق والمتابعة وضبط التكلفة والتقارير ومراقبة الإنجاز حتى التسليم النهائي.',
            img: 'assets/service_mgmt.jpg',
            pills: ['تخطيط وجدولة زمنية', 'مراقبة ميزانية وتكاليف', 'إشراف ومطابقة فنية']
        },
        'supply-chain': {
            cat: 'الإدارة والخدمات المتخصصة',
            idx: '12',
            title: 'المشتريات وسلاسل الإمداد',
            desc: 'إدارة عمليات توريد المواد والمعدات، وتأهيل الموردين، ومتابعة الاعتمادات والتسليم لضمان استمرارية المشروع وتقليل مخاطر التأخير.',
            img: 'assets/service_supply.jpg',
            pills: ['توريد خامات هندسية', 'تأهيل وفحص الموردين', 'إمدادات مستمرة آمنة']
        },
        'qa-qc': {
            cat: 'الإدارة والخدمات المتخصصة',
            idx: '13',
            title: 'الجودة وضبط الجودة QA/QC',
            desc: 'تطبيق خطط الجودة والفحوصات والتوثيق ومتابعة الأعمال والمواد لضمان مطابقتها للمخططات والمواصفات ومتطلبات العميل.',
            img: 'assets/service_qaqc.jpg',
            pills: ['أكواد جودة صارمة', 'فحوصات معملية وموقعية', 'توثيق هندسي شامل']
        },
        'hse-management': {
            cat: 'الإدارة والخدمات المتخصصة',
            idx: '14',
            title: 'الصحة والسلامة والبيئة HSE',
            desc: 'إدارة مخاطر مواقع العمل وتطبيق إجراءات السلامة والوقاية لحماية العاملين والممتلكات ودعم بيئة عمل آمنة ومنظمة.',
            img: 'assets/service_hse.jpg',
            pills: ['صفر حوادث', 'معدات حماية شخصية', 'تدريب مستمر للعمالة']
        },
        'operation-maintenance': {
            cat: 'الإدارة والخدمات المتخصصة',
            idx: '15',
            title: 'الصيانة والتشغيل',
            desc: 'تقديم خدمات الصيانة الوقائية والتصحيحية والتشغيل للأنظمة والمرافق بما يساعد على استمرارية الأداء وإطالة العمر التشغيلي للأصول.',
            img: 'assets/maintenance_and_operation.png',
            pills: ['صيانة وقائية دورية', 'تشغيل مرافق هندسية', 'استجابة سريعة للأعطال']
        },
        'value-eng': {
            cat: 'الإدارة والخدمات المتخصصة',
            idx: '16',
            title: 'الهندسة القيمية',
            desc: 'دراسة الحلول الفنية والبدائل التي تساعد على خفض التكلفة وتحسين الكفاءة دون التأثير على الجودة أو متطلبات الأداء الأساسية للمشروع.',
            img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fitw=png0&h=800&q=80',
            pills: ['بدائل ذكية فعالة', 'تخفيض التكلفة الإنشائية', 'استدامة ورفع كفاءة']
        },
        'bridge-construction': {
            cat: 'الجسور',
            idx: '17',
            title: 'تنفيذ الجسور الخرسانية والمعدنية',
            desc: 'إنشاء وتشييد الجسور بمختلف الهياكل الخرسانية مسبقة الصب أو المصبوبة في الموقع، والجسور المعدنية ذات الكفاءة الإنشائية العالية.',
            img: 'assets/service_bridges1.png',
            pills: ['جسور خرسانية', 'هياكل معدنية', 'صب في الموقع', 'مسبقة الصنع']
        },
        'bridge-foundations': {
            cat: 'الجسور',
            idx: '18',
            title: 'أعمال الأساسات والخوازيق والقواعد والركائز',
            desc: 'حفر وتنفيذ الأساسات العميقة والخوازيق (Piles) والقواعد البيتونية وركائز الجسور لضمان استقرار الهياكل ونقل الأحمال بأمان.',
            img: 'assets/service_bridges2.png',
            pills: ['أساسات عميقة', 'خوازيق الجسور', 'قواعد خرسانية', 'ركائز دعم']
        },
        'bridge-girders': {
            cat: 'الجسور',
            idx: '19',
            title: 'تنفيذ الكمرات والبلاطات وأجزاء الهيكل الحامل',
            desc: 'تركيب الكمرات (Girders) الحاملة بمختلف الأوزان والفتحات، وتنفيذ بلاطات الأسطح لربط أجزاء الجسر الإنشائية.',
            img: 'assets/service_bridges3.png',
            pills: ['كمرات رئيسية', 'بلاطات إنشائية', 'ربط الهياكل', 'توزيع الأحمال']
        },
        'bridge-finishes': {
            cat: 'الجسور',
            idx: '20',
            title: 'أعمال الحواجز والتمددات والعزل والتشطيبات',
            desc: 'تركيب فواصل التمدد المرنة، وحواجز الحماية الجانبية، وعزل الأسطح لمنع تسرب المياه، وتجهيز أعمال الرصف والإنهاء.',
            img: 'assets/service_bridges4.png',
            pills: ['فواصل تمدد', 'hوائل سلامة', 'عزل رطوبة', 'رصف إسفلت']
        },
        'bridge-coordination': {
            cat: 'الجسور',
            idx: '21',
            title: 'تنسيق الأعمال المدنية والكهروميكانيكية المرتبطة',
            desc: 'تكامل المسارات المدنية مع الأنظمة الكهربائية والإضاءة وشبكات تصريف مياه الأمطار وتمديد الخدمات الخاصة بالجسر.',
            img: 'assets/service_bridges5.png',
            pills: ['تنسيق الخدمات', 'إنارة الجسور', 'تصريف مياه', 'أنظمة ذكية']
        },
        'bridge-management': {
            cat: 'الجسور',
            idx: '22',
            title: 'إدارة التنفيذ والجدول الزمني والجودة والسلامة',
            desc: 'إشراف كامل على مراحل التنفيذ وفق المعايير العالمية لضمان سلامة موقع العمل والتزامًا بالجودة المحددة والجدول الزمني.',
            img: 'assets/service_bridges6.png',
            pills: ['إدارة الجودة', 'جدول زمني', 'صحة وسلامة', 'إشراف هندسي']
        },
        'bridge-maintenance': {
            cat: 'الجسور',
            idx: '23',
            title: 'أعمال التأهيل والصيانة ورفع الكفاءة عند الحاجة',
            desc: 'فحص دوري لهياكل الجسور، ومعالجة شروخ الخرسانة، وصيانة فواصل التمدد لرفع الكفاءة التشغيلية وضمان السلامة العامة.',
            img: 'assets/service_bridges7.png',
            pills: ['صيانة جسور', 'تأهيل إنشائي', 'حقن خرسانة', 'رفع الكفاءة']
        },
        'tunnel-excavation': {
            cat: 'أعمال الأنفاق',
            idx: '24',
            title: 'الحفر والقطع والتدعيم المؤقت والدائم',
            desc: 'تنفيذ أعمال الحفر المتخصص للأنفاق باستخدام آلات الحفر والدعم المؤقت بجدران التدعيم، مع التثبيت الدائم لطبقات الصخور والتربة.',
            img: 'assets/service_tunnels1.png',
            pills: ['حفر أنفاق', 'تدعيم صخري', 'شوتكريت Shotcrete', 'تثبيت التربة']
        },
        'tunnel-lining': {
            cat: 'أعمال الأنفاق',
            idx: '25',
            title: 'تنفيذ الهياكل والبطانات الخرسانية',
            desc: 'إنشاء بطانة النفق الخرسانية الدائمة لحماية الهيكل الداخلي وضمان استقراره الإنشائي ضد الضغوط الخارجية المستمرة.',
            img: 'assets/service_tunnels2.png',
            pills: ['بطانة خرسانية', 'خرسانة مسلحة', 'هياكل الأنفاق', 'حماية إنشائية']
        },
        'tunnel-waterproofing': {
            cat: 'أعمال الأنفاق',
            idx: '26',
            title: 'أعمال العزل والحماية من تسرب المياه',
            desc: 'تركيب أغشية العزل المتقدمة لمعالجة تسربات المياه الجوفية وحماية حديد التسليح والأنظمة التشغيلية داخل النفق.',
            img: 'assets/service_tunnels3.png',
            pills: ['عزل مياه', 'مياه جوفية', 'أغشية عزل', 'حقن المياه']
        },
        'tunnel-drainage': {
            cat: 'أعمال الأنفاق',
            idx: '27',
            title: 'شبكات التصريف داخل الأنفاق',
            desc: 'تنفيذ أنظمة تصريف متكاملة وقنوات تجميع المياه داخل النفق لضمان عدم تراكم السوائل والمحافظة على سلامة حركة السير.',
            img: 'assets/service_tunnels4.png',
            pills: ['تصريف أنفاق', 'قنوات مياه', 'مضخات رفع', 'تجميع السيول']
        },
        'tunnel-service-chambers': {
            cat: 'أعمال الأنفاق',
            idx: '28',
            title: 'تجهيز الممرات وغرف الخدمات الفنية',
            desc: 'إنشاء ممرات الطوارئ الجانبية وغرف الخدمات التقنية اللازمة لإيواء لوحات التحكم والمولدات ومعدات الطوارئ.',
            img: 'assets/service_tunnels5.png',
            pills: ['غرف خدمات', 'ممرات طوارئ', 'تجهيز فني', 'لوحات تحكم']
        },
        'tunnel-systems': {
            cat: 'أعمال الأنفاق',
            idx: '29',
            title: 'التنسيق مع أنظمة الكهرباء والتهوية والإنارة',
            desc: 'أعمال الربط وتسهيل تمديدات التهوية الميكانيكية العملاقة والإنارة المخصصة للأنفاق وأنظمة الكشف عن الغاز والحرائق.',
            img: 'assets/service_tunnels6.png',
            pills: ['تهوية أنفاق', 'توزيع طاقة', 'إنارة الطوارئ', 'تكامل الأنظمة']
        },
        'tunnel-safety': {
            cat: 'أعمال الأنفاق',
            idx: '30',
            title: 'أعمال السلامة ومخارج الطوارئ وفق نطاق المشروع',
            desc: 'تأسيس أنظمة السلامة والأبواب المقاومة للحريق ومخارج الهروب والتهوية الاضطرارية لحماية مرتادي النفق.',
            img: 'assets/service_tunnels7.png',
            pills: ['مخارج طوارئ', 'سلامة وحماية', 'أبواب حريق', 'خطط إخلاء']
        },
        'tunnel-maintenance': {
            cat: 'أعمال الأنفاق',
            idx: '31',
            title: 'إعادة التأهيل والصيانة الإنشائية',
            desc: 'صيانة الهياكل الخرسانية التالفة، فحص شبكات العزل، صيانة أنظمة الصرف والتهوية لضمان استمرارية أمان النفق.',
            img: 'assets/service_tunnels1.png',
            pills: ['صيانة أنفاق', 'تأهيل هياكل', 'حقن خرساني', 'فحص دوري']
        },
        'stormwater-piping': {
            cat: 'أعمال تصريف مياه الأمطار',
            idx: '32',
            title: 'تنفيذ خطوط وشبكات تصريف مياه الأمطار',
            desc: 'تمديد خطوط الأنابيب بمختلف الأقطار والمواد (مثل خرسانة مسلحة، HDPE) لنقل مياه الأمطار والسيول بكفاءة عالية.',
            img: 'assets/service_stormwater1.png',
            pills: ['أنابيب السيول', 'شبكات صرف', 'مواسير خرسانية', 'خطوط رئيسية']
        },
        'stormwater-manholes': {
            cat: 'أعمال تصريف مياه الأمطار',
            idx: '33',
            title: 'إنشاء المناهل وغرف التفتيش',
            desc: 'تنفيذ مناهل خرسانية مسبقة الصنع أو مصبوبة بالموقع لتسهيل أعمال الوصول والصيانة لشبكة التصريف.',
            img: 'assets/service_stormwater2.png',
            pills: ['مناهل خرسانية', 'غرف تفتيش', 'غرف ربط', 'نقاط صيانة']
        },
        'stormwater-catch-basins': {
            cat: 'أعمال تصريف مياه الأمطار',
            idx: '34',
            title: 'تنفيذ مصائد المياه وفتحات التصريف',
            desc: 'تركيب مصائد المياه الجانبية والأفقية (Gully Pots) على الطرق والساحات لتجميع المياه السطحية بكفاءة وسرعة.',
            img: 'assets/service_stormwater3.png',
            pills: ['مصائد مياه', 'فتحات تصريف', 'حماية الطرق', 'شبكات تجميع']
        },
        'stormwater-culverts': {
            cat: 'أعمال تصريف مياه الأمطار',
            idx: '35',
            title: 'تنفيذ العبارات الصندوقية والأنبوبية',
            desc: 'إنشاء العبارات الصندوقية (Box Culverts) والأنبوبية الكبيرة لتمرير السيول ومجاري المياه أسفل الطرق ومسارات النقل.',
            img: 'assets/service_stormwater4.png',
            pills: ['عبارات صندوقية', 'عبارات أنبوبية', 'مجاري السيول', 'أعمال خرسانية']
        },
        'stormwater-channels': {
            cat: 'أعمال تصريف مياه الأمطار',
            idx: '36',
            title: 'القنوات المفتوحة والمغلقة',
            desc: 'حفر وتبطين القنوات المفتوحة بالخرسانة لحماية التربة من الانجراف، أو إنشاء قنوات مغلقة لنقل تدفقات المياه الكبيرة.',
            img: 'assets/service_stormwater5.png',
            pills: ['قنوات مفتوحة', 'قنوات مغلقة', 'تبطين خرساني', 'توجيه التدفق']
        },
        'stormwater-earthworks': {
            cat: 'أعمال تصريف مياه الأمطار',
            idx: '37',
            title: 'أعمال الحفر والردم وإعادة التأهيل',
            desc: 'أعمال الحفر المخصصة لمد الأنابيب والعبارات، والردم الهندسي المتطابق مع الكود السعودي، وإعادة سفلتة الطرق بعد الانتهاء.',
            img: 'assets/service_stormwater6.png',
            pills: ['حفر خنادق', 'ردم هندسي', 'سفلتة الطرق', 'دمك التربة']
        },
        'stormwater-connections': {
            cat: 'أعمال تصريف مياه الأمطار',
            idx: '38',
            title: 'ربط الشبكات بنقاط التصريف المعتمدة',
            desc: 'ربط شبكات تصريف مياه الأمطار المحلية بنقاط المصب النهائية المعتمدة أو الأودية ومجاري الصرف العامة.',
            img: 'assets/service_stormwater7.png',
            pills: ['نقاط المصب', 'ربط الشبكة', 'خطوط ناقلة', 'اعتمادات رسمية']
        },
        'stormwater-erosion-control': {
            cat: 'أعمال تصريف مياه الأمطار',
            idx: '39',
            title: 'أعمال الحماية من الانجراف وتجمع المياه',
            desc: 'تنفيذ كتل كسر التدفق (Riprap) والجدران الاستنادية لحماية مجاري التصريف من التآكل وتجنب تجمع المياه العشوائي.',
            img: 'assets/service_stormwater8.png',
            pills: ['حماية التربة', 'كسر التدفق', 'جدران استنادية', 'منع تجمع المياه']
        },
        'stormwater-testing': {
            cat: 'أعمال تصريف مياه الأمطار',
            idx: '40',
            title: 'اختبار الشبكات والتحقق من كفاءة التصريف',
            desc: 'إجراء اختبارات التدفق والتسرب وضغط المياه للتأكد من مطابقة جميع أجزاء الشبكة للمواصفات وكفاءتها التشغيلية.',
            img: 'assets/service_stormwater9.png',
            pills: ['اختبار التدفق', 'مطابقة المواصفات', 'فحص سلامة الأنابيب', 'تشغيل تجريبي']
        },
        'stormwater-maintenance': {
            cat: 'أعمال تصريف مياه الأمطار',
            idx: '41',
            title: 'الصيانة والتنظيف وإعادة التأهيل',
            desc: 'إزالة الرواسب والأتربة والنفايات من شبكات وقنوات الصرف والمصائد والمناهل لضمان جاهزيتها الكاملة قبل موسم الأمطار.',
            img: 'assets/service_stormwater10.png',
            pills: ['تنظيف شبكات', 'إزالة الترسبات', 'جاهزية موسمية', 'صيانة وقائية']
        }
    };

    /* --- SECTORS DATA --- */
    const sectorsData = {
        'residential': {
            idx: 'SECTOR ANALYSIS — S-01',
            title: 'القطاع السكني',
            desc: 'تنفيذ الفلل والمجمعات السكنية والمباني متعددة الوحدات، بما يشمل الأعمال الإنشائية والكهروميكانيكية والتشطيبات المتكاملة.',
            img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fitw=png0&h=800&q=80'
        },
        'commercial': {
            idx: 'SECTOR ANALYSIS — S-02',
            title: 'القطاع التجاري',
            desc: 'حلول متكاملة للمباني التجارية والمكاتب والمعارض والمراكز والمجمعات، مع التركيز على الجودة وسرعة التنفيذ والجاهزية التشغيلية.',
            img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fitw=png0&h=800&q=80'
        },
        'governmental': {
            idx: 'SECTOR ANALYSIS — S-03',
            title: 'القطاع الحكومي',
            desc: 'تنفيذ وتأهيل المباني والمرافق الحكومية وفق المتطلبات الفنية والتنظيمية، مع الالتزام بإدارة الجودة السلامة والبرامج الزمنية.',
            img: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fitw=png0&h=800&q=80'
        },
        'industrial': {
            idx: 'SECTOR ANALYSIS — S-04',
            title: 'القطاع الصناعي',
            desc: 'تنفيذ الأعمال المدنية والكهروميكانيكية والمرافق والخدمات للمصانع والمنشآت الصناعية والمستودعات وبيئات التشغيل المختلفة.',
            img: 'assets/industrial_sector.png'
        },
        'medical': {
            idx: 'SECTOR ANALYSIS — S-05',
            title: 'القطاع الصحي',
            desc: 'تنفيذ وتأهيل المستشفيات والمراكز الصحية والعيادات، مع التركيز على موثوقية الأنظمة الكهروميكانيكية والخدمات الحيوية.',
            img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fitw=png0&h=800&q=80'
        },
        'educational': {
            idx: 'SECTOR ANALYSIS — S-06',
            title: 'القطاع التعليمي',
            desc: 'تنفيذ المدارس والكليات والمرافق التعليمية من الأعمال المدنية وحتى الأنظمة الكهروميكانيكية والتشطيبات والتجهيزات.',
            img: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fitw=png0&h=800&q=80'
        },
        'logistics': {
            idx: 'SECTOR ANALYSIS — S-07',
            title: 'المستودعات والخدمات اللوجستية',
            desc: 'تنفيذ المستودعات والمخازن ومرافق الدعم اللوجستي مع مراعاة كفاءة الحركة والتخزين والسلامة ومتطلبات التشغيل.',
            img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fitw=png0&h=800&q=80'
        },
        'public-services': {
            idx: 'SECTOR ANALYSIS — S-08',
            title: 'المرافق والخدمات العامة',
            desc: 'تنفيذ وتأهيل البلديات والمباني الخدمية والمرافق العامة والأعمال المرتبطة بالبنية التحتية والخدمات الفنية.',
            img: 'https://images.unsplash.com/photo-1473163928189-364b2c4e1135?auto=format&fitw=png0&h=800&q=80'
        },
        'airports': {
            idx: 'SECTOR ANALYSIS — S-09',
            title: 'المطارات والمنشآت الخاصة',
            desc: 'تنفيذ الأعمال الإنشائية والكهروميكانيكية والتشطيبات للمرافق ذات المتطلبات التشغيلية والفنية الخاصة.',
            img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fitw=png0&h=800&q=80'
        },
        'hospitality': {
            idx: 'SECTOR ANALYSIS — S-10',
            title: 'الضيافة والفنادق',
            desc: 'تنفيذ وتجديد الفنادق ومرافق الضيافة، مع حلول متكاملة للتشطيبات الفاخرة وMEP والمطابخ والخدمات الفنية.',
            img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fitw=png0&h=800&q=80'
        }
    };

    /* --- PROJECTS DATA (STRUCTURED PORTFOLIO) --- */
    const projectsData = [
        {
            id: 'project-madinah-hospital',
            category: 'medical',
            badge: 'صحي / حكومي',
            value: '73,000,000 ريال',
            title: 'أعمال الكهروميكانيك مستشفى المدينة المنورة - 500 سرير',
            meta: 'المالك: وزارة الصحة • الصفة: مقاول من الباطن للأعمال الكهروميكانيكية',
            img: 'assets/project1.png',
            owner: 'وزارة الصحة',
            role: 'مقاول من الباطن للأعمال الكهروميكانيكية',
            location: 'المدينة المنورة'
        },
        {
            id: 'project-durra-riyadh',
            category: 'residential_commercial',
            badge: 'سكني وتجاري',
            value: '33,000,000 ريال',
            title: 'أعمال فلل كاملة - درة الرياض',
            meta: 'المالك: الشيخ صالح كامل • الصفة: مقاول باطن',
            img: 'assets/project2.png',
            owner: 'الشيخ صالح كامل',
            role: 'مقاول باطن',
            location: 'الرياض'
        },
        {
            id: 'project-student-hospital',
            category: 'medical',
            badge: 'صحي / حكومي',
            value: '1,000,000 ريال',
            title: 'مستشفى الطلبة بالحرس الوطني بالرياض',
            meta: 'المالك: الحرس الوطني • الصفة: باطن من باطية، شركة أعمال التكييف',
            img: 'assets/project3.png',
            owner: 'الحرس الوطني',
            role: 'باطن من باطية، شركة أعمال التكييف',
            location: 'الرياض'
        },
        {
            id: 'project-najran-college',
            category: 'educational',
            badge: 'تعليمي / حكومي',
            value: '45,500,000 ريال',
            title: 'أعمال الكهروميكانيك كلية المجتمع بنجران',
            meta: 'المالك: وزارة التعليم العالي • الصفة: مقاول باطن',
            img: 'assets/project4.png',
            owner: 'وزارة التعليم العالي',
            role: 'مقاول باطن',
            location: 'نجران'
        },
        {
            id: 'project-albaha-college',
            category: 'educational',
            badge: 'تعليمي / حكومي',
            value: '8,465,000 ريال',
            title: 'أعمال الكهروميكانيك كلية التقنية بالباحة',
            meta: 'المالك: المعهد التقني والفني • الصفة: مقاول باطن',
            img: 'assets/project5.png',
            owner: 'المعهد التقني والفني',
            role: 'مقاول باطن',
            location: 'الباحة'
        },
        {
            id: 'project-asir-college',
            category: 'educational',
            badge: 'تعليمي / حكومي',
            value: '2,000,000 ريال',
            title: 'كلية التقنية بعسير',
            meta: 'المالك: المؤسسة العامة للتدريب المهني • الصفة: مقاول باطن أعمال الخرسانة',
            img: 'assets/project6.png',
            owner: 'المؤسسة العامة للتدريب المهني',
            role: 'مقاول باطن أعمال الخرسانة',
            location: 'عسير'
        },
        {
            id: 'project-buraidah-court',
            category: 'governmental',
            badge: 'حكومي',
            value: '1,819,000 ريال',
            title: 'مجمع محاكم بريدة (تركيب أعمال التكييف)',
            meta: 'المالك: وزارة العدل • الصفة: مقاول باطن',
            img: 'assets/project7.png',
            owner: 'وزارة العدل',
            role: 'مقاول باطن',
            location: 'بريدة'
        },
        {
            id: 'project-dawadmi-pharmacy',
            category: 'industrial_logistics',
            badge: 'صناعي ولوجستي',
            value: '200,000 ريال',
            title: 'مستودعات الأدوية بالدوادمي (أعمال التكييف)',
            meta: 'المالك: وزارة الصحة • الصفة: مقاول باطن',
            img: 'assets/project8.png',
            owner: 'وزارة الصحة',
            role: 'مقاول باطن',
            location: 'الدوادمي'
        },
        {
            id: 'project-alrass-municipality',
            category: 'governmental',
            badge: 'حكومي',
            value: '1,700,000 ريال',
            title: 'بلدية الرس (أعمال تكييف وصحي وكهرباء)',
            meta: 'المالك: وزارة البلدية • الصفة: مقاول باطن',
            img: 'assets/project9.png',
            owner: 'وزارة البلدية',
            role: 'مقاول باطن',
            location: 'الرس'
        },
        {
            id: 'project-alasyah-municipality',
            category: 'governmental',
            badge: 'حكومي',
            value: '1,950,000 ريال',
            title: 'بلدية الأسياح (أعمال تكييف وصحي وكهرباء)',
            meta: 'المالك: وزارة البلديات والقرويات • الصفة: مقاول باطن',
            img: 'assets/project10.png',
            owner: 'وزارة البلديات والقرويات',
            role: 'مقاول باطن',
            location: 'الأسياح'
        },
        {
            id: 'project-sajir-clinic',
            category: 'medical',
            badge: 'صحي',
            value: '215,000 ريال',
            title: 'العيادات الخارجية بساجر (أعمال الدكيت الداخلي)',
            meta: 'المالك: وزارة الصحة • الصفة: مقاول باطن',
            img: 'assets/project11.png',
            owner: 'وزارة الصحة',
            role: 'مقاول باطن',
            location: 'ساجر'
        },
        {
            id: 'project-umluj-hospital',
            category: 'medical',
            badge: 'صحي / حكومي',
            value: '1,750,000 ريال',
            title: 'مستشفى أملج العام',
            meta: 'المالك: وزارة الصحة • الصفة: مقاول باطن',
            img: 'assets/project15.png',
            owner: 'وزارة الصحة',
            role: 'مقاول باطن',
            location: 'أملج'
        },
        {
            id: 'project-dammam-factory',
            category: 'industrial_logistics',
            badge: 'صناعي',
            value: '1,050,000 ريال',
            title: 'مصنع جنرال بالدمام (أعمال التكييف)',
            meta: 'المالك: مصنع جنرال • الصفة: مقاول باطن',
            img: 'assets/project13.png',
            owner: 'مصنع جنرال',
            role: 'مقاول باطن',
            location: 'الدمام'
        },
        {
            id: 'project-pnu-hvac',
            category: 'educational',
            badge: 'تعليمي / حكومي',
            value: '300,000 ريال',
            title: 'أعمال التكييف بمبنى 14 جامعة الأميرة نورة',
            meta: 'المالك: الجامعة • الصفة: مقاول باطن',
            img: 'assets/project14.png',
            owner: 'الجامعة',
            role: 'مقاول باطن',
            location: 'الرياض'
        },
        {
            id: 'project-alrabie-factory',
            category: 'industrial_logistics',
            badge: 'صناعي',
            value: '480,000 ريال',
            title: 'مصنع الربيع (أعمال التكييف)',
            meta: 'المالك: خاص • الصفة: مقاول باطن',
            img: 'assets/project14.png',
            owner: 'خاص',
            role: 'مقاول باطن',
            location: ''
        }
    ];


    /* --- MOBILE MENU DRAWER --- */
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close side menu drawer on link select
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }


    /* --- STICKY HEADER & SCROLL PROGRESS --- */
    const header = document.getElementById('mainHeader');
    const scrollProgress = document.getElementById('scrollProgress');
    const backToTopBtn = document.getElementById('backToTopBtn');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;

        // Sticky Header styling transitions
        if (scrollTop > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scroll progress indicator width updates
        if (scrollProgress && totalHeight > 0) {
            const scrolledPercentage = (scrollTop / totalHeight) * 100;
            scrollProgress.style.width = scrolledPercentage + '%';
        }

        // Back to top button visibility threshold trigger
        if (backToTopBtn) {
            if (scrollTop > 500) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


    /* --- SCROLLSPY (ACTIVE LINK ON SCROLL) --- */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');

    function activateScrollSpy() {
        const scrollPosition = window.scrollY + 180; //Offset for sticky bar header

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    window.addEventListener('scroll', activateScrollSpy);


    /* --- GSAP ANIMATION SYSTEM --- */
    // Register GSAP ScrollTrigger Plugin
    gsap.registerPlugin(ScrollTrigger);

    // Scroll Entrance Animations
    const entranceElements = document.querySelectorAll('.animate-up, .animate-left, .animate-right');
    entranceElements.forEach(el => {
        let xVal = 0;
        let yVal = 0;

        if (el.classList.contains('animate-up')) {
            yVal = 40;
        } else if (el.classList.contains('animate-left')) {
            xVal = 45;
        } else if (el.classList.contains('animate-right')) {
            xVal = -45;
        }

        gsap.fromTo(el,
            {
                opacity: 0,
                x: xVal,
                y: yVal
            },
            {
                opacity: 1,
                x: 0,
                y: 0,
                duration: 0.85,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 90%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });

    // Counting Stats Animation
    const counterNumbers = document.querySelectorAll('.stat-big-num');
    counterNumbers.forEach(stat => {
        const targetVal = parseInt(stat.getAttribute('data-target'), 10);
        const suffixVal = stat.getAttribute('data-suffix') || '';
        const obj = { value: 0 };

        gsap.to(obj, {
            value: targetVal,
            duration: 2.2,
            ease: 'power1.out',
            scrollTrigger: {
                trigger: stat,
                start: 'top 95%',
                toggleActions: 'play none none none'
            },
            onUpdate: () => {
                stat.textContent = Math.floor(obj.value) + suffixVal;
            },
            onComplete: () => {
                stat.textContent = targetVal + suffixVal;
            }
        });
    });


    /* --- SERVICES EXPLORER NAVIGATION INTERACTIVE LOGIC --- */
    const catTabButtons = document.querySelectorAll('.cat-tab-btn');
    const serviceListItems = document.querySelectorAll('.service-list-item');

    // Switch Category Tabs
    catTabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Deactivate other tabs
            catTabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const targetCategory = btn.getAttribute('data-category');

            // Switch active sub list
            const subLists = document.querySelectorAll('.services-sub-list');
            subLists.forEach(list => {
                list.classList.remove('active');
            });

            const activeList = document.getElementById(`list-${targetCategory}`);
            if (activeList) {
                activeList.classList.add('active');

                // Automatically select first service item in the newly active category list
                const firstItem = activeList.querySelector('.service-list-item');
                if (firstItem) {
                    firstItem.click();
                }
            }
        });
    });

    // Switch Service Item Display Content
    serviceListItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active status from all service list items
            serviceListItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const serviceKey = item.getAttribute('data-service');
            const data = servicesData[serviceKey];

            if (data) {
                const displayPanel = document.querySelector('.explorer-display-panel');

                // Kill ongoing animations
                gsap.killTweensOf(displayPanel);

                // Smooth GSAP transition out, update content, then transition in
                gsap.to(displayPanel, {
                    opacity: 0.1,
                    y: 8,
                    duration: 0.15,
                    onComplete: () => {
                        document.getElementById('serviceDetailCat').textContent = data.cat;
                        document.getElementById('serviceDetailIdx').textContent = data.idx;
                        document.getElementById('serviceDetailTitle').textContent = data.title;
                        document.getElementById('serviceDetailDesc').textContent = data.desc;
                        document.getElementById('serviceDetailImg').setAttribute('src', data.img);
                        document.getElementById('serviceDetailImg').setAttribute('alt', data.title);

                        // Update pills
                        const pillsContainer = displayPanel.querySelector('.display-technical-labels');
                        pillsContainer.innerHTML = '';
                        data.pills.forEach(pillText => {
                            const pill = document.createElement('span');
                            pill.className = 'tech-item-pill';
                            pill.textContent = pillText;
                            pillsContainer.appendChild(pill);
                        });

                        gsap.to(displayPanel, {
                            opacity: 1,
                            y: 0,
                            duration: 0.35,
                            ease: 'power2.out'
                        });
                    }
                });
            }
        });
    });


    /* --- MOBILE ACCORDIONS TOGGLE LOGIC --- */
    const mobileAccHeaders = document.querySelectorAll('.mobile-accordion-header');

    mobileAccHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const accordionGroup = header.parentElement;
            const contentPanel = accordionGroup.querySelector('.mobile-accordion-content');
            const icon = header.querySelector('i');

            // Toggle active status
            const isActive = contentPanel.classList.toggle('active');

            if (isActive) {
                icon.style.transform = 'rotate(180deg)';
                contentPanel.style.maxHeight = '1000px';
                contentPanel.style.padding = '20px';
            } else {
                icon.style.transform = 'rotate(0deg)';
                contentPanel.style.maxHeight = '0';
                contentPanel.style.padding = '0 20px';
            }
        });
    });


    /* --- SECTORS EXPLORER LOGIC --- */
    const sectorNavItems = document.querySelectorAll('.sector-nav-item');

    sectorNavItems.forEach(item => {
        item.addEventListener('click', () => {
            sectorNavItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const sectorKey = item.getAttribute('data-sector');
            const data = sectorsData[sectorKey];

            if (data) {
                const detailsPanel = document.querySelector('.sectors-details-panel');

                detailsPanel.style.opacity = '0.3';
                detailsPanel.style.transform = 'scale(0.98)';

                setTimeout(() => {
                    document.getElementById('sectorTechLabel').textContent = data.idx;
                    document.getElementById('sectorTitle').textContent = data.title;
                    document.getElementById('sectorDesc').textContent = data.desc;
                    document.getElementById('sectorImg').setAttribute('src', data.img);
                    document.getElementById('sectorImg').setAttribute('alt', data.title);

                    detailsPanel.style.opacity = '1';
                    detailsPanel.style.transform = 'scale(1)';
                }, 250);
            }
        });
    });
    /* --- DYNAMIC PROJECTS RENDERING --- */
    const projectsGallery = document.querySelector('.projects-asymmetric-gallery');

    // Project Details Modal Elements
    const projectModal = document.getElementById('projectModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalBackdrop = document.getElementById('modalBackdrop');

    function openProjectModal(projectId) {
        const project = projectsData.find(p => p.id === projectId);
        if (!project || !projectModal) return;

        document.getElementById('modalProjectImg').setAttribute('src', project.img);
        document.getElementById('modalProjectImg').setAttribute('alt', project.title);

        let arabicCategory = 'مشاريع كهروميكانيكية';
        if (project.category === 'medical') arabicCategory = 'الرعاية الصحية';
        else if (project.category === 'educational') arabicCategory = 'التعليم';
        else if (project.category === 'governmental') arabicCategory = 'القطاع الحكومي';
        else if (project.category === 'industrial_logistics') arabicCategory = 'الصناعي واللوجستي';
        else if (project.category === 'residential_commercial') arabicCategory = 'السكني والتجاري';

        document.getElementById('modalProjectCategory').textContent = arabicCategory;
        document.getElementById('modalProjectTitle').textContent = project.title;
        document.getElementById('modalProjectOwner').textContent = project.owner || '-';
        document.getElementById('modalProjectRole').textContent = project.role || '-';
        document.getElementById('modalProjectValue').textContent = project.value || '-';

        const locContainer = document.getElementById('modalProjectLocationContainer');
        const locValue = document.getElementById('modalProjectLocation');
        if (project.location) {
            locContainer.style.display = 'flex';
            locValue.textContent = project.location;
        } else {
            locContainer.style.display = 'none';
        }

        document.body.style.overflow = 'hidden'; // Lock background scroll
        projectModal.setAttribute('aria-hidden', 'false');

        // GSAP Modal Open Animation
        gsap.killTweensOf([projectModal, '.modal-backdrop', '.modal-container']);

        projectModal.style.display = 'flex';

        gsap.fromTo(projectModal, { opacity: 0 }, { opacity: 1, duration: 0.3 });
        gsap.fromTo('.modal-backdrop', { opacity: 0 }, { opacity: 1, duration: 0.3 });
        gsap.fromTo('.modal-container',
            { opacity: 0, scale: 0.95, y: 30 },
            { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'back.out(1.2)' }
        );
    }

    function closeProjectModal() {
        if (!projectModal) return;
        projectModal.setAttribute('aria-hidden', 'true');

        // GSAP Modal Close Animation
        gsap.killTweensOf([projectModal, '.modal-backdrop', '.modal-container']);

        gsap.to('.modal-container', {
            opacity: 0,
            scale: 0.95,
            y: 30,
            duration: 0.35,
            ease: 'power2.inOut'
        });
        gsap.to('.modal-backdrop', { opacity: 0, duration: 0.3 });
        gsap.to(projectModal, {
            opacity: 0,
            duration: 0.3,
            onComplete: () => {
                projectModal.style.display = 'none';
                document.body.style.overflow = ''; // Unlock background scroll
            }
        });
    }

    if (modalCloseBtn && modalBackdrop) {
        modalCloseBtn.addEventListener('click', closeProjectModal);
        modalBackdrop.addEventListener('click', closeProjectModal);
    }

    // Close modal on Escape key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && projectModal && projectModal.style.display === 'flex') {
            closeProjectModal();
        }
    });

    if (projectsGallery && typeof projectsData !== 'undefined') {
        projectsGallery.innerHTML = projectsData.map(project => `
            <div class="project-item-wrapper" data-category="${project.category}" data-id="${project.id}">
                <div class="project-architectural-card">
                    <div class="project-img-holder">
                        <img src="${project.img}" alt="${project.title}" loading="lazy">
                        <div class="project-img-darkener"></div>
                    </div>
                    <div class="project-details-overlay">
                        <div class="proj-header">
                            <span class="proj-badge">${project.badge}</span>
                            <span class="proj-value">${project.value}</span>
                        </div>
                        <h3 class="proj-title">${project.title}</h3>
                        <p class="proj-meta">${project.meta}</p>
                    </div>
                    <div class="technical-corners">
                        <span class="tc-1"></span><span class="tc-2"></span>
                        <span class="tc-3"></span><span class="tc-4"></span>
                    </div>
                </div>
            </div>
        `).join('');

        // Bind click events to dynamically rendered cards
        const projectCards = projectsGallery.querySelectorAll('.project-item-wrapper');
        projectCards.forEach(card => {
            card.addEventListener('click', () => {
                const projectId = card.getAttribute('data-id');
                openProjectModal(projectId);
            });
        });
    }

    /* --- PROJECTS PORTFOLIO CATEGORY FILTERS --- */
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterClass = btn.getAttribute('data-filter');
            const projectItems = document.querySelectorAll('.project-item-wrapper');

            projectItems.forEach(item => {
                const category = item.getAttribute('data-category');

                if (filterClass === 'all' || category === filterClass) {
                    item.classList.remove('hide');
                    setTimeout(() => {
                        item.style.transform = 'scale(1)';
                        item.style.opacity = '1';
                    }, 50);
                } else {
                    item.style.transform = 'scale(0.9)';
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.classList.add('hide');
                    }, 400);
                }
            });
        });
    });


    /* --- CONTACT FORM VALIDATION & SUBMISSION --- */
    const contactForm = document.getElementById('contactForm');
    const successAlert = document.getElementById('successAlert');

    if (contactForm && successAlert) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Input Elements
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const phoneInput = document.getElementById('phone');
            const messageInput = document.getElementById('message');

            let formIsValid = true;

            // Name Check
            if (!nameInput.value.trim()) {
                nameInput.closest('.form-input-container').classList.add('error');
                formIsValid = false;
            } else {
                nameInput.closest('.form-input-container').classList.remove('error');
            }

            // Email Check (Regex validation)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim() || !emailRegex.test(emailInput.value)) {
                emailInput.closest('.form-input-container').classList.add('error');
                formIsValid = false;
            } else {
                emailInput.closest('.form-input-container').classList.remove('error');
            }

            // Saudi Phone Check (Starts with 05 or 5 or +9665, total digits 9 or 10)
            const phoneValClean = phoneInput.value.replace(/\s+/g, '');
            const phoneRegex = /^(05|5|\+9665)[0-9]{8}$/;
            if (!phoneInput.value.trim() || !phoneRegex.test(phoneValClean)) {
                phoneInput.closest('.form-input-container').classList.add('error');
                formIsValid = false;
            } else {
                phoneInput.closest('.form-input-container').classList.remove('error');
            }

            // Message Content Check
            if (!messageInput.value.trim()) {
                messageInput.closest('.form-input-container').classList.add('error');
                formIsValid = false;
            } else {
                messageInput.closest('.form-input-container').classList.remove('error');
            }

            if (formIsValid) {
                const submitBtn = document.getElementById('submitBtn');
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'جاري إرسال الطلب... <i class="fa-solid fa-spinner fa-spin"></i>';

                setTimeout(() => {
                    // Hide Form and reveal custom premium success screen overlay
                    contactForm.style.display = 'none';
                    successAlert.classList.add('show');

                    console.log('Form data submitted:', {
                        name: nameInput.value,
                        email: emailInput.value,
                        phone: phoneInput.value,
                        message: messageInput.value
                    });
                }, 1600);
            }
        });
    }

    /* --- CREDENTIALS SECTION LOGIC --- */
    const credentialsData = [
        {
            title: "شهادة السجل التجاري",
            type: "وثيقة رسمية",
            theme: "theme-green",
            issuer: "وزارة التجارة - المملكة العربية السعودية",
            icon: "fa-building-columns",
            pdf: "assets/documents/certificate1.pdf",
            preview: "assets/certificate1.png"
        },
        {
            title: "شهادة تسجيل في ضريبة القيمة المضافة",
            type: "وثيقة رسمية",
            theme: "theme-navy",
            issuer: "هيئة الزكاة والضريبة والجمارك",
            icon: "fa-receipt",
            pdf: "assets/documents/certificate2.pdf",
            preview: "assets/certificate2.png"
        },
        {
            title: "شهادة ISO/IEC 27001:2022",
            subtitle: "نظام إدارة أمن المعلومات (ISMS)",
            type: "شهادة دولية",
            theme: "theme-navy",
            issuer: "Magnitude Management Services Pvt. Ltd.",
            icon: "fa-shield-halved",
            pdf: "assets/documents/certificate3.pdf",
            preview: "assets/certificate3.png"
        },
        {
            title: "شهادة ISO 14001:2015",
            subtitle: "نظام إدارة البيئة (EMS)",
            type: "شهادة دولية",
            theme: "theme-green",
            issuer: "Magnitude Management Services Pvt. Ltd.",
            icon: "fa-leaf",
            pdf: "assets/documents/certificate5.pdf",
            preview: "assets/certificate5.png"
        },
        {
            title: "شهادة ISO 41001:2018",
            subtitle: "نظام إدارة المرافق (FMS)",
            type: "شهادة دولية",
            theme: "theme-gold",
            issuer: "Magnitude Management Services Pvt. Ltd.",
            icon: "fa-toolbox",
            pdf: "assets/documents/certificate4.pdf",
            preview: "assets/certificate4.png"
        },
        {
            title: "شهادة ISO 45001:2018",
            subtitle: "نظام إدارة الصحة والسلامة المهنية",
            type: "شهادة دولية",
            theme: "theme-red",
            issuer: "Magnitude Management Services Pvt. Ltd.",
            icon: "fa-helmet-safety",
            pdf: "assets/documents/certificate6.pdf",
            preview: "assets/certificate6.png"
        },
        {
            title: "شهادة ISO 20000-1:2018",
            subtitle: "نظام إدارة خدمات تقنية المعلومات",
            type: "شهادة دولية",
            theme: "theme-purple",
            issuer: "Magnitude Management Services Pvt. Ltd.",
            icon: "fa-network-wired",
            pdf: "assets/documents/certificate7.pdf",
            preview: "assets/certificate7.png"
        },
        {
            title: "شهادة ISO 20000-1:2018",
            subtitle: "نظام إدارة خدمات تقنية المعلومات",
            type: "شهادة دولية",
            theme: "theme-purple",
            issuer: "Magnitude Management Services Pvt. Ltd.",
            icon: "fa-network-wired",
            pdf: "assets/documents/certificate8.pdf",
            preview: "assets/certificate8.png"
        }
    ];

    const credentialsWrapper = document.getElementById('credentialsWrapper');
    if (credentialsWrapper) {
        credentialsWrapper.innerHTML = credentialsData.map(doc => {
            const subtitleHtml = doc.subtitle ? `<h5>${doc.subtitle}</h5>` : '';

            // Choose between Image preview and CSS mockup preview
            const previewHtml = doc.preview ? `
                <div class="cert-preview-image-container">
                    <img src="${doc.preview}" alt="${doc.title}" class="cert-preview-img">
                </div>
            ` : `
                <!-- Framed Mini-Document Preview (Pure CSS) -->
                <div class="cert-preview-frame ${doc.theme}">
                    <div class="cert-preview-header">
                        <i class="fa-solid ${doc.icon}"></i>
                        <span>EIB OFFICIAL REGISTER</span>
                    </div>
                    <div class="cert-preview-body">
                        <h4>${doc.title}</h4>
                        ${subtitleHtml}
                        <p>المملكة العربية السعودية<br>شركة إيليت إنتيغريتد بيزنس</p>
                    </div>
                    <div class="cert-preview-footer">
                        <div class="cert-preview-signature">
                            <span class="sig-title">AUTHORIZED SIGNATURE</span>
                            <span class="sig-line">EIB Management</span>
                        </div>
                        <div class="cert-preview-seal">
                            <i class="fa-solid fa-ribbon"></i>
                        </div>
                        <div class="cert-preview-qr">
                            <i class="fa-solid fa-qrcode"></i>
                        </div>
                    </div>
                </div>
            `;

            return `
                <div class="swiper-slide">
                    <div class="cert-card-container">
                        ${previewHtml}

                        <!-- Action Button -->
                        <div class="cert-actions-wrapper">
                            <a href="${doc.pdf}" target="_blank" rel="noopener" class="cert-btn cert-btn-primary">
                                عرض الوثيقة الأصلية <i class="fa-solid fa-arrow-up-right-from-square"></i>
                            </a>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // Initialize Swiper after injecting slides
        const credentialsSwiper = new Swiper('.credentials-swiper', {
            loop: false,
            rtl: true,
            slidesPerView: 1,
            spaceBetween: 24,
            grabCursor: true,
            navigation: {
                nextEl: '.swiper-button-next-cred',
                prevEl: '.swiper-button-prev-cred',
            },
            pagination: {
                el: '.swiper-pagination-cred',
                clickable: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                    spaceBetween: 24,
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 32,
                }
            }
        });

        // Trigger Swiper update to make sure rendering dimensions are correct
        setTimeout(() => {
            credentialsSwiper.update();
        }, 100);
    }

});


/* ====================================================================
   HORIZONTAL FILTER NAVIGATION SLIDERS
   Controls horizontal scrolling and arrow states for Sectors and Projects.
   ==================================================================== */

function setupFilterSlider(wrapperSelector, prevBtnId, nextBtnId, scrollStep = 200) {
    const wrapper = document.querySelector(wrapperSelector);
    if (!wrapper) return;

    const track = wrapper.querySelector('.filter-nav-track');
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);

    if (!track || !prevBtn || !nextBtn) return;

    // Scroll helper
    function scroll(direction) {
        const amount = direction === 'next' ? -scrollStep : scrollStep;
        track.scrollBy({ left: amount, behavior: 'smooth' });
    }

    prevBtn.addEventListener('click', () => scroll('prev'));
    nextBtn.addEventListener('click', () => scroll('next'));

    // Update disabled state based on scroll position
    function updateState() {
        const sl = track.scrollLeft;
        const maxScroll = track.scrollWidth - track.clientWidth;
        const threshold = 5;

        // If all items fit on screen with no overflow:
        if (maxScroll <= threshold) {
            prevBtn.classList.add('is-disabled');
            nextBtn.classList.add('is-disabled');
            return;
        }

        // In RTL mode, scrollLeft is 0 at start (right) and negative going left towards end
        const absSL = Math.abs(sl);

        const atStart = absSL <= threshold;
        const atEnd = absSL >= maxScroll - threshold;

        prevBtn.classList.toggle('is-disabled', atStart);
        nextBtn.classList.toggle('is-disabled', atEnd);
    }

    // Auto scroll active filter into view
    track.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-filter], [data-sector]');
        if (btn) {
            requestAnimationFrame(() => {
                const trackRect = track.getBoundingClientRect();
                const btnRect = btn.getBoundingClientRect();
                if (btnRect.right > trackRect.right) {
                    track.scrollBy({ left: btnRect.right - trackRect.right + 20, behavior: 'smooth' });
                } else if (btnRect.left < trackRect.left) {
                    track.scrollBy({ left: btnRect.left - trackRect.left - 20, behavior: 'smooth' });
                }
            });
        }
    });

    track.addEventListener('scroll', updateState);
    window.addEventListener('resize', updateState);
    window.addEventListener('load', updateState);

    updateState();
    setTimeout(updateState, 150);
    setTimeout(updateState, 500);
}

// Initialize on DOM ready
function initFilterSliders() {
    setupFilterSlider('.sectors-nav-slider-wrapper', 'sectorScrollPrev', 'sectorScrollNext', 180);
    setupFilterSlider('.projects-filter-slider-wrapper', 'projectScrollPrev', 'projectScrollNext', 200);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFilterSliders);
} else {
    initFilterSliders();
}
