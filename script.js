/* ==========================================================================
   EIB - ELITE INTEGRATED BUSINESS Brand Interactions
   Features: Services Explorer, Sectors Explorer, Dynamic Counters,
   Portfolio Filter, Smooth ScrollSpy, Entrance Animations & Validation.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // Register GSAP ScrollTrigger plugin (GSAP is loaded via CDN before this script)
    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
    }

    /* --- SERVICES DATA --- */
    const servicesData = {
        'general-contract': {
            cat: 'المقاولات والإنشاءات',
            catEn: 'General Contracting',
            idx: '01',
            title: 'المقاولات العامة',
            titleEn: 'General Contracting Solutions',
            desc: 'نقدم حلول مقاولات متكاملة تبدأ من دراسة المشروع والتخطيط وحتى التنفيذ والتسليم، مع إدارة فعالة للوقت والتكلفة والجودة والتنسيق بين مختلف التخصصات.',
            descEn: 'Comprehensive contracting solutions from project feasibility study and planning to execution and final handover, with effective time, cost, quality, and multi-disciplinary management.',
            img: 'assets/services/general-contract/service_general.webp',
            pills: ['إدارة كاملة', 'BIM COORDINATION', 'تحكم بالوقت والتكلفة'],
            pillsEn: ['Turnkey Management', 'BIM Coordination', 'Cost & Schedule Control']
        },
        'civil-const': {
            cat: 'المقاولات والإنشاءات',
            catEn: 'General Contracting',
            idx: '02',
            title: 'الأعمال المدنية والإنشائية',
            titleEn: 'Civil & Structural Works',
            desc: 'تنفيذ أعمال الخرسانة المسلحة والهياكل والمباني والأعمال المدنية المرتبطة بالمشروع، وفق المخططات والمواصفات المعتمدة ومتطلبات الجودة والسلامة.',
            descEn: 'Execution of reinforced concrete structures, steel skeletons, building superstructures, and civil works in strict compliance with approved engineering drawings and the Saudi Building Code.',
            img: 'assets/services/general-contract/service_civil.webp',
            pills: ['أعمال خرسانية', 'هياكل معدنية', 'كود البناء السعودي'],
            pillsEn: ['Reinforced Concrete', 'Steel Structures', 'Saudi Building Code']
        },
        'infra-const': {
            cat: 'المقاولات والإنشاءات',
            catEn: 'General Contracting',
            idx: '03',
            title: 'أعمال البنية التحتية',
            titleEn: 'Infrastructure Engineering',
            desc: 'تنفيذ شبكات المياه والصرف والخدمات والطرق والأعمال المدنية الخارجية والمرافق المرتبطة بالمشروعات والتطوير العمراني.',
            descEn: 'Execution of water and sewage networks, utility trunks, road grading, external civil works, and public infrastructure supporting urban development.',
            img: 'assets/services/general-contract/infrastructure.webp',
            pills: ['شبكات مياه وصرف', 'تأسيس طرق', 'مرافق عامة'],
            pillsEn: ['Water & Sewer Trunks', 'Road Construction', 'Public Utilities']
        },
        'mep-coordination': {
            cat: 'الأعمال الكهروميكانيكية',
            catEn: 'MEP Engineering',
            idx: '04',
            title: 'الأعمال الكهروميكانيكية MEP',
            titleEn: 'Integrated MEP Systems',
            desc: 'تنفيذ وتنسيق الأنظمة الكهربائية والميكانيكية والسباكة ضمن منظومة متكاملة تضمن كفاءة التشغيل وسهولة الصيانة وجودة التنفيذ.',
            descEn: 'Complete execution and coordination of mechanical, electrical, and plumbing systems within an integrated engineering framework for operational reliability and ease of maintenance.',
            img: 'assets/services/MEP-services/service_mep.webp',
            pills: ['أنظمة متكاملة', 'مخططات تنسيقية', 'BIM MODELING'],
            pillsEn: ['Integrated Systems', 'Combined Shop Drawings', 'BIM Modeling']
        },
        'electrical-works': {
            cat: 'الأعمال الكهروميكانيكية',
            catEn: 'MEP Engineering',
            idx: '05',
            title: 'الأعمال الكهربائية',
            titleEn: 'Electrical & Power Systems',
            desc: 'تنفيذ أنظمة القوى والتوزيع والإنارة واللوحات الكهربائية وتمديدات الكابلات والأنظمة المساندة وفق المتطلبات الفنية للمشروع.',
            descEn: 'Installation of high/low voltage power distribution networks, main switchboards, cabling, smart architectural lighting, and auxiliary power systems.',
            img: 'assets/services/MEP-services/service_electric.webp',
            pills: ['لوحات تحكم وقوى', 'شبكات توزيع كهربائي', 'أنظمة إنارة ذكية'],
            pillsEn: ['Power & Control Panels', 'Distribution Grids', 'Smart Lighting']
        },
        'hvac-works': {
            cat: 'الأعمال الكهروميكانيكية',
            catEn: 'MEP Engineering',
            idx: '06',
            title: 'أعمال التكييف والتهوية HVAC',
            titleEn: 'HVAC & Ventilation Systems',
            desc: 'تصميم وتنفيذ وتركيب أنظمة التكييف المركزي والتهوية والدكت ووحدات التبريد بما يحقق الراحة الحرارية وكفاءة التشغيل.',
            descEn: 'Design, supply, and installation of central HVAC systems, chillers, ductwork, air handling units, and emergency ventilation to ensure indoor air quality and energy efficiency.',
            img: 'assets/services/MEP-services/service_hvac.webp',
            pills: ['تكييف مركزي Chillers', 'تمديد دكت صاج', 'وحدات معالجة الهواء'],
            pillsEn: ['Central Chillers', 'Ductwork Fabrication', 'Air Handling Units']
        },
        'plumbing-works': {
            cat: 'الأعمال الكهروميكانيكية',
            catEn: 'MEP Engineering',
            idx: '07',
            title: 'السباكة وشبكات المياه',
            titleEn: 'Plumbing & Water Supply',
            desc: 'تنفيذ شبكات تغذية المياه والصرف الصحي والمضخات والخزانات والتمديدات الصحية بكفاءة واعتمادية عالية.',
            descEn: 'High-reliability execution of domestic water supply networks, sanitary drainage, booster pump sets, storage tanks, and sanitary fixtures.',
            img: 'assets/services/MEP-services/service_plumbing.webp',
            pills: ['مضخات وخزانات', 'شبكات تغذية وصرف', 'اعتمادية تشغيلية عالية'],
            pillsEn: ['Booster Pumps & Tanks', 'Supply & Drainage', 'High Reliability']
        },
        'fire-fighting': {
            cat: 'الأعمال الكهروميكانيكية',
            catEn: 'MEP Engineering',
            idx: '08',
            title: 'أنظمة مكافحة الحريق',
            titleEn: 'Fire Protection & Fighting Systems',
            desc: 'تنفيذ شبكات الرش الآلي، مضخات الحريق، الهوزريل والأنظمة المرتبطة بالحماية من الحريق وفق متطلبات المشروع والاشتراطات المعتمدة والـ NFPA.',
            descEn: 'Execution of automatic sprinkler networks, certified fire pump sets, hose reels, and clean agent fire suppression complying with Civil Defense and NFPA standards.',
            img: 'assets/services/MEP-services/service_fire.webp',
            pills: ['رشاشات مياه آلية', 'مضخات حريق معتمدة', 'كود الدفاع المدني'],
            pillsEn: ['Fire Sprinklers', 'Certified Fire Pumps', 'NFPA & Civil Defense']
        },
        'interior-finishes': {
            cat: 'التشطيبات',
            catEn: 'Finishes & Fit-Out',
            idx: '09',
            title: 'التشطيبات الداخلية',
            titleEn: 'Premium Interior Fit-Out',
            desc: 'تنفيذ أعمال الجبس والدهانات والأرضيات والأسقف والديكورات والأعمال الخشبية والإضاءة والتفاصيل الداخلية بمستوى عالٍ من الجودة والفخامة.',
            descEn: 'High-end interior finishing covering gypsum false ceilings, luxury flooring, decorative painting, joinery, wall paneling, and architectural lighting fit-out.',
            img: 'assets/services/finishes-and-fit-out/service_interior.webp',
            pills: ['فخامة وجودة', 'ديكورات جبسية وخشبية', 'إضاءات فنية مدروسة'],
            pillsEn: ['Luxury Craftsmanship', 'Gypsum & Joinery', 'Architectural Lighting']
        },
        'exterior-finishes': {
            cat: 'التشطيبات',
            catEn: 'Finishes & Fit-Out',
            idx: '10',
            title: 'التشطيبات الخارجية والواجهات',
            titleEn: 'Exterior Facades & Cladding',
            desc: 'تنفيذ واجهات الحجر والكلادينج والزجاج والدهانات الخارجية والعزل والتفاصيل المعمارية لإبراز هوية المبنى وتحسين أدائه ومظهره.',
            descEn: 'Installation of natural stone facades, aluminum composite cladding, curtain wall glazing, exterior insulation, and architectural envelope features.',
            img: 'assets/services/finishes-and-fit-out/service_exterior.webp',
            pills: ['تركيب واجهات حجر', 'تغطية كلادينج وزجاج', 'عزل حراري ورطوبة'],
            pillsEn: ['Natural Stone Facades', 'Curtain Wall & Cladding', 'Thermal & Moisture Barrier']
        },
        'project-mgmt': {
            cat: 'الإدارة والخدمات المتخصصة',
            catEn: 'Management & Specialty Services',
            idx: '11',
            title: 'إدارة المشاريع',
            titleEn: 'Project Management & Oversight',
            desc: 'إدارة متكاملة تشمل التخطيط والجدولة والتنسيق والمتابعة وضبط التكلفة والتقارير ومراقبة الإنجاز حتى التسليم النهائي.',
            descEn: 'End-to-end project management encompassing master scheduling, cost control, site supervision, risk management, and formal handover.',
            img: 'assets/services/management-and-specialty/service_mgmt.webp',
            pills: ['تخطيط وجدولة زمنية', 'مراقبة ميزانية وتكاليف', 'إشراف ومطابقة فنية'],
            pillsEn: ['Scheduling & Planning', 'Budget & Cost Control', 'Technical Supervision']
        },
        'supply-chain': {
            cat: 'الإدارة والخدمات المتخصصة',
            catEn: 'Management & Specialty Services',
            idx: '12',
            title: 'المشتريات وسلاسل الإمداد',
            titleEn: 'Procurement & Supply Chain Management',
            desc: 'إدارة عمليات توريد المواد والمعدات، وتأهيل الموردين، ومتابعة الاعتمادات والتسليم لضمان استمرارية المشروع وتقليل مخاطر التأخير.',
            descEn: 'Comprehensive management of material procurement, vendor qualification, submittals, and site logistics to maintain continuous project momentum.',
            img: 'assets/services/management-and-specialty/service_supply.webp',
            pills: ['توريد خامات هندسية', 'تأهيل وفحص الموردين', 'إمدادات مستمرة آمنة'],
            pillsEn: ['Engineering Materials', 'Vendor Prequalification', 'Streamlined Logistics']
        },
        'qa-qc': {
            cat: 'الإدارة والخدمات المتخصصة',
            catEn: 'Management & Specialty Services',
            idx: '13',
            title: 'الجودة وضبط الجودة QA/QC',
            titleEn: 'Quality Assurance & Quality Control',
            desc: 'تطبيق خطط الجودة والفحوصات والتوثيق ومتابعة الأعمال والمواد لضمان مطابقتها للمخططات والمواصفات ومتطلبات العميل.',
            descEn: 'Implementation of rigorous quality control plans, field inspections, material testing, and engineering submittals to guarantee 100% specification compliance.',
            img: 'assets/services/management-and-specialty/service_qaqc.webp',
            pills: ['أكواد جودة صارمة', 'فحوصات معملية وموقعية', 'توثيق هندسي شامل'],
            pillsEn: ['Strict Quality Standards', 'Lab & Field Inspections', 'Comprehensive Records']
        },
        'hse-management': {
            cat: 'الإدارة والخدمات المتخصصة',
            catEn: 'Management & Specialty Services',
            idx: '14',
            title: 'الصحة والسلامة والبيئة HSE',
            titleEn: 'Health, Safety & Environment (HSE)',
            desc: 'إدارة مخاطر مواقع العمل وتطبيق إجراءات السلامة والوقاية لحماية العاملين والممتلكات ودعم بيئة عمل آمنة ومنظمة.',
            descEn: 'Site hazard evaluation, environmental compliance, safety inspections, and continuous workforce training to maintain a secure, zero-accident environment.',
            img: 'assets/services/management-and-specialty/service_hse.webp',
            pills: ['صفر حوادث', 'معدات حماية شخصية', 'تدريب مستمر للعمالة'],
            pillsEn: ['Zero Accident Target', 'PPE & Site Protocols', 'Continuous HSE Training']
        },
        'operation-maintenance': {
            cat: 'الإدارة والخدمات المتخصصة',
            catEn: 'Management & Specialty Services',
            idx: '15',
            title: 'الصيانة والتشغيل',
            titleEn: 'Operations & Maintenance (O&M)',
            desc: 'تقديم خدمات الصيانة الوقائية والتصحيحية والتشغيل للأنظمة والمرافق بما يساعد على استمرارية الأداء وإطالة العمر التشغيلي للأصول.',
            descEn: 'Preventive and corrective maintenance services for electromechanical assets, facilities, and utilities to maximize operational efficiency and asset lifespan.',
            img: 'assets/services/management-and-specialty/maintenance_and_operation.webp',
            pills: ['صيانة وقائية دورية', 'تشغيل مرافق هندسية', 'استجابة سريعة للأعطال'],
            pillsEn: ['Preventive Maintenance', 'Facility Operations', 'Rapid Emergency Response']
        },
        'value-eng': {
            cat: 'الإدارة والخدمات المتخصصة',
            catEn: 'Management & Specialty Services',
            idx: '16',
            title: 'الهندسة القيمية',
            titleEn: 'Value Engineering',
            desc: 'دراسة الحلول الفنية والبدائل التي تساعد على خفض التكلفة وتحسين الكفاءة دون التأثير على الجودة أو متطلبات الأداء الأساسية للمشروع.',
            descEn: 'Evaluating technical alternatives and material substitutions to optimize construction budgets and enhance operational efficiency without compromising performance or design intent.',
            img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fitw=png0&h=800&q=80',
            pills: ['بدائل ذكية فعالة', 'تخفيض التكلفة الإنشائية', 'استدامة ورفع كفاءة'],
            pillsEn: ['Smart Material Alternatives', 'Construction Cost Savings', 'Long-term Sustainability']
        },
        'bridge-construction': {
            cat: 'الجسور',
            catEn: 'Bridge Engineering',
            idx: '17',
            title: 'تنفيذ الجسور الخرسانية والمعدنية',
            titleEn: 'Concrete & Steel Bridge Construction',
            desc: 'إنشاء وتشييد الجسور بمختلف الهياكل الخرسانية مسبقة الصب أو المصبوبة في الموقع، والجسور المعدنية ذات الكفاءة الإنشائية العالية.',
            descEn: 'Construction of precast and cast-in-place concrete bridges, composite bridge decks, and high-capacity steel structural bridges.',
            img: 'assets/services/bridges/service_bridges1.webp',
            pills: ['جسور خرسانية', 'هياكل معدنية', 'صب في الموقع', 'مسبقة الصنع'],
            pillsEn: ['Concrete Bridges', 'Steel Superstructures', 'Cast-in-Place', 'Precast Beams']
        },
        'bridge-foundations': {
            cat: 'الجسور',
            catEn: 'Bridge Engineering',
            idx: '18',
            title: 'أعمال الأساسات والخوازيق والقواعد والركائز',
            titleEn: 'Bridge Foundations & Piling',
            desc: 'حفر وتنفيذ الأساسات العميقة والخوازيق (Piles) والقواعد البيتونية وركائز الجسور لضمان استقرار الهياكل ونقل الأحمال بأمان.',
            descEn: 'Execution of deep foundations, large-diameter drilled shaft piles, heavy pile caps, and reinforced concrete bridge piers for stable load transfer.',
            img: 'assets/services/bridges/service_bridges2.webp',
            pills: ['أساسات عميقة', 'خوازيق الجسور', 'قواعد خرسانية', 'ركائز دعم'],
            pillsEn: ['Deep Foundations', 'Drilled Shaft Piles', 'Heavy Concrete Caps', 'Bridge Piers']
        },
        'bridge-girders': {
            cat: 'الجسور',
            catEn: 'Bridge Engineering',
            idx: '19',
            title: 'تنفيذ الكمرات والبلاطات وأجزاء الهيكل الحامل',
            titleEn: 'Prestressed Girders & Deck Slabs',
            desc: 'تركيب الكمرات (Girders) الحاملة بمختلف الأوزان والفتحات، وتنفيذ بلاطات الأسطح لربط أجزاء الجسر الإنشائية.',
            descEn: 'Erection of heavy prestressed concrete girders, steel box girders, and reinforced concrete deck slabs across long span bridge structures.',
            img: 'assets/services/bridges/service_bridges3.webp',
            pills: ['كمرات رئيسية', 'بلاطات إنشائية', 'ربط الهياكل', 'توزيع الأحمال'],
            pillsEn: ['Prestressed Girders', 'Structural Deck Slabs', 'Span Erection', 'Load Distribution']
        },
        'bridge-finishes': {
            cat: 'الجسور',
            catEn: 'Bridge Engineering',
            idx: '20',
            title: 'أعمال الحواجز والتمددات والعزل والتشطيبات',
            titleEn: 'Expansion Joints & Bridge Accessories',
            desc: 'تركيب فواصل التمدد المرنة، وحواجز الحماية الجانبية، وعزل الأسطح لمنع تسرب المياه، وتجهيز أعمال الرصف والإنهاء.',
            descEn: 'Installation of flexible expansion joints, concrete/steel safety crash barriers, bridge deck waterproofing membranes, and asphalt paving.',
            img: 'assets/services/bridges/service_bridges4.webp',
            pills: ['فواصل تمدد', 'حواجز سلامة', 'عزل رطوبة', 'رصف إسفلت'],
            pillsEn: ['Expansion Joints', 'Crash Barriers', 'Deck Waterproofing', 'Asphalt Paving']
        },
        'bridge-coordination': {
            cat: 'الجسور',
            catEn: 'Bridge Engineering',
            idx: '21',
            title: 'تنسيق الأعمال المدنية والكهروميكانيكية المرتبطة',
            titleEn: 'Bridge MEP & Lighting Coordination',
            desc: 'تكامل المسارات المدنية مع الأنظمة الكهربائية والإضاءة وشبكات تصريف مياه الأمطار وتمديد الخدمات الخاصة بالجسر.',
            descEn: 'Seamless integration of bridge deck stormwater drainage, high-mast roadway lighting conduits, and utility crossings into structural elements.',
            img: 'assets/services/bridges/service_bridges5.webp',
            pills: ['تنسيق الخدمات', 'إنارة الجسور', 'تصريف مياه', 'أنظمة ذكية'],
            pillsEn: ['Utility Crossings', 'Roadway Lighting', 'Deck Drainage', 'Smart Monitoring']
        },
        'bridge-management': {
            cat: 'الجسور',
            catEn: 'Bridge Engineering',
            idx: '22',
            title: 'إدارة التنفيذ والجدول الزمني والجودة والسلامة',
            titleEn: 'Bridge Erection & Safety Oversight',
            desc: 'إشراف كامل على مراحل التنفيذ وفق المعايير العالمية لضمان سلامة موقع العمل والتزامًا بالجودة المحددة والجدول الزمني.',
            descEn: 'Full engineering management, heavy lifting safety oversight, quality assurance, and timeline adherence for high-elevation bridge construction.',
            img: 'assets/services/bridges/service_bridges6.webp',
            pills: ['إدارة الجودة', 'جدول زمني', 'صحة وسلامة', 'إشراف هندسي'],
            pillsEn: ['Quality Assurance', 'Master Schedule', 'Heavy Lifting Safety', 'Engineering Supervision']
        },
        'bridge-maintenance': {
            cat: 'الجسور',
            catEn: 'Bridge Engineering',
            idx: '23',
            title: 'أعمال التأهيل والصيانة ورفع الكفاءة عند الحاجة',
            titleEn: 'Bridge Inspection & Structural Rehabilitation',
            desc: 'فحص دوري لهياكل الجسور، ومعالجة شروخ الخرسانة، وصيانة فواصل التمدد لرفع الكفاءة التشغيلية وضمان السلامة العامة.',
            descEn: 'Structural condition assessment, concrete crack injection repair, elastomeric bearing pad replacement, and bridge deck rehabilitation.',
            img: 'assets/services/bridges/service_bridges7.webp',
            pills: ['صيانة جسور', 'تأهيل إنشائي', 'حقن خرسانة', 'رفع الكفاءة'],
            pillsEn: ['Bridge Inspection', 'Structural Grouting', 'Bearing Pad Service', 'Load Capacity Enhancement']
        },
        'tunnel-excavation': {
            cat: 'أعمال الأنفاق',
            catEn: 'Tunnel Engineering',
            idx: '24',
            title: 'الحفر والقطع والتدعيم المؤقت والدائم',
            titleEn: 'Tunnel Excavation & Ground Support',
            desc: 'تنفيذ أعمال الحفر المتخصص للأنفاق باستخدام آلات الحفر والدعم المؤقت بجدران التدعيم، مع التثبيت الدائم لطبقات الصخور والتربة.',
            descEn: 'Specialized tunnel excavation, rock bolting, lattice girder installation, shotcrete application, and permanent soil stabilization.',
            img: 'assets/services/tunnels/service_tunnels1.webp',
            pills: ['حفر أنفاق', 'تدعيم صخري', 'شوتكريت Shotcrete', 'تثبيت التربة'],
            pillsEn: ['Tunnel Boring/Excavation', 'Rock Bolting', 'Fiber Shotcrete', 'Soil Stabilization']
        },
        'tunnel-lining': {
            cat: 'أعمال الأنفاق',
            catEn: 'Tunnel Engineering',
            idx: '25',
            title: 'تنفيذ الهياكل والبطانات الخرسانية',
            titleEn: 'Concrete Tunnel Lining',
            desc: 'إنشاء بطانة النفق الخرسانية الدائمة لحماية الهيكل الداخلي وضمان استقراره الإنشائي ضد الضغوط الخارجية المستمرة.',
            descEn: 'Execution of cast-in-place and segmentally lined reinforced concrete tunnel shells to provide long-term structural integrity against overburden pressure.',
            img: 'assets/services/tunnels/service_tunnels2.webp',
            pills: ['بطانة خرسانية', 'خرسانة مسلحة', 'هياكل الأنفاق', 'حماية إنشائية'],
            pillsEn: ['Permanent Lining', 'Reinforced Shell', 'Segmental Lining', 'Structural Protection']
        },
        'tunnel-waterproofing': {
            cat: 'أعمال الأنفاق',
            catEn: 'Tunnel Engineering',
            idx: '26',
            title: 'أعمال العزل والحماية من تسرب المياه',
            titleEn: 'Tunnel Waterproofing & Sealing',
            desc: 'تركيب أغشية العزل المتقدمة لمعالجة تسربات المياه الجوفية وحماية حديد التسليح والأنظمة التشغيلية داخل النفق.',
            descEn: 'Installation of high-density geotextile membranes, waterstops, and chemical injection grouting to mitigate groundwater ingress in tunnel structures.',
            img: 'assets/services/tunnels/service_tunnels3.webp',
            pills: ['عزل مياه', 'مياه جوفية', 'أغشية عزل', 'حقن المياه'],
            pillsEn: ['Waterproofing Membrane', 'Groundwater Control', 'Waterstop Gaskets', 'Injection Grouting']
        },
        'tunnel-drainage': {
            cat: 'أعمال الأنفاق',
            catEn: 'Tunnel Engineering',
            idx: '27',
            title: 'شبكات التصريف داخل الأنفاق',
            titleEn: 'Tunnel Drainage & Pumping Stations',
            desc: 'تنفيذ أنظمة تصريف متكاملة وقنوات تجميع المياه داخل النفق لضمان عدم تراكم السوائل والمحافظة على سلامة حركة السير.',
            descEn: 'Construction of invert drainage channels, continuous slotted drains, and heavy-duty sump pumping stations to prevent roadway flooding.',
            img: 'assets/services/tunnels/service_tunnels4.webp',
            pills: ['تصريف أنفاق', 'قنوات مياه', 'مضخات رفع', 'تجميع السيول'],
            pillsEn: ['Invert Drainage', 'Continuous Channels', 'Submersible Pumps', 'Sump Collection']
        },
        'tunnel-service-chambers': {
            cat: 'أعمال الأنفاق',
            catEn: 'Tunnel Engineering',
            idx: '28',
            title: 'تجهيز الممرات وغرف الخدمات الفنية',
            titleEn: 'Cross-Passages & Technical Niches',
            desc: 'إنشاء ممرات الطوارئ الجانبية وغرف الخدمات التقنية اللازمة لإيواء لوحات التحكم والمولدات ومعدات الطوارئ.',
            descEn: 'Execution of pedestrian emergency cross-passages, transformer niches, electrical substations, and equipment housing within the tunnel alignment.',
            img: 'assets/services/tunnels/service_tunnels5.webp',
            pills: ['غرف خدمات', 'ممرات طوارئ', 'تجهيز فني', 'لوحات تحكم'],
            pillsEn: ['Technical Chambers', 'Emergency Cross-Passages', 'Substation Niches', 'Control Panels']
        },
        'tunnel-systems': {
            cat: 'أعمال الأنفاق',
            catEn: 'Tunnel Engineering',
            idx: '29',
            title: 'التنسيق مع أنظمة الكهرباء والتهوية والإنارة',
            titleEn: 'Tunnel Jet Fan Ventilation & Power Integration',
            desc: 'أعمال الربط وتسهيل تمديدات التهوية الميكانيكية العملاقة والإنارة المخصصة للأنفاق وأنظمة الكشف عن الغاز والحرائق.',
            descEn: 'Infrastructure integration for heavy jet fan mechanical ventilation, continuous tunnel illumination, gas detection, and SCADA control networks.',
            img: 'assets/services/tunnels/service_tunnels6.webp',
            pills: ['تهوية أنفاق', 'توزيع طاقة', 'إنارة الطوارئ', 'تكامل الأنظمة'],
            pillsEn: ['Jet Fan Ventilation', 'Power Distribution', 'Emergency Lighting', 'SCADA Integration']
        },
        'tunnel-safety': {
            cat: 'أعمال الأنفاق',
            catEn: 'Tunnel Engineering',
            idx: '30',
            title: 'أعمال السلامة ومخارج الطوارئ وفق نطاق المشروع',
            titleEn: 'Tunnel Life Safety & Fire Evacuation',
            desc: 'تأسيس أنظمة السلامة والأبواب المقاومة للحريق ومخارج الهروب والتهوية الاضطرارية لحماية مرتادي النفق.',
            descEn: 'Installation of heavy fire-rated escape doors, emergency call stations, smoke extraction control, and life safety evacuation signage.',
            img: 'assets/services/tunnels/service_tunnels7.webp',
            pills: ['مخارج طوارئ', 'سلامة وحماية', 'أبواب حريق', 'خطط إخلاء'],
            pillsEn: ['Emergency Escapes', 'Life Safety Systems', 'Fire-Rated Doors', 'Smoke Extraction']
        },
        'tunnel-maintenance': {
            cat: 'أعمال الأنفاق',
            catEn: 'Tunnel Engineering',
            idx: '31',
            title: 'إعادة التأهيل والصيانة الإنشائية',
            titleEn: 'Tunnel Inspection & Maintenance',
            desc: 'صيانة الهياكل الخرسانية التالفة، فحص شبكات العزل، صيانة أنظمة الصرف والتهوية لضمان استمرارية أمان النفق.',
            descEn: 'Periodic structural lining inspection, concrete spall repair, drainage flushing, and ventilation servicing to ensure continuous tunnel safety.',
            img: 'assets/services/tunnels/service_tunnels1.webp',
            pills: ['صيانة أنفاق', 'تأهيل هياكل', 'حقن خرساني', 'فحص دوري'],
            pillsEn: ['Tunnel Maintenance', 'Structural Grouting', 'Lining Inspection', 'Drainage Flushing']
        },
        'stormwater-piping': {
            cat: 'أعمال تصريف مياه الأمطار',
            catEn: 'Stormwater Drainage',
            idx: '32',
            title: 'تنفيذ خطوط وشبكات تصريف مياه الأمطار',
            titleEn: 'Stormwater Pipeline Networks',
            desc: 'تمديد خطوط الأنابيب بمختلف الأقطار والمواد (مثل خرسانة مسلحة، HDPE) لنقل مياه الأمطار والسيول بكفاءة عالية.',
            descEn: 'Laying of large-diameter reinforced concrete and HDPE pipeline networks for municipal stormwater transmission and flood prevention.',
            img: 'assets/services/stormwater-drainage/service_stormwater1.webp',
            pills: ['أنابيب السيول', 'شبكات صرف', 'مواسير خرسانية', 'خطوط رئيسية'],
            pillsEn: ['Flood Pipelines', 'Drainage Networks', 'Reinforced Concrete Pipes', 'Main Trunk Lines']
        },
        'stormwater-manholes': {
            cat: 'أعمال تصريف مياه الأمطار',
            catEn: 'Stormwater Drainage',
            idx: '33',
            title: 'إنشاء المناهل وغرف التفتيش',
            titleEn: 'Precast Manholes & Junction Chambers',
            desc: 'تنفيذ مناهل خرسانية مسبقة الصنع أو مصبوبة بالموقع لتسهيل أعمال الوصول والصيانة لشبكة التصريف.',
            descEn: 'Construction of precast and cast-in-place reinforced concrete manholes, drop structures, and inspection chambers for network access.',
            img: 'assets/services/stormwater-drainage/service_stormwater2.webp',
            pills: ['مناهل خرسانية', 'غرف تفتيش', 'غرف ربط', 'نقاط صيانة'],
            pillsEn: ['Concrete Manholes', 'Inspection Chambers', 'Junction Structures', 'Maintenance Access']
        },
        'stormwater-catch-basins': {
            cat: 'أعمال تصريف مياه الأمطار',
            catEn: 'Stormwater Drainage',
            idx: '34',
            title: 'تنفيذ مصائد المياه وفتحات التصريف',
            titleEn: 'Catch Basins & Street Gully Inlets',
            desc: 'تركيب مصائد المياه الجانبية والأفقية (Gully Pots) على الطرق والساحات لتجميع المياه السطحية بكفاءة وسرعة.',
            descEn: 'Installation of curb inlet catch basins and heavy-duty road gully pots to rapidly capture surface runoff during rainfall events.',
            img: 'assets/services/stormwater-drainage/service_stormwater3.webp',
            pills: ['مصائد مياه', 'فتحات تصريف', 'حماية الطرق', 'شبكات تجميع'],
            pillsEn: ['Catch Basins', 'Street Gully Inlets', 'Road Protection', 'Runoff Collection']
        },
        'stormwater-culverts': {
            cat: 'أعمال تصريف مياه الأمطار',
            catEn: 'Stormwater Drainage',
            idx: '35',
            title: 'تنفيذ العبارات الصندوقية والأنبوبية',
            titleEn: 'Box & Pipe Culverts',
            desc: 'إنشاء العبارات الصندوقية (Box Culverts) والأنبوبية الكبيرة لتمرير السيول ومجاري المياه أسفل الطرق ومسارات النقل.',
            descEn: 'Construction of single and multi-cell reinforced concrete box culverts underneath transport corridors for high-volume flood discharge.',
            img: 'assets/services/stormwater-drainage/service_stormwater4.webp',
            pills: ['عبارات صندوقية', 'عبارات أنبوبية', 'مجاري السيول', 'أعمال خرسانية'],
            pillsEn: ['Box Culverts', 'Pipe Culverts', 'Torrent Channels', 'Cast Concrete']
        },
        'stormwater-channels': {
            cat: 'أعمال تصريف مياه الأمطار',
            catEn: 'Stormwater Drainage',
            idx: '36',
            title: 'القنوات المفتوحة والمغلقة',
            titleEn: 'Open & Covered Drainage Channels',
            desc: 'حفر وتبطين القنوات المفتوحة بالخرسانة لحماية التربة من الانجراف، أو إنشاء قنوات مغلقة لنقل تدفقات المياه الكبيرة.',
            descEn: 'Excavation and concrete lining of open trapezoidal channels and subterranean covered duct channels for large stormwater flows.',
            img: 'assets/services/stormwater-drainage/service_stormwater5.webp',
            pills: ['قنوات مفتوحة', 'قنوات مغلقة', 'تبطين خرساني', 'توجيه التدفق'],
            pillsEn: ['Open Channels', 'Covered Ducts', 'Concrete Lining', 'Flow Diversion']
        },
        'stormwater-earthworks': {
            cat: 'أعمال تصريف مياه الأمطار',
            catEn: 'Stormwater Drainage',
            idx: '37',
            title: 'أعمال الحفر والردم وإعادة التأهيل',
            titleEn: 'Trenching, Backfilling & Road Asphalt',
            desc: 'أعمال الحفر المخصصة لمد الأنابيب والعبارات، والردم الهندسي المتطابق مع الكود السعودي، وإعادة سفلتة الطرق بعد الانتهاء.',
            descEn: 'Deep trenching, engineered backfilling, base compaction, and road asphalt reinstatement complying with municipal standards.',
            img: 'assets/services/stormwater-drainage/service_stormwater6.webp',
            pills: ['حفر خنادق', 'ردم هندسي', 'سفلتة الطرق', 'دمك التربة'],
            pillsEn: ['Deep Trenching', 'Engineered Backfill', 'Asphalt Reinstatement', 'Soil Compaction']
        },
        'stormwater-connections': {
            cat: 'أعمال تصريف مياه الأمطار',
            catEn: 'Stormwater Drainage',
            idx: '38',
            title: 'ربط الشبكات بنقاط التصريف المعتمدة',
            titleEn: 'Outfall Connections & Discharge Mains',
            desc: 'ربط شبكات تصريف مياه الأمطار المحلية بنقاط المصب النهائية المعتمدة أو الأودية ومجاري الصرف العامة.',
            descEn: 'Connecting municipal stormwater drainage networks to approved natural wadi basins, retention ponds, or main sea outfalls.',
            img: 'assets/services/stormwater-drainage/service_stormwater7.webp',
            pills: ['نقاط المصب', 'ربط الشبكة', 'خطوط ناقلة', 'اعتمادات رسمية'],
            pillsEn: ['Outfall Connections', 'Network Integration', 'Transmission Lines', 'Municipal Approvals']
        },
        'stormwater-erosion-control': {
            cat: 'أعمال تصريف مياه الأمطار',
            catEn: 'Stormwater Drainage',
            idx: '39',
            title: 'أعمال الحماية من الانجراف وتجمع المياه',
            titleEn: 'Erosion Control & Velocity Dissipators',
            desc: 'تنفيذ كتل كسر التدفق (Riprap) والجدران الاستنادية لحماية مجاري التصريف من التآكل وتجنب تجمع المياه العشوائي.',
            descEn: 'Installation of stone riprap slope protection, gabion mattresses, retaining walls, and energy dissipators to prevent soil erosion during flash floods.',
            img: 'assets/services/stormwater-drainage/service_stormwater8.webp',
            pills: ['حماية التربة', 'كسر التدفق', 'جدران استنادية', 'منع تجمع المياه'],
            pillsEn: ['Slope Protection', 'Riprap & Gabions', 'Retaining Walls', 'Erosion Prevention']
        },
        'stormwater-testing': {
            cat: 'أعمال تصريف مياه الأمطار',
            catEn: 'Stormwater Drainage',
            idx: '40',
            title: 'اختبار الشبكات والتحقق من كفاءة التصريف',
            titleEn: 'Hydrostatic Testing & Hydraulic Inspection',
            desc: 'إجراء اختبارات التدفق والتسرب وضغط المياه للتأكد من مطابقة جميع أجزاء الشبكة للمواصفات وكفاءتها التشغيلية.',
            descEn: 'Hydrostatic pressure testing, laser pipeline alignment inspection, and hydraulic flow validation prior to municipal handover.',
            img: 'assets/services/stormwater-drainage/service_stormwater9.webp',
            pills: ['اختبار التدفق', 'مطابقة المواصفات', 'فحص سلامة الأنابيب', 'تشغيل تجريبي'],
            pillsEn: ['Hydrotesting', 'Specification Verification', 'Pipeline CCTV Inspection', 'Commissioning']
        },
        'stormwater-maintenance': {
            cat: 'أعمال تصريف مياه الأمطار',
            catEn: 'Stormwater Drainage',
            idx: '41',
            title: 'الصيانة والتنظيف وإعادة التأهيل',
            titleEn: 'Drainage Cleaning & Pre-Monsoon Maintenance',
            desc: 'إزالة الرواسب والأتربة والنفايات من شبكات وقنوات الصرف والمصائد والمناهل لضمان جاهزيتها الكاملة قبل موسم الأمطار.',
            descEn: 'High-pressure water jetting, desilting of catch basins, channel clearing, and seasonal readiness maintenance before heavy rainfall seasons.',
            img: 'assets/services/stormwater-drainage/service_stormwater10.webp',
            pills: ['تنظيف شبكات', 'إزالة الترسبات', 'جاهزية موسمية', 'صيانة وقائية'],
            pillsEn: ['Pipeline Jetting', 'Desilting & Cleaning', 'Seasonal Preparedness', 'Preventive Servicing']
        }
    };

    /* --- SECTORS DATA --- */
    const sectorsData = {
        'residential': {
            idx: 'SECTOR ANALYSIS — S-01',
            title: 'القطاع السكني',
            titleEn: 'Residential Sector',
            desc: 'تنفيذ الفلل والمجمعات السكنية والمباني متعددة الوحدات، بما يشمل الأعمال الإنشائية والكهروميكانيكية والتشطيبات المتكاملة.',
            descEn: 'Execution of luxury villas, residential complexes, and multi-unit developments, covering structural, MEP, and integrated high-end finishes.',
            img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fitw=png0&h=800&q=80'
        },
        'commercial': {
            idx: 'SECTOR ANALYSIS — S-02',
            title: 'القطاع التجاري',
            titleEn: 'Commercial Sector',
            desc: 'حلول متكاملة للمباني التجارية والمكاتب والمعارض والمراكز والمجمعات، مع التركيز على الجودة وسرعة التنفيذ والجاهزية التشغيلية.',
            descEn: 'Comprehensive solutions for commercial towers, office buildings, showrooms, and shopping malls, prioritizing quality, speed, and operational readiness.',
            img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fitw=png0&h=800&q=80'
        },
        'governmental': {
            idx: 'SECTOR ANALYSIS — S-03',
            title: 'القطاع الحكومي',
            titleEn: 'Government Sector',
            desc: 'تنفيذ وتأهيل المباني والمرافق الحكومية وفق المتطلبات الفنية والتنظيمية، مع الالتزام بإدارة الجودة السلامة والبرامج الزمنية.',
            descEn: 'Construction and refurbishment of public government facilities in compliance with technical specifications, safety protocols, and approved timelines.',
            img: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fitw=png0&h=800&q=80'
        },
        'industrial': {
            idx: 'SECTOR ANALYSIS — S-04',
            title: 'القطاع الصناعي',
            titleEn: 'Industrial Sector',
            desc: 'تنفيذ الأعمال المدنية والكهروميكانيكية والمرافق والخدمات للمصانع والمنشآت الصناعية والمستودعات وبيئات التشغيل المختلفة.',
            descEn: 'Civil, electromechanical, utility, and infrastructure works for factories, industrial plants, warehouses, and specialized operating environments.',
            img: 'assets/sectors/industrial_sector.png'
        },
        'medical': {
            idx: 'SECTOR ANALYSIS — S-05',
            title: 'القطاع الصحي',
            titleEn: 'Healthcare Sector',
            desc: 'تنفيذ وتأهيل المستشفيات والمراكز الصحية والعيادات، مع التركيز على موثوقية الأنظمة الكهروميكانيكية والخدمات الحيوية.',
            descEn: 'Development and fitting out of hospitals, medical centers, and specialized clinics, focusing on critical MEP system reliability and medical safety.',
            img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fitw=png0&h=800&q=80'
        },
        'educational': {
            idx: 'SECTOR ANALYSIS — S-06',
            title: 'القطاع التعليمي',
            titleEn: 'Educational Sector',
            desc: 'تنفيذ المدارس والكليات والمرافق التعليمية من الأعمال المدنية وحتى الأنظمة الكهروميكانيكية والتشطيبات والتجهيزات.',
            descEn: 'Turnkey delivery of schools, colleges, and university campuses, spanning civil works, MEP installations, and educational fit-out.',
            img: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fitw=png0&h=800&q=80'
        },
        'logistics': {
            idx: 'SECTOR ANALYSIS — S-07',
            title: 'المستودعات والخدمات اللوجستية',
            titleEn: 'Warehousing & Logistics',
            desc: 'تنفيذ المستودعات والمخازن ومرافق الدعم اللوجستي مع مراعاة كفاءة الحركة والتخزين والسلامة ومتطلبات التشغيل.',
            descEn: 'Construction of logistics hubs, storage warehouses, and distribution centers, ensuring efficient workflow, safety, and heavy operational resilience.',
            img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fitw=png0&h=800&q=80'
        },
        'public-services': {
            idx: 'SECTOR ANALYSIS — S-08',
            title: 'المرافق والخدمات العامة',
            titleEn: 'Public Utilities & Services',
            desc: 'تنفيذ وتأهيل البلديات والمباني الخدمية والمرافق العامة والأعمال المرتبطة بالبنية التحتية والخدمات الفنية.',
            descEn: 'Execution and rehabilitation of municipal facilities, public utility buildings, and infrastructure-related engineering works.',
            img: 'https://images.unsplash.com/photo-1473163928189-364b2c4e1135?auto=format&fitw=png0&h=800&q=80'
        },
        'airports': {
            idx: 'SECTOR ANALYSIS — S-09',
            title: 'المطارات والمنشآت الخاصة',
            titleEn: 'Airports & Special Facilities',
            desc: 'تنفيذ الأعمال الإنشائية والكهروميكانيكية والتشطيبات للمرافق ذات المتطلبات التشغيلية والفنية الخاصة.',
            descEn: 'Structural, MEP, and specialized finishing works for aviation facilities and mission-critical high-security environments.',
            img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fitw=png0&h=800&q=80'
        },
        'hospitality': {
            idx: 'SECTOR ANALYSIS — S-10',
            title: 'الضيافة والفنادق',
            titleEn: 'Hospitality & Hotels',
            desc: 'تنفيذ وتجديد الفنادق ومرافق الضيافة، مع حلول متكاملة للتشطيبات الفاخرة وMEP والمطابخ والخدمات الفنية.',
            descEn: 'Construction and luxury refurbishment of hotels and resorts, featuring specialized fit-out, MEP, commercial kitchen, and technical systems.',
            img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fitw=png0&h=800&q=80'
        }
    };

    /* --- PROJECTS DATA (STRUCTURED PORTFOLIO) --- */
    const projectsData = [
        {
            id: 'project-madinah-hospital',
            category: 'medical',
            badge: 'صحي / حكومي',
            badgeEn: 'Healthcare / Government',
            value: '73,000,000 ريال',
            valueEn: '73,000,000 SAR',
            title: 'أعمال الكهروميكانيك مستشفى المدينة المنورة - 500 سرير',
            titleEn: 'Madinah General Hospital Electromechanical Works (500 Beds)',
            meta: 'المالك: وزارة الصحة • الصفة: مقاول من الباطن للأعمال الكهروميكانيكية',
            metaEn: 'Owner: Ministry of Health • Role: MEP Subcontractor',
            img: 'assets/projects/project1.webp',
            owner: 'وزارة الصحة',
            ownerEn: 'Ministry of Health',
            role: 'مقاول من الباطن للأعمال الكهروميكانيكية',
            roleEn: 'MEP Subcontractor',
            location: 'المدينة المنورة',
            locationEn: 'Madinah'
        },
        {
            id: 'project-durra-riyadh',
            category: 'residential_commercial',
            badge: 'سكني وتجاري',
            badgeEn: 'Commercial / Residential',
            value: '33,000,000 ريال',
            valueEn: '33,000,000 SAR',
            title: 'أعمال فلل كاملة - درة الرياض',
            titleEn: 'Durrat Al Riyadh Full Villas Construction',
            meta: 'المالك: الشيخ صالح كامل • الصفة: مقاول باطن',
            metaEn: 'Owner: Sheikh Saleh Kamel • Role: Main Subcontractor',
            img: 'assets/projects/project2.webp',
            owner: 'الشيخ صالح كامل',
            ownerEn: 'Sheikh Saleh Kamel',
            role: 'مقاول باطن',
            roleEn: 'Main Subcontractor',
            location: 'الرياض',
            locationEn: 'Riyadh'
        },
        {
            id: 'project-student-hospital',
            category: 'medical',
            badge: 'صحي / حكومي',
            badgeEn: 'Healthcare / Government',
            value: '1,000,000 ريال',
            valueEn: '1,000,000 SAR',
            title: 'مستشفى الطلبة بالحرس الوطني بالرياض',
            titleEn: 'National Guard Students Hospital in Riyadh (HVAC Works)',
            meta: 'المالك: الحرس الوطني • الصفة: مقاول باطن أعمال التكييف',
            metaEn: 'Owner: National Guard • Role: HVAC Subcontractor',
            img: 'assets/projects/project3.webp',
            owner: 'الحرس الوطني',
            ownerEn: 'National Guard',
            role: 'مقاول باطن أعمال التكييف',
            roleEn: 'HVAC Subcontractor',
            location: 'الرياض',
            locationEn: 'Riyadh'
        },
        {
            id: 'project-najran-college',
            category: 'educational',
            badge: 'تعليمي / حكومي',
            badgeEn: 'Education / Government',
            value: '45,500,000 ريال',
            valueEn: '45,500,000 SAR',
            title: 'أعمال الكهروميكانيك كلية المجتمع بنجران',
            titleEn: 'Najran Community College Electromechanical Works',
            meta: 'المالك: وزارة التعليم العالي • الصفة: مقاول باطن',
            metaEn: 'Owner: Ministry of Higher Education • Role: Subcontractor',
            img: 'assets/projects/project4.webp',
            owner: 'وزارة التعليم العالي',
            ownerEn: 'Ministry of Higher Education',
            role: 'مقاول باطن',
            roleEn: 'Subcontractor',
            location: 'نجران',
            locationEn: 'Najran'
        },
        {
            id: 'project-albaha-college',
            category: 'educational',
            badge: 'تعليمي / حكومي',
            badgeEn: 'Education / Government',
            value: '8,465,000 ريال',
            valueEn: '8,465,000 SAR',
            title: 'أعمال الكهروميكانيك كلية التقنية بالباحة',
            titleEn: 'Al-Baha College of Technology Electromechanical Works',
            meta: 'المالك: المعهد التقني والفني • الصفة: مقاول باطن',
            metaEn: 'Owner: Technical & Vocational Training Corp • Role: Subcontractor',
            img: 'assets/projects/project5.webp',
            owner: 'المعهد التقني والفني',
            ownerEn: 'Technical & Vocational Training Corp',
            role: 'مقاول باطن',
            roleEn: 'Subcontractor',
            location: 'الباحة',
            locationEn: 'Al-Baha'
        },
        {
            id: 'project-asir-college',
            category: 'educational',
            badge: 'تعليمي / حكومي',
            badgeEn: 'Education / Government',
            value: '2,000,000 ريال',
            valueEn: '2,000,000 SAR',
            title: 'كلية التقنية بعسير',
            titleEn: 'Aseer College of Technology (Concrete Works)',
            meta: 'المالك: المؤسسة العامة للتدريب المهني • الصفة: مقاول باطن أعمال الخرسانة',
            metaEn: 'Owner: Technical & Vocational Training Corp • Role: Concrete Subcontractor',
            img: 'assets/projects/project6.webp',
            owner: 'المؤسسة العامة للتدريب المهني',
            ownerEn: 'Technical & Vocational Training Corp',
            role: 'مقاول باطن أعمال الخرسانة',
            roleEn: 'Concrete Subcontractor',
            location: 'عسير',
            locationEn: 'Aseer'
        },
        {
            id: 'project-buraidah-court',
            category: 'governmental',
            badge: 'حكومي',
            badgeEn: 'Facilities / Government',
            value: '1,819,000 ريال',
            valueEn: '1,819,000 SAR',
            title: 'مجمع محاكم بريدة (تركيب أعمال التكييف)',
            titleEn: 'Buraidah Court Complex (HVAC Works)',
            meta: 'المالك: وزارة العدل • الصفة: مقاول باطن',
            metaEn: 'Owner: Ministry of Justice • Role: HVAC Subcontractor',
            img: 'assets/projects/project7.webp',
            owner: 'وزارة العدل',
            ownerEn: 'Ministry of Justice',
            role: 'مقاول باطن',
            roleEn: 'HVAC Subcontractor',
            location: 'بريدة',
            locationEn: 'Buraidah'
        },
        {
            id: 'project-dawadmi-pharmacy',
            category: 'industrial_logistics',
            badge: 'صناعي ولوجستي',
            badgeEn: 'Industrial & Logistics',
            value: '200,000 ريال',
            valueEn: '200,000 SAR',
            title: 'مستودعات الأدوية بالدوادمي (أعمال التكييف)',
            titleEn: 'Al-Dawadmi Pharmaceutical Warehouses (HVAC Works)',
            meta: 'المالك: وزارة الصحة • الصفة: مقاول باطن',
            metaEn: 'Owner: Ministry of Health • Role: HVAC Subcontractor',
            img: 'assets/projects/project8.webp',
            owner: 'وزارة الصحة',
            ownerEn: 'Ministry of Health',
            role: 'مقاول باطن',
            roleEn: 'HVAC Subcontractor',
            location: 'الدوادمي',
            locationEn: 'Al-Dawadmi'
        },
        {
            id: 'project-alrass-municipality',
            category: 'governmental',
            badge: 'حكومي',
            badgeEn: 'Government',
            value: '1,700,000 ريال',
            valueEn: '1,700,000 SAR',
            title: 'بلدية الرس (أعمال تكييف وصحي وكهرباء)',
            titleEn: 'Al-Rass Municipality (HVAC, MEP & Plumbing)',
            meta: 'المالك: وزارة البلدية • الصفة: مقاول باطن',
            metaEn: 'Owner: Ministry of Municipal Affairs • Role: Subcontractor',
            img: 'assets/projects/project9.webp',
            owner: 'وزارة البلدية',
            ownerEn: 'Ministry of Municipal Affairs',
            role: 'مقاول باطن',
            roleEn: 'Subcontractor',
            location: 'الرس',
            locationEn: 'Al-Rass'
        },
        {
            id: 'project-alasyah-municipality',
            category: 'governmental',
            badge: 'حكومي',
            badgeEn: 'Government',
            value: '1,950,000 ريال',
            valueEn: '1,950,000 SAR',
            title: 'بلدية الأسياح (أعمال تكييف وصحي وكهرباء)',
            titleEn: 'Al-Asyah Municipality (HVAC, MEP & Plumbing)',
            meta: 'المالك: وزارة البلديات والقرويات • الصفة: مقاول باطن',
            metaEn: 'Owner: Ministry of Municipal & Rural Affairs • Role: Subcontractor',
            img: 'assets/projects/project10.webp',
            owner: 'وزارة البلديات والقرويات',
            ownerEn: 'Ministry of Municipal & Rural Affairs',
            role: 'مقاول باطن',
            roleEn: 'Subcontractor',
            location: 'الأسياح',
            locationEn: 'Al-Asyah'
        },
        {
            id: 'project-sajir-clinic',
            category: 'medical',
            badge: 'صحي',
            badgeEn: 'Healthcare',
            value: '215,000 ريال',
            valueEn: '215,000 SAR',
            title: 'العيادات الخارجية بساجر (أعمال الدكيت الداخلي)',
            titleEn: 'Sajir Outpatient Clinics (Internal Ducting Works)',
            meta: 'المالك: وزارة الصحة • الصفة: مقاول باطن',
            metaEn: 'Owner: Ministry of Health • Role: Subcontractor',
            img: 'assets/projects/project11.webp',
            owner: 'وزارة الصحة',
            ownerEn: 'Ministry of Health',
            role: 'مقاول باطن',
            roleEn: 'Subcontractor',
            location: 'ساجر',
            locationEn: 'Sajir'
        },
        {
            id: 'project-umluj-hospital',
            category: 'medical',
            badge: 'صحي / حكومي',
            badgeEn: 'Healthcare / Government',
            value: '1,750,000 ريال',
            valueEn: '1,750,000 SAR',
            title: 'مستشفى أملج العام',
            titleEn: 'Umluj General Hospital',
            meta: 'المالك: وزارة الصحة • الصفة: مقاول باطن',
            metaEn: 'Owner: Ministry of Health • Role: Subcontractor',
            img: 'assets/projects/project15.webp',
            owner: 'وزارة الصحة',
            ownerEn: 'Ministry of Health',
            role: 'مقاول باطن',
            roleEn: 'Subcontractor',
            location: 'أملج',
            locationEn: 'Umluj'
        },
        {
            id: 'project-dammam-factory',
            category: 'industrial_logistics',
            badge: 'صناعي',
            badgeEn: 'Industrial & Logistics',
            value: '1,050,000 ريال',
            valueEn: '1,050,000 SAR',
            title: 'مصنع جنرال بالدمام (أعمال التكييف)',
            titleEn: 'General Factory in Dammam (HVAC Works)',
            meta: 'المالك: مصنع جنرال • الصفة: مقاول باطن',
            metaEn: 'Owner: General Factory • Role: HVAC Subcontractor',
            img: 'assets/projects/project13.webp',
            owner: 'مصنع جنرال',
            ownerEn: 'General Factory',
            role: 'مقاول باطن',
            roleEn: 'HVAC Subcontractor',
            location: 'الدمام',
            locationEn: 'Dammam'
        },
        {
            id: 'project-pnu-hvac',
            category: 'educational',
            badge: 'تعليمي / حكومي',
            badgeEn: 'Education / Government',
            value: '300,000 ريال',
            valueEn: '300,000 SAR',
            title: 'أعمال التكييف بمبنى 14 جامعة الأميرة نورة',
            titleEn: 'Princess Nourah University Building 14 HVAC Works',
            meta: 'المالك: الجامعة • الصفة: مقاول باطن',
            metaEn: 'Owner: Princess Nourah University • Role: Subcontractor',
            img: 'assets/projects/project14.webp',
            owner: 'الجامعة',
            ownerEn: 'Princess Nourah University',
            role: 'مقاول باطن',
            roleEn: 'Subcontractor',
            location: 'الرياض',
            locationEn: 'Riyadh'
        },
        {
            id: 'project-alrabie-factory',
            category: 'industrial_logistics',
            badge: 'صناعي',
            badgeEn: 'Industrial & Logistics',
            value: '480,000 ريال',
            valueEn: '480,000 SAR',
            title: 'مصنع الربيع (أعمال التكييف)',
            titleEn: 'Al Rabie Factory (HVAC Works)',
            meta: 'المالك: خاص • الصفة: مقاول باطن',
            metaEn: 'Owner: Private Client • Role: HVAC Subcontractor',
            img: 'assets/projects/project14.webp',
            owner: 'خاص',
            ownerEn: 'Private Client',
            role: 'مقاول باطن',
            roleEn: 'HVAC Subcontractor',
            location: 'الرياض',
            locationEn: 'Riyadh'
        }
    ];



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
                        const isEnService = document.documentElement.lang === 'en' || window.location.pathname.includes('index-en.html');
                        const cat = isEnService ? (data.catEn || data.cat) : data.cat;
                        const title = isEnService ? (data.titleEn || data.title) : data.title;
                        const desc = isEnService ? (data.descEn || data.desc) : data.desc;
                        const activePills = isEnService ? (data.pillsEn || data.pills) : data.pills;

                        document.getElementById('serviceDetailCat').textContent = cat;
                        document.getElementById('serviceDetailIdx').textContent = data.idx;
                        document.getElementById('serviceDetailTitle').textContent = title;
                        document.getElementById('serviceDetailDesc').textContent = desc;
                        document.getElementById('serviceDetailImg').setAttribute('src', data.img);
                        document.getElementById('serviceDetailImg').setAttribute('alt', title);

                        // Update pills
                        const pillsContainer = displayPanel.querySelector('.display-technical-labels');
                        pillsContainer.innerHTML = '';
                        activePills.forEach(pillText => {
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
            // Close all other accordions
            mobileAccHeaders.forEach(otherHeader => {
                if (otherHeader !== header) {
                    const otherGroup = otherHeader.parentElement;
                    const otherPanel = otherGroup.querySelector('.mobile-accordion-content');
                    const otherIcon = otherHeader.querySelector('i');

                    otherPanel.classList.remove('active');
                    if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
                    otherPanel.style.maxHeight = '0';
                    otherPanel.style.padding = '0 20px';
                }
            });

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

                const isEnSector = document.documentElement.lang === 'en' || window.location.pathname.includes('index-en.html');
                const title = isEnSector ? (data.titleEn || data.title) : data.title;
                const desc = isEnSector ? (data.descEn || data.desc) : data.desc;

                setTimeout(() => {
                    document.getElementById('sectorTechLabel').textContent = data.idx;
                    document.getElementById('sectorTitle').textContent = title;
                    document.getElementById('sectorDesc').textContent = desc;
                    document.getElementById('sectorImg').setAttribute('src', data.img);
                    document.getElementById('sectorImg').setAttribute('alt', title);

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
        return; // Project modal popup completely disabled
        const project = projectsData.find(p => p.id === projectId);
        if (!project || !projectModal) return;

        const isEn = document.documentElement.lang === 'en' || window.location.pathname.includes('index-en.html');

        const title = isEn ? (project.titleEn || project.title) : project.title;
        const owner = isEn ? (project.ownerEn || project.owner || '-') : (project.owner || '-');
        const role = isEn ? (project.roleEn || project.role || '-') : (project.role || '-');
        const value = isEn ? (project.valueEn || project.value || '-') : (project.value || '-');
        const locationText = isEn ? (project.locationEn || project.location) : project.location;

        document.getElementById('modalProjectImg').setAttribute('src', project.img);
        document.getElementById('modalProjectImg').setAttribute('alt', title);

        let categoryText = '';
        if (isEn) {
            if (project.category === 'medical') categoryText = 'Healthcare';
            else if (project.category === 'educational') categoryText = 'Education';
            else if (project.category === 'governmental') categoryText = 'Government';
            else if (project.category === 'industrial_logistics') categoryText = 'Industrial & Logistics';
            else if (project.category === 'residential_commercial') categoryText = 'Residential & Commercial';
            else categoryText = 'Electromechanical Works';
        } else {
            if (project.category === 'medical') categoryText = 'الرعاية الصحية';
            else if (project.category === 'educational') categoryText = 'التعليم';
            else if (project.category === 'governmental') categoryText = 'القطاع الحكومي';
            else if (project.category === 'industrial_logistics') categoryText = 'الصناعي واللوجستي';
            else if (project.category === 'residential_commercial') categoryText = 'السكني والتجاري';
            else categoryText = 'مشاريع كهروميكانيكية';
        }

        document.getElementById('modalProjectCategory').textContent = categoryText;
        document.getElementById('modalProjectTitle').textContent = title;
        document.getElementById('modalProjectOwner').textContent = owner;
        document.getElementById('modalProjectRole').textContent = role;
        document.getElementById('modalProjectValue').textContent = value;

        const locContainer = document.getElementById('modalProjectLocationContainer');
        const locValue = document.getElementById('modalProjectLocation');
        if (locationText) {
            locContainer.style.display = 'flex';
            locValue.textContent = locationText;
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
        const isEnGallery = document.documentElement.lang === 'en' || window.location.pathname.includes('index-en.html');
        projectsGallery.innerHTML = projectsData.map((project, index) => {
            const badge = isEnGallery ? (project.badgeEn || project.badge) : project.badge;
            const value = isEnGallery ? (project.valueEn || project.value) : project.value;
            const title = isEnGallery ? (project.titleEn || project.title) : project.title;
            const meta = isEnGallery ? (project.metaEn || project.meta) : project.meta;
            const spanClass = (index === 0 || index === 5) ? 'large-span' : '';

            return `
                <div class="project-item-wrapper ${spanClass}" data-category="${project.category}" data-id="${project.id}">
                    <div class="project-architectural-card">
                        <div class="project-img-holder">
                            <img src="${project.img}" alt="${title}" loading="lazy" width="1200" height="800">
                            <div class="project-img-darkener"></div>
                        </div>
                        <div class="project-details-overlay">
                            <div class="proj-header">
                                <span class="proj-badge">${badge}</span>
                                <span class="proj-value">${value}</span>
                            </div>
                            <h3 class="proj-title">${title}</h3>
                            <p class="proj-meta">${meta}</p>
                        </div>
                        <div class="technical-corners">
                            <span class="tc-1"></span><span class="tc-2"></span>
                            <span class="tc-3"></span><span class="tc-4"></span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // Bind click events to dynamically rendered cards
        const projectCards = projectsGallery.querySelectorAll('.project-item-wrapper');
        // Click to open project modal disabled
        projectCards.forEach(card => { });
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
                const isEnForm = document.documentElement.lang === 'en' || window.location.pathname.includes('index-en.html');
                const loadingText = isEnForm ? 'Sending Request...' : 'جاري إرسال الطلب...';
                submitBtn.innerHTML = `${loadingText} <i class="fa-solid fa-spinner fa-spin"></i>`;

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

    /* --- ORGANIZATIONAL STRUCTURE SECTION LOGIC --- */
    const orgChartData = [
        {
            id: "pmo",
            name: "إدارة المشاريع",
            en: "PMO",
            icon: "fa-clipboard-list",
            row: 1,
            responsibilities: [
                "مدير إدارة المشاريع",
                "مديرو المشاريع",
                "مهندسو التخطيط",
                "مهندسو التكلفة",
                "مهندسو الموقع",
                "مراقبو المستندات",
                "التقارير ومؤشرات الأداء",
                "إدارة التغيير والمطالبات"
            ],
            responsibilitiesEn: [
                "PMO Director",
                "Project Managers",
                "Planning & Scheduling Engineers",
                "Cost Control Engineers",
                "Site & Field Engineers",
                "Document Controllers",
                "KPI & Performance Reporting",
                "Change Management & Claims"
            ]
        },
        {
            id: "engineering",
            name: "الإدارة الهندسية والفنية",
            en: "Engineering Department",
            icon: "fa-pen-ruler",
            row: 1,
            responsibilities: [
                "الهندسة المدنية والإنشائية",
                "الهندسة المعمارية",
                "الهندسة الكهربائية",
                "الهندسة الميكانيكية",
                "أنظمة التهوية والتكييف (HVAC)",
                "السباكة والصرف الصحي",
                "أنظمة مكافحة الحريق",
                "نمذجة معلومات البناء (BIM) والتنسيق",
                "التصميم والمخططات التنفيذية",
                "دراسة الكميات والمواصفات"
            ],
            responsibilitiesEn: [
                "Civil & Structural Engineering",
                "Architectural Engineering",
                "Electrical Engineering",
                "Mechanical Engineering",
                "HVAC Systems & Engineering",
                "Plumbing & Public Health",
                "Fire Fighting Systems Design",
                "BIM Modeling & Coordination",
                "Design & Shop Drawings Execution",
                "Bill of Quantities & Specifications"
            ]
        },
        {
            id: "infrastructure",
            name: "إدارة البنية التحتية والأعمال الكبرى",
            en: "Infrastructure & Heavy Works",
            icon: "fa-road",
            row: 1,
            responsibilities: [
                "قسم الطرق",
                "قسم الجسور",
                "قسم الأنفاق",
                "قسم تصريف مياه الأمطار",
                "قسم شبكات المياه والصرف",
                "أعمال الموقع العامة",
                "مشاريع البنية التحتية الخارجية"
            ],
            responsibilitiesEn: [
                "Roads & Highways Division",
                "Bridges & Structures Division",
                "Tunnels & Underground Works",
                "Stormwater Drainage Networks",
                "Water Supply & Sewage Networks",
                "General Site Works & Grading",
                "External Infrastructure Projects"
            ]
        },
        {
            id: "buildings",
            name: "إدارة المباني والإنشاءات",
            en: "Buildings Construction",
            icon: "fa-building",
            row: 1,
            responsibilities: [
                "المباني الحكومية العامة",
                "المستشفيات والمراكز الطبية",
                "الجامعات والمدارس والمنشآت التعليمية",
                "المجمعات والمراكز التجارية",
                "الفنادق والمنتجعات السياحية",
                "المصانع والمستودعات اللوجستية",
                "المشاريع والفلل السكنية"
            ],
            responsibilitiesEn: [
                "Public & Government Buildings",
                "Hospitals & Healthcare Facilities",
                "Universities, Schools & Educational Facilities",
                "Commercial Malls & Shopping Centers",
                "Hotels & Hospitality Resorts",
                "Factories & Logistics Warehouses",
                "Residential Complexes & Luxury Villas"
            ]
        },
        {
            id: "mep",
            name: "إدارة الأعمال الكهروميكانيكية",
            en: "MEP Department",
            icon: "fa-bolt",
            row: 1,
            responsibilities: [
                "القسم الكهربائي وشبكات الطاقة",
                "القسم الميكانيكي والمعدات",
                "أعمال السباكة والصرف الصحي",
                "شبكات مكافحة الحريق والسلامة",
                "الأنظمة والشبكات منخفضة التيار"
            ],
            responsibilitiesEn: [
                "Electrical Division & Power Networks",
                "Mechanical Division & Equipment",
                "Plumbing & Sanitary Systems",
                "Fire Fighting & Life Safety Networks",
                "Low Current Systems & Automation"
            ]
        },
        {
            id: "fitout",
            name: "إدارة التشطيبات والـ Fit-Out",
            en: "Fit-Out & Finishes",
            icon: "fa-paint-roller",
            row: 1,
            responsibilities: [
                "التشطيبات الداخلية والديكورات الفاخرة",
                "أعمال الأرضيات والحوائط والجدران",
                "أعمال الجبس والأسقف المستعارة",
                "النجارة والأبواب والديكورات الخشبية",
                "الأعمال المعدنية والزجاجية التجميلية",
                "التصاميم والديكورات الداخلية الخاصة",
                "أعمال الـ Fit-Out للمعارض والمكاتب"
            ],
            responsibilitiesEn: [
                "Luxury Interior Finishes & Decor",
                "Flooring, Wall Cladding & Finishes",
                "Gypsum & Suspended Ceilings",
                "Joinery, Doors & Architectural Woodwork",
                "Decorative Metal & Glass Works",
                "Bespoke Interior Architecture",
                "Turnkey Fit-Out for Showrooms & Offices"
            ]
        },
        {
            id: "quality",
            name: "إدارة الجودة",
            en: "QA / QC",
            icon: "fa-shield-halved",
            row: 1,
            responsibilities: [
                "مهندسو الجودة وفحص المشاريع",
                "مفتشو الجودة بمواقع العمل",
                "المختبرات وفحوصات المواد الإنشائية",
                "مراقبة جودة المواد الموردة",
                "التفتيش الهندسي وإعداد السجلات",
                "إجراءات معالجة عدم المطابقة الفنية"
            ],
            responsibilitiesEn: [
                "Quality Assurance & Control Engineers",
                "Site Quality Inspectors",
                "Structural Material Testing & Labs",
                "Supplied Material Quality Audits",
                "Engineering Inspections & Records",
                "Non-Conformance Resolution & Remediation"
            ]
        },
        {
            id: "safety",
            name: "إدارة السلامة والصحة والبيئة",
            en: "HSE Department",
            icon: "fa-helmet-safety",
            row: 1,
            responsibilities: [
                "مدير السلامة والصحة المهنية",
                "مهندسو السلامة بالمواقع",
                "ضباط ومفتشو السلامة بالميدان",
                "أعمال التوعية والتدريب الدوري للعمال",
                "تقييم المخاطر بمواقع العمل وتفاديها",
                "خطط الطوارئ والاستجابة السريعة"
            ],
            responsibilitiesEn: [
                "Occupational HSE Manager",
                "Site Safety Engineers",
                "Field Safety Officers & Inspectors",
                "Workforce Training & Awareness Programs",
                "Site Risk Assessment & Mitigation",
                "Emergency Response & Contingency Plans"
            ]
        },
        {
            id: "business_dev",
            name: "إدارة تطوير الأعمال",
            en: "Business Development",
            icon: "fa-chart-line",
            row: 2,
            responsibilities: [
                "استقطاب المشاريع والفرص الاستثمارية",
                "متابعة المناقصات وطلبات التأهيل",
                "إعداد العروض الفنية والمالية",
                "إدارة علاقات العملاء والمطورين",
                "عقد الشراكات والتحالفات الاستراتيجية"
            ],
            responsibilitiesEn: [
                "Project Sourcing & Investment Deals",
                "Tenders & Prequalification Submissions",
                "Technical & Financial Proposals",
                "Client & Developer Relations",
                "Strategic Partnerships & Alliances"
            ]
        },
        {
            id: "hr",
            name: "الموارد البشرية والشؤون الإدارية",
            en: "HR & Administration",
            icon: "fa-users",
            row: 2,
            responsibilities: [
                "التوظيف واستقطاب الكفاءات الهندسية",
                "شؤون الموظفين والعلاقات الحكومية",
                "التدريب وتطوير الكفاءات البشرية",
                "تقييم الأداء والمكافآت والترقيات",
                "الخدمات الإدارية وتسيير المكاتب"
            ],
            responsibilitiesEn: [
                "Engineering Talent Acquisition",
                "Personnel & Government Relations",
                "Workforce Training & Skill Development",
                "Performance Appraisals & Rewards",
                "Admin Services & Office Management"
            ]
        },
        {
            id: "finance",
            name: "الإدارة المالية",
            en: "Finance Department",
            icon: "fa-scale-balanced",
            row: 2,
            responsibilities: [
                "المحاسبة العامة والمراجعة الداخلية",
                "حسابات المشاريع وتكاليف الإنشاء",
                "إعداد الموازنات والتقارير المالية",
                "التحليل المالي ودراسات التدفقات",
                "الرقابة المالية والامتثال الضريبي"
            ],
            responsibilitiesEn: [
                "General Accounting & Auditing",
                "Project Cost Accounting",
                "Budgeting & Financial Reporting",
                "Financial Analysis & Cash Flow",
                "Financial Control & Tax Compliance"
            ]
        },
        {
            id: "operations",
            name: "إدارة التشغيل والصيانة",
            en: "Operations & Maintenance",
            icon: "fa-wrench",
            row: 2,
            responsibilities: [
                "خطط الصيانة الوقائية للمنشآت",
                "أعمال الصيانة التصحيحية والطارئة",
                "إدارة المرافق والخدمات العامة",
                "الصيانة الكهروميكانيكية المتكاملة",
                "إدارة المخزون وقطع الغيار التشغيلية"
            ],
            responsibilitiesEn: [
                "Facility Preventive Maintenance Plans",
                "Corrective & Emergency Repairs",
                "Facilities Management & Services",
                "Integrated MEP Maintenance",
                "Spare Parts & Operational Inventory"
            ]
        },
        {
            id: "warehouses",
            name: "إدارة المستودعات والمواد",
            en: "Warehouses & Materials",
            icon: "fa-boxes-stacked",
            row: 2,
            responsibilities: [
                "استلام المواد وفحص سلامة التوريد",
                "تخزين المواد والمافظة عليها هندسياً",
                "صرف المواد ومراقبة خطوط الإنتاج",
                "إدارة المخزون والحدود الدنيا للتوريد",
                "أعمال الجرد الدوري والمطابقة للمخازن"
            ],
            responsibilitiesEn: [
                "Material Receiving & Inspection",
                "Material Storage & Protection",
                "Material Issuance & Production Tracking",
                "Stock Inventory & Reorder Control",
                "Periodic Warehouse Audits"
            ]
        },
        {
            id: "equipment",
            name: "إدارة المعدات والأسطول",
            en: "Equipment & Fleet",
            icon: "fa-truck-monster",
            row: 2,
            responsibilities: [
                "متابعة وتشغيل المعدات الثقيلة (رافعات، حفارات)",
                "إدارة أسطول المركبات ومعدات النقل",
                "برامج الصيانة الوقائية للآليات",
                "الصيانة التصحيحية وإصلاح الأعطال الميدانية",
                "سجلات المعدات وكفاءة التشغيل والاستهلاك"
            ],
            responsibilitiesEn: [
                "Heavy Machinery Operation (Cranes, Excavators)",
                "Fleet & Logistics Vehicles Management",
                "Machinery Preventive Maintenance",
                "Site Repair & Field Breakdown Control",
                "Equipment Efficiency Analytics"
            ]
        },
        {
            id: "procurement",
            name: "إدارة المشتريات وسلسلة الإمداد",
            en: "Procurement & Supply Chain",
            icon: "fa-cart-flatbed",
            row: 2,
            responsibilities: [
                "مشتريات المواد والمعدات الهندسية",
                "إدارة وتأهيل الموردين والشركاء",
                "المناقصات الخاصة بالمقاولين الفرعيين",
                "أعمال النقليات وتوريد المواد للمواقع",
                "الخدمات اللوجستية وتأمين سلاسل التوريد"
            ],
            responsibilitiesEn: [
                "Engineering Materials & Equipment Procurement",
                "Supplier & Subcontractor Qualification",
                "Subcontract Tenders & Bidding",
                "Logistics, Freight & Material Delivery",
                "Supply Chain Risk Management"
            ]
        },
        {
            id: "quantities",
            name: "إدارة الكميات والتكاليف",
            en: "Quantity Surveying & Costs",
            icon: "fa-calculator",
            row: 2,
            responsibilities: [
                "حساب وتقدير كميات المشاريع",
                "التحكم في التكاليف والمقارنة بالميزانية",
                "إعداد المدفوعات والمستخلصات المرحلية",
                "إجراء الحساب الختامي للمشاريع المنجزة",
                "توقع وإدارة التدفقات النقدية للمشاريع"
            ],
            responsibilitiesEn: [
                "Quantity Take-off & Cost Estimation",
                "Budget Control & Variance Analysis",
                "Interim Payment Certificates (IPCs)",
                "Final Account Settlement for Completed Projects",
                "Cash Flow Forecasting"
            ]
        },
        {
            id: "commercial",
            name: "الإدارة التجارية والعقود",
            en: "Commercial & Contracts",
            icon: "fa-file-signature",
            row: 2,
            responsibilities: [
                "دراسة وصياغة وإدارة العقود الهندسية",
                "إدارة المطالبات المالية وتمديد الوقت (EOT)",
                "دراسة وإعداد أوامر التغيير والمطابقة",
                "إدارة الفواتير والمدفوعات التعاقدية",
                "إغلاق وتسليم العقود بشكل نهائي"
            ],
            responsibilitiesEn: [
                "Engineering Contracts Drafting & Review",
                "Claims Management & Extension of Time (EOT)",
                "Variation Orders (VO) Evaluation",
                "Contractual Invoicing & Payments Control",
                "Contract Closeout & Handover"
            ]
        }
    ];

    // Render nodes dynamically
    const row1Container = document.getElementById('orgDesktopRow1');
    const row2Container = document.getElementById('orgDesktopRow2');
    const mobileContainer = document.getElementById('orgMobileContainer');

    if (row1Container && row2Container && mobileContainer) {
        // Render Row 1 Desktop
        row1Container.innerHTML = orgChartData
            .filter(d => d.row === 1)
            .map(d => getDesktopNodeMarkup(d))
            .join('');

        // Render Row 2 Desktop
        row2Container.innerHTML = orgChartData
            .filter(d => d.row === 2)
            .map(d => getDesktopNodeMarkup(d))
            .join('');

        // Render Mobile Tree structure
        const isEnTree = document.documentElement.lang === 'en' || window.location.pathname.includes('index-en.html');

        const leadership = isEnTree ? [
            { level: 1, name: "Board of Directors", en: "", icon: "fa-users-gear", id: "board" },
            { level: 2, name: "Chief Executive Officer", en: "", icon: "fa-user-tie", id: "ceo" },
            { level: 3, name: "Executive Director - Contracting Sector", en: "", icon: "fa-building-user", id: "director" }
        ] : [
            { level: 1, name: "مجلس الإدارة", en: "Board of Directors", icon: "fa-users-gear", id: "board" },
            { level: 2, name: "الرئيس التنفيذي", en: "Chief Executive Officer", icon: "fa-user-tie", id: "ceo" },
            { level: 3, name: "المدير التنفيذي لقطاع المقاولات", en: "Executive Director - Contracting Sector", icon: "fa-building-user", id: "director" }
        ];

        const sec1Badge = isEnTree ? "SECTOR 01" : "القطاع الأول";
        const sec1Title = isEnTree ? "Construction & Infrastructure Execution" : "تنفيذ المشاريع الإنشائية والبنية التحتية";
        const sec1Sub = "Core Project Delivery";

        const sec2Badge = isEnTree ? "SECTOR 02" : "القطاع الثاني";
        const sec2Title = isEnTree ? "Operations, Technical & Logistics Support" : "العمليات والمساندة الفنية واللوجستية";
        const sec2Sub = "Operations & Support";

        let mobileHtml = `
            <div class="org-mobile-tree">
                <!-- Level 1 Node -->
                <div class="org-tree-node level-1" id="m-node-board">
                    <div class="node-icon"><i class="fa-solid ${leadership[0].icon}"></i></div>
                    <div class="node-info">
                        <h3>${leadership[0].name}</h3>
                        ${leadership[0].en ? `<span>${leadership[0].en}</span>` : ''}
                    </div>
                </div>

                <!-- Connector Line 1 -->
                <div class="org-tree-connector-vertical c1"></div>

                <!-- Level 2 Node -->
                <div class="org-tree-node level-2" id="m-node-ceo">
                    <div class="node-icon"><i class="fa-solid ${leadership[1].icon}"></i></div>
                    <div class="node-info">
                        <h3>${leadership[1].name}</h3>
                        ${leadership[1].en ? `<span>${leadership[1].en}</span>` : ''}
                    </div>
                </div>

                <!-- Connector Line 2 -->
                <div class="org-tree-connector-vertical c2"></div>

                <!-- Level 3 Node -->
                <div class="org-tree-node level-3" id="m-node-director">
                    <div class="node-icon"><i class="fa-solid ${leadership[2].icon}"></i></div>
                    <div class="node-info">
                        <h3>${leadership[2].name}</h3>
                        ${leadership[2].en ? `<span>${leadership[2].en}</span>` : ''}
                    </div>
                </div>

                <!-- Connector Line 3 -->
                <div class="org-tree-connector-vertical c3"></div>

                <!-- Sector 1 Header -->
                <div class="org-tree-sector-header sec-1 clickable-sector-header" data-target="trunk-1">
                    <div class="sector-badge">${sec1Badge}</div>
                    <div class="sector-header-title-group">
                        <h4>${sec1Title}</h4>
                        <i class="fa-solid fa-chevron-down sector-toggle-icon"></i>
                    </div>
                    <span>${sec1Sub}</span>
                </div>

                <!-- Sector 1 Trunk & Branches -->
                <div class="org-tree-trunk trunk-1">
                    <div class="org-tree-trunk-line"></div>
                    ${orgChartData
                .filter(d => d.row === 1)
                .map(d => {
                    const title = isEnTree ? (d.en || d.name) : d.name;
                    const subText = isEnTree ? '' : d.en;
                    const listItems = isEnTree ? (d.responsibilitiesEn || d.responsibilities) : d.responsibilities;
                    return `
                            <div class="org-tree-department-wrapper" data-id="${d.id}">
                                <div class="org-tree-node level-4" id="m-node-${d.id}">
                                    <div class="node-corner-accent top-left"></div>
                                    <div class="node-corner-accent top-right"></div>
                                    <div class="node-corner-accent bottom-left"></div>
                                    <div class="node-corner-accent bottom-right"></div>
                                    <div class="node-card-header">
                                        <div class="node-card-icon"><i class="fa-solid ${d.icon}"></i></div>
                                        <div class="node-card-title-group">
                                            <h4>${title}</h4>
                                            ${subText ? `<span class="node-card-en">${subText}</span>` : ''}
                                        </div>
                                        <i class="fa-solid fa-chevron-down branch-toggle-icon"></i>
                                    </div>
                                    
                                    <!-- Dynamic Responsibilities List -->
                                    <div class="org-tree-sub-branch" id="m-branch-${d.id}" style="display:none; opacity:0; max-height:0; overflow:hidden;">
                                        <ul class="org-tree-sub-list">
                                            ${listItems.map(r => `
                                                <li class="org-tree-sub-node">
                                                    <i class="fa-regular fa-circle-check"></i>
                                                    <span>${r}</span>
                                                </li>
                                            `).join('')}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        `;
                })
                .join('')}
                </div>

                <!-- Sector 2 Header -->
                <div class="org-tree-sector-header sec-2 clickable-sector-header" data-target="trunk-2">
                    <div class="sector-badge">${sec2Badge}</div>
                    <div class="sector-header-title-group">
                        <h4>${sec2Title}</h4>
                        <i class="fa-solid fa-chevron-down sector-toggle-icon"></i>
                    </div>
                    <span>${sec2Sub}</span>
                </div>

                <!-- Sector 2 Trunk & Branches -->
                <div class="org-tree-trunk trunk-2">
                    <div class="org-tree-trunk-line"></div>
                    ${orgChartData
                .filter(d => d.row === 2)
                .map(d => {
                    const title = isEnTree ? (d.en || d.name) : d.name;
                    const subText = isEnTree ? '' : d.en;
                    const listItems = isEnTree ? (d.responsibilitiesEn || d.responsibilities) : d.responsibilities;
                    return `
                            <div class="org-tree-department-wrapper" data-id="${d.id}">
                                <div class="org-tree-node level-4" id="m-node-${d.id}">
                                    <div class="node-corner-accent top-left"></div>
                                    <div class="node-corner-accent top-right"></div>
                                    <div class="node-corner-accent bottom-left"></div>
                                    <div class="node-corner-accent bottom-right"></div>
                                    <div class="node-card-header">
                                        <div class="node-card-icon"><i class="fa-solid ${d.icon}"></i></div>
                                        <div class="node-card-title-group">
                                            <h4>${title}</h4>
                                            ${subText ? `<span class="node-card-en">${subText}</span>` : ''}
                                        </div>
                                        <i class="fa-solid fa-chevron-down branch-toggle-icon"></i>
                                    </div>
                                    
                                    <!-- Dynamic Responsibilities List -->
                                    <div class="org-tree-sub-branch" id="m-branch-${d.id}" style="display:none; opacity:0; max-height:0; overflow:hidden;">
                                        <ul class="org-tree-sub-list">
                                            ${listItems.map(r => `
                                                <li class="org-tree-sub-node">
                                                    <i class="fa-regular fa-circle-check"></i>
                                                    <span>${r}</span>
                                                </li>
                                            `).join('')}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        `;
                })
                .join('')}
                </div>
            </div>
        `;
        mobileContainer.innerHTML = mobileHtml;

        // Setup Sector Accordion Toggles (Trunk Expansion)
        const sectorHeaders = mobileContainer.querySelectorAll('.clickable-sector-header');
        sectorHeaders.forEach(header => {
            const targetClass = header.getAttribute('data-target');
            const trunk = mobileContainer.querySelector(`.${targetClass}`);

            // Start collapsed by default:
            trunk.style.display = 'none';
            trunk.style.maxHeight = '0';
            trunk.style.opacity = '0';
            trunk.style.overflow = 'hidden';

            header.addEventListener('click', () => {
                const isActive = header.classList.contains('active');

                // Collapse all sectors first (accordion behavior)
                sectorHeaders.forEach(h => {
                    const wasActive = h.classList.contains('active');
                    h.classList.remove('active');
                    const tc = h.getAttribute('data-target');
                    const t = mobileContainer.querySelector(`.${tc}`);
                    if (wasActive) {
                        if (window.gsap) {
                            gsap.to(t, {
                                maxHeight: 0,
                                opacity: 0,
                                duration: 0.35,
                                ease: 'power2.inOut',
                                onComplete: () => {
                                    t.style.display = 'none';
                                    if (window.ScrollTrigger) ScrollTrigger.refresh();
                                }
                            });
                        } else {
                            t.style.display = 'none';
                            t.style.maxHeight = '0';
                            t.style.opacity = '0';
                            if (window.ScrollTrigger) ScrollTrigger.refresh();
                        }
                    }
                });

                if (!isActive) {
                    header.classList.add('active');
                    trunk.style.display = 'block';
                    trunk.offsetHeight; // force reflow

                    if (window.gsap) {
                        // Reset sub-elements inside this trunk for the schematic drawing animation
                        const trunkLine = trunk.querySelector('.org-tree-trunk-line');
                        const wrappers = trunk.querySelectorAll('.org-tree-department-wrapper');

                        gsap.set(trunkLine, { scaleY: 0, transformOrigin: 'top center' });
                        wrappers.forEach(w => {
                            const node = w.querySelector('.org-tree-node.level-4');
                            gsap.set(w, { '--branch-width': '0px' });
                            gsap.set(node, { opacity: 0, scale: 0.95 });
                        });

                        // Create schematic drawing timeline
                        const drawTimeline = gsap.timeline({
                            onComplete: () => {
                                if (window.ScrollTrigger) ScrollTrigger.refresh();
                            }
                        });

                        // 1. Expand trunk container first
                        drawTimeline.to(trunk, {
                            maxHeight: trunk.scrollHeight + 800,
                            opacity: 1,
                            duration: 0.4,
                            ease: 'power2.out'
                        });

                        // 2. Draw vertical connector line
                        drawTimeline.to(trunkLine, {
                            scaleY: 1,
                            duration: 0.45,
                            ease: 'none'
                        }, '-=0.1');

                        // 3. Staggered department card reveals (branch link draws first, then card pops)
                        wrappers.forEach((w, idx) => {
                            const node = w.querySelector('.org-tree-node.level-4');
                            drawTimeline.to(w, {
                                '--branch-width': '17px',
                                duration: 0.2,
                                ease: 'power1.out'
                            }, `+=${idx === 0 ? 0 : 0.05}`)
                                .to(node, {
                                    opacity: 1,
                                    scale: 1,
                                    duration: 0.35,
                                    ease: 'cubic-bezier(0.16, 1, 0.3, 1)'
                                }, '-=0.1');
                        });
                    } else {
                        trunk.style.maxHeight = 'none';
                        trunk.style.opacity = '1';
                        if (window.ScrollTrigger) ScrollTrigger.refresh();
                    }

                    // Smooth scroll to header
                    setTimeout(() => {
                        header.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 100);
                }
            });
        });

        // Refresh ScrollTrigger so GSAP registers the new container height
        if (window.ScrollTrigger) {
            ScrollTrigger.refresh();
        }

        // Setup Mobile Accordion Toggles (Branch Expansion)
        const mobileNodes = mobileContainer.querySelectorAll('.org-tree-node.level-4');
        mobileNodes.forEach(node => {
            node.addEventListener('click', (e) => {
                const wrapper = node.closest('.org-tree-department-wrapper');
                const subBranch = wrapper.querySelector('.org-tree-sub-branch');
                const icon = wrapper.querySelector('.branch-toggle-icon');
                const isExpanded = wrapper.classList.contains('org-active');

                // Close all other accordions to keep layout clean
                const allWrappers = mobileContainer.querySelectorAll('.org-tree-department-wrapper');
                allWrappers.forEach(w => {
                    if (w !== wrapper && w.classList.contains('org-active')) {
                        w.classList.remove('org-active');
                        const sb = w.querySelector('.org-tree-sub-branch');
                        const ic = w.querySelector('.branch-toggle-icon');
                        if (window.gsap) {
                            gsap.to(sb, { maxHeight: 0, opacity: 0, duration: 0.35, onComplete: () => sb.style.display = 'none' });
                            gsap.to(ic, { rotation: 0, duration: 0.3 });
                        } else {
                            sb.style.display = 'none';
                            sb.style.maxHeight = '0';
                            sb.style.opacity = '0';
                            ic.style.transform = 'rotate(0deg)';
                        }
                    }
                });

                if (isExpanded) {
                    wrapper.classList.remove('org-active');
                    if (window.gsap) {
                        gsap.to(subBranch, { maxHeight: 0, opacity: 0, duration: 0.35, onComplete: () => subBranch.style.display = 'none' });
                        gsap.to(icon, { rotation: 0, duration: 0.3 });
                    } else {
                        subBranch.style.display = 'none';
                        subBranch.style.maxHeight = '0';
                        subBranch.style.opacity = '0';
                        icon.style.transform = 'rotate(0deg)';
                    }
                } else {
                    wrapper.classList.add('org-active');
                    subBranch.style.display = 'block';
                    subBranch.offsetHeight; // Force layout reflow
                    if (window.gsap) {
                        gsap.to(subBranch, { maxHeight: subBranch.scrollHeight + 100, opacity: 1, duration: 0.45, ease: 'power2.out' });
                        gsap.to(icon, { rotation: 180, duration: 0.3 });
                    } else {
                        subBranch.style.maxHeight = 'none';
                        subBranch.style.opacity = '1';
                        icon.style.transform = 'rotate(180deg)';
                    }

                    // Smooth scroll to card
                    setTimeout(() => {
                        wrapper.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }, 150);
                }
            });
        });

        // Initialize cinematic blueprint construction entrance animations
        initOrgEntranceAnimation();

        // Setup Cinematic Entrance Animations (GSAP ScrollTrigger)
        function initOrgEntranceAnimation() {
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            if (prefersReducedMotion) {
                window.orgEntranceCompleted = true;
                drawConnectorLines();
                gsap.set('#org-chart .blueprint-grid-bg, #org-chart .technical-drawing-overlay, #org-chart .section-header-editorial', { opacity: 1, y: 0 });
                gsap.set('.org-leadership-node, .org-link-vertical, .org-node-card', { opacity: 1, scale: 1 });
                gsap.set('.org-tree-node, .org-tree-connector-vertical, .org-tree-trunk-line', { opacity: 1, scaleY: 1 });
                gsap.set('.org-tree-department-wrapper', { '--branch-width': '17px' });
                return;
            }

            const container = document.querySelector('.relative-org-container');
            if (!container) return;

            window.orgEntranceCompleted = false;

            // Desktop vs Mobile Entrance Selector
            if (window.innerWidth > 1024) {
                // Desktop Timeline (trigger when 25%-35% of section enters viewport)
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: '#org-chart',
                        start: 'top 75%', // triggers when 25% enters viewport
                        toggleActions: 'play none none none',
                        once: true,
                        onComplete: () => {
                            window.orgEntranceCompleted = true;
                            // Static redraw to ensure absolute mathematical alignment post-transforms
                            drawConnectorLines();
                            document.getElementById('org-chart')?.classList.add('org-entrance-done');
                        }
                    }
                });

                // Initial hidden state setup to prevent FOUC
                gsap.set('#org-chart .blueprint-grid-bg', { opacity: 0 });
                gsap.set('#org-chart .technical-drawing-overlay', { opacity: 0 });
                gsap.set('#org-chart .section-header-editorial', { opacity: 0, y: 30 });
                gsap.set('.org-leadership-node', { opacity: 0, scale: 0.95 });
                gsap.set('.org-link-vertical', { scaleY: 0 });
                gsap.set('.org-node-card', { opacity: 0, scale: 0.95 });

                // Phase 01: Atmosphere Reveal
                tl.to('#org-chart .blueprint-grid-bg', { opacity: 1, duration: 0.9 })
                    .to('#org-chart .technical-drawing-overlay', { opacity: 1, duration: 0.9 }, '<')
                    .to('#org-chart .section-header-editorial', { opacity: 1, y: 0, duration: 0.8, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' }, '-=0.6');

                // Phase 02: Board Node Construction
                tl.to('.board-node', { opacity: 1, scale: 1, borderColor: 'var(--card-border)', duration: 0.65, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' })
                    .to('.board-node', { boxShadow: '0 0 20px rgba(212, 175, 55, 0.4)', duration: 0.25, yoyo: true, repeat: 1 });

                // Phase 03: Trunk 1 (Board to CEO)
                const links = document.querySelectorAll('.org-link-vertical');
                if (links.length >= 2) {
                    tl.to(links[0], { scaleY: 1, transformOrigin: 'top center', duration: 0.35, ease: 'none' });
                }

                // Phase 04: CEO Node Construction
                tl.to('.ceo-node', { opacity: 1, scale: 1, borderColor: 'var(--card-border)', duration: 0.65, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' })
                    .to('.ceo-node', { boxShadow: '0 0 20px rgba(212, 175, 55, 0.4)', duration: 0.25, yoyo: true, repeat: 1 });

                // Phase 05: Trunk 2 (CEO to Director)
                if (links.length >= 2) {
                    tl.to(links[1], { scaleY: 1, transformOrigin: 'top center', duration: 0.35, ease: 'none' });
                }

                // Executive Director Node Construction
                tl.to('.director-node', { opacity: 1, scale: 1, borderColor: 'rgba(212, 175, 55, 0.4)', duration: 0.65, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' })
                    .to('.director-node', { boxShadow: '0 0 20px rgba(212, 175, 55, 0.4)', duration: 0.25, yoyo: true, repeat: 1 });

                // Phase 06 & 07: SVG Connector line drawings & sequential card reveals
                appendAnimateConnectorPaths(tl);

                // Final Stabilization pulse
                tl.to('.org-leadership-node, .org-node-card', {
                    boxShadow: '0 0 15px rgba(212, 175, 55, 0.25)',
                    duration: 0.5,
                    yoyo: true,
                    repeat: 1
                });
            } else {
                // Mobile Vertical Tree Animation Timeline
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: '#org-chart',
                        start: 'top 75%',
                        toggleActions: 'play none none none',
                        once: true,
                        onComplete: () => {
                            window.orgEntranceCompleted = true;
                            document.getElementById('org-chart')?.classList.add('org-entrance-done');
                        }
                    }
                });

                // Set initial mobile hidden state
                gsap.set('#org-chart .blueprint-grid-bg', { opacity: 0 });
                gsap.set('#org-chart .technical-drawing-overlay', { opacity: 0 });
                gsap.set('#org-chart .section-header-editorial', { opacity: 0, y: 25 });
                gsap.set('.org-mobile-tree .org-tree-node, .org-mobile-tree .org-tree-sector-header', { opacity: 0, scale: 0.95 });
                gsap.set('.org-mobile-tree .org-tree-connector-vertical', { scaleY: 0 });
                gsap.set('.org-mobile-tree .org-tree-trunk-line', { scaleY: 0 });
                gsap.set('.org-mobile-tree .org-tree-department-wrapper', { '--branch-width': '0px' });

                // 1. Atmosphere reveal
                tl.to('#org-chart .blueprint-grid-bg', { opacity: 1, duration: 0.7 })
                    .to('#org-chart .technical-drawing-overlay', { opacity: 1, duration: 0.7 }, '<')
                    .to('#org-chart .section-header-editorial', { opacity: 1, y: 0, duration: 0.7, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' }, '-=0.4');

                // 2. Level 1 Node (Board)
                tl.to('.org-mobile-tree #m-node-board', { opacity: 1, scale: 1, duration: 0.5, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' })
                    .to('.org-mobile-tree #m-node-board', { boxShadow: '0 0 15px rgba(212, 175, 55, 0.3)', duration: 0.2, yoyo: true, repeat: 1 });

                // 3. Connector 1
                tl.to('.org-mobile-tree .c1', { scaleY: 1, transformOrigin: 'top center', duration: 0.3, ease: 'none' });

                // 4. Level 2 Node (CEO)
                tl.to('.org-mobile-tree #m-node-ceo', { opacity: 1, scale: 1, duration: 0.5, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' })
                    .to('.org-mobile-tree #m-node-ceo', { boxShadow: '0 0 15px rgba(212, 175, 55, 0.3)', duration: 0.2, yoyo: true, repeat: 1 });

                // 5. Connector 2
                tl.to('.org-mobile-tree .c2', { scaleY: 1, transformOrigin: 'top center', duration: 0.3, ease: 'none' });

                // 6. Level 3 Node (Director)
                tl.to('.org-mobile-tree #m-node-director', { opacity: 1, scale: 1, duration: 0.5, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' })
                    .to('.org-mobile-tree #m-node-director', { boxShadow: '0 0 15px rgba(212, 175, 55, 0.3)', duration: 0.2, yoyo: true, repeat: 1 });

                // 7. Connector 3
                tl.to('.org-mobile-tree .c3', { scaleY: 1, transformOrigin: 'top center', duration: 0.3, ease: 'none' });

                // 8. Sector 1 Header
                tl.to('.org-mobile-tree .sec-1', { opacity: 1, scale: 1, duration: 0.45, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' });

                // 9. Sector 2 Header
                tl.to('.org-mobile-tree .sec-2', { opacity: 1, scale: 1, duration: 0.45, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' });

                // 10. Final mobile visible elements glow pulse
                tl.to('.org-mobile-tree .org-tree-node:not(.level-4), .org-mobile-tree .org-tree-sector-header', {
                    boxShadow: '0 0 12px rgba(212, 175, 55, 0.3)',
                    duration: 0.45,
                    yoyo: true,
                    repeat: 1
                });
            }
        }

        // SVG Connector Animate function
        function appendAnimateConnectorPaths(timeline) {
            const svg = document.getElementById('orgConnectorSvg');
            if (!svg) return;

            svg.innerHTML = ''; // Reset

            const director = document.getElementById('directorNode');
            const row1 = document.getElementById('orgDesktopRow1');
            const row2 = document.getElementById('orgDesktopRow2');
            const container = document.querySelector('.relative-org-container');

            if (!director || !row1 || !row2 || !container) return;

            const dirPos = getRelativePos(director, container);
            const r1Pos = getRelativePos(row1, container);
            const r2Pos = getRelativePos(row2, container);

            const dirBottomX = dirPos.left + director.offsetWidth / 2;
            const dirBottomY = dirPos.top + director.offsetHeight;

            const r1TopY = r1Pos.top;
            const r2TopY = r2Pos.top;

            const trunk1Y = dirBottomY + (r1TopY - dirBottomY) / 2;
            const trunk2Y = r1Pos.top + row1.offsetHeight + (r2TopY - (r1Pos.top + row1.offsetHeight)) / 2;

            const cardsRow1 = row1.querySelectorAll('.org-node-card');
            const cardsRow2 = row2.querySelectorAll('.org-node-card');

            // Internal helper to create paths with stroke dash offset
            function createPath(d, className) {
                const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                path.setAttribute('d', d);
                path.setAttribute('stroke', 'rgba(212, 175, 55, 0.25)');
                path.setAttribute('stroke-width', '1.5');
                path.setAttribute('fill', 'none');
                if (className) path.setAttribute('class', className);
                svg.appendChild(path);

                const length = path.getTotalLength();
                path.style.strokeDasharray = length;
                path.style.strokeDashoffset = length;
                return path;
            }

            // Internal helper to create gold junction indicator dots
            function createJunctionDot(cx, cy) {
                const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                dot.setAttribute('cx', cx);
                dot.setAttribute('cy', cy);
                dot.setAttribute('r', '4');
                dot.setAttribute('fill', 'var(--gold-accent)');
                dot.style.opacity = '0';
                dot.style.transform = 'scale(0)';
                dot.style.transformOrigin = `${cx}px ${cy}px`;
                svg.appendChild(dot);
                return dot;
            }

            // 1. Trunk 1 drawing (Director bottom center -> Row 1 horizontal trunk line)
            const trunk1 = createPath(`M ${dirBottomX} ${dirBottomY} L ${dirBottomX} ${trunk1Y}`, 'trunk-1-path');
            timeline.to(trunk1, { strokeDashoffset: 0, duration: 0.45, ease: 'none' });

            // Pulse center junction dot
            const dot1 = createJunctionDot(dirBottomX, trunk1Y);
            timeline.to(dot1, { opacity: 1, scale: 1.5, duration: 0.15, ease: 'power1.out' })
                .to(dot1, { scale: 1, duration: 0.1, ease: 'power1.in' });

            // Row 1 Outward branching lines & drop reveals
            if (cardsRow1.length > 0) {
                const firstCardPos = getRelativePos(cardsRow1[0], container);
                const lastCardPos = getRelativePos(cardsRow1[cardsRow1.length - 1], container);
                const startX = firstCardPos.left + cardsRow1[0].offsetWidth / 2;
                const endX = lastCardPos.left + cardsRow1[cardsRow1.length - 1].offsetWidth / 2;

                const leftBranch1 = createPath(`M ${dirBottomX} ${trunk1Y} L ${startX} ${trunk1Y}`, 'branch-1-left');
                const rightBranch1 = createPath(`M ${dirBottomX} ${trunk1Y} L ${endX} ${trunk1Y}`, 'branch-1-right');

                // Animate horizontal branch lines outward from the center in parallel
                timeline.to([leftBranch1, rightBranch1], { strokeDashoffset: 0, duration: 0.5, ease: 'power1.inOut' }, '-=0.1');

                // Staggered drops and card reveals
                cardsRow1.forEach((card, index) => {
                    const cardPos = getRelativePos(card, container);
                    const cardX = cardPos.left + card.offsetWidth / 2;
                    const cardY = cardPos.top;

                    const drop = createPath(`M ${cardX} ${trunk1Y} L ${cardX} ${cardY}`, `drop-1-${index}`);
                    timeline.to(drop, { strokeDashoffset: 0, duration: 0.25, ease: 'none' }, `r1-grow+=${index * 0.12}`);
                    timeline.fromTo(card,
                        { opacity: 0, scale: 0.92, y: 15, borderColor: 'rgba(212, 175, 55, 0)' },
                        { opacity: 1, scale: 1, y: 0, borderColor: 'var(--card-border)', duration: 0.45, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' },
                        `r1-grow+=${index * 0.12 + 0.1}`
                    );
                });
            }

            // 2. Trunk 2 drawing (Row 1 junction center -> Row 2 horizontal trunk line)
            const trunk2 = createPath(`M ${dirBottomX} ${trunk1Y} L ${dirBottomX} ${trunk2Y}`, 'trunk-2-path');
            timeline.to(trunk2, { strokeDashoffset: 0, duration: 0.45, ease: 'none' });

            // Pulse second center junction dot
            const dot2 = createJunctionDot(dirBottomX, trunk2Y);
            timeline.to(dot2, { opacity: 1, scale: 1.5, duration: 0.15, ease: 'power1.out' })
                .to(dot2, { scale: 1, duration: 0.1, ease: 'power1.in' });

            // Row 2 Outward branching lines & drop reveals
            if (cardsRow2.length > 0) {
                const firstCardPos2 = getRelativePos(cardsRow2[0], container);
                const lastCardPos2 = getRelativePos(cardsRow2[cardsRow2.length - 1], container);
                const startX2 = firstCardPos2.left + cardsRow2[0].offsetWidth / 2;
                const endX2 = lastCardPos2.left + cardsRow2[cardsRow2.length - 1].offsetWidth / 2;

                const leftBranch2 = createPath(`M ${dirBottomX} ${trunk2Y} L ${startX2} ${trunk2Y}`, 'branch-2-left');
                const rightBranch2 = createPath(`M ${dirBottomX} ${trunk2Y} L ${endX2} ${trunk2Y}`, 'branch-2-right');

                timeline.to([leftBranch2, rightBranch2], { strokeDashoffset: 0, duration: 0.5, ease: 'power1.inOut' }, '-=0.1');

                cardsRow2.forEach((card, index) => {
                    const cardPos = getRelativePos(card, container);
                    const cardX = cardPos.left + card.offsetWidth / 2;
                    const cardY = cardPos.top;

                    const drop = createPath(`M ${cardX} ${trunk2Y} L ${cardX} ${cardY}`, `drop-2-${index}`);
                    timeline.to(drop, { strokeDashoffset: 0, duration: 0.25, ease: 'none' }, `r2-grow+=${index * 0.12}`);
                    timeline.fromTo(card,
                        { opacity: 0, scale: 0.92, y: 15, borderColor: 'rgba(212, 175, 55, 0)' },
                        { opacity: 1, scale: 1, y: 0, borderColor: 'var(--card-border)', duration: 0.45, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' },
                        `r2-grow+=${index * 0.12 + 0.1}`
                    );
                });
            }
        }
    }

    // Setup Desktop hover paths and click events (re-attached after dynamic node injection)
    const desktopNodes = document.querySelectorAll('.org-node-card');
    desktopNodes.forEach(node => {
        node.addEventListener('mouseenter', () => {
            if (!window.orgEntranceCompleted) return;
            highlightConnectorPath(node);
            desktopNodes.forEach(n => {
                if (n !== node) n.classList.add('org-dimmed');
            });
            node.classList.add('org-active');
        });

        node.addEventListener('mouseleave', () => {
            removeHighlightPath();
            desktopNodes.forEach(n => n.classList.remove('org-dimmed'));
            node.classList.remove('org-active');
        });

        node.addEventListener('click', () => {
            const nodeId = node.getAttribute('data-id');
            openOrgModal(nodeId);
        });
    });

    function getDesktopNodeMarkup(d) {
        const isEn = document.documentElement.lang === 'en' || window.location.pathname.includes('index-en.html');
        const title = isEn ? (d.en || d.name) : d.name;
        const enLabel = (!isEn && d.en) ? `<span class="node-card-en">${d.en}</span>` : '';
        const ctaText = isEn ? 'View Responsibilities' : 'عرض المسؤوليات';
        const chevron = isEn ? 'fa-chevron-right' : 'fa-chevron-left';
        return `
            <div class="org-node-card" data-id="${d.id}" id="node-${d.id}">
                <div class="node-corner-accent top-left"></div>
                <div class="node-corner-accent top-right"></div>
                <div class="node-corner-accent bottom-left"></div>
                <div class="node-corner-accent bottom-right"></div>
                <div class="node-card-header">
                    <div class="node-card-icon"><i class="fa-solid ${d.icon}"></i></div>
                    <div class="node-card-title-group">
                        <h4>${title}</h4>
                        ${enLabel}
                    </div>
                </div>
                <div class="node-card-cta">
                    <span>${ctaText}</span> <i class="fa-solid ${chevron}"></i>
                </div>
            </div>
        `;
    }

    // Modal controls for Org Chart
    const orgModal = document.getElementById('orgNodeModal');
    const orgModalTitle = document.getElementById('orgModalTitle');
    const orgModalSubtitle = document.getElementById('orgModalSubtitle');
    const orgModalList = document.getElementById('orgModalList');
    const orgModalClose = document.getElementById('orgModalCloseBtn');
    const orgModalBackdrop = document.getElementById('orgModalBackdrop');

    function openOrgModal(nodeId) {
        const data = orgChartData.find(d => d.id === nodeId);
        if (!data || !orgModal) return;

        const isEn = document.documentElement.lang === 'en' || window.location.pathname.includes('index-en.html');
        const title = isEn ? (data.en || data.name) : data.name;
        const subtitle = isEn ? '' : (data.en || '');
        const listItems = isEn ? (data.responsibilitiesEn || data.responsibilities) : data.responsibilities;

        orgModalTitle.textContent = title;
        orgModalSubtitle.textContent = subtitle;
        orgModalList.innerHTML = listItems.map(r => `<li><i class="fa-regular fa-circle-check"></i> ${r}</li>`).join('');

        orgModal.style.display = 'flex';
        orgModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        gsap.killTweensOf([orgModal, '#orgModalBackdrop', '.org-modal-container']);
        gsap.fromTo(orgModal, { opacity: 0 }, { opacity: 1, duration: 0.3 });
        gsap.fromTo('#orgModalBackdrop', { opacity: 0 }, { opacity: 1, duration: 0.3 });
        gsap.fromTo('.org-modal-container',
            { opacity: 0, scale: 0.95, y: 30 },
            { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'back.out(1.2)' }
        );
    }

    function closeOrgModal() {
        if (!orgModal) return;
        orgModal.setAttribute('aria-hidden', 'true');

        gsap.to('.org-modal-container', {
            opacity: 0,
            scale: 0.95,
            y: 30,
            duration: 0.35,
            ease: 'power2.inOut'
        });
        gsap.to('#orgModalBackdrop', { opacity: 0, duration: 0.3 });
        gsap.to(orgModal, {
            opacity: 0,
            duration: 0.3,
            onComplete: () => {
                orgModal.style.display = 'none';
                document.body.style.overflow = '';
            }
        });
    }

    if (orgModalClose && orgModalBackdrop) {
        orgModalClose.addEventListener('click', closeOrgModal);
        orgModalBackdrop.addEventListener('click', closeOrgModal);
    }

    // Helper function to get relative position of an element to a container
    function getRelativePos(element, container) {
        let top = 0;
        let left = 0;
        let current = element;
        while (current && current !== container) {
            top += current.offsetTop;
            left += current.offsetLeft;
            current = current.offsetParent;
        }
        return { top, left };
    }

    // SVG Connector Drawing logic
    function drawConnectorLines() {
        const svg = document.getElementById('orgConnectorSvg');
        if (!svg || window.innerWidth <= 1024) return;
        if (!window.orgEntranceCompleted) return;

        svg.innerHTML = ''; // Clear previous

        const director = document.getElementById('directorNode');
        const row1 = document.getElementById('orgDesktopRow1');
        const row2 = document.getElementById('orgDesktopRow2');
        const container = document.querySelector('.relative-org-container');

        if (!director || !row1 || !row2 || !container) return;

        const dirPos = getRelativePos(director, container);
        const r1Pos = getRelativePos(row1, container);
        const r2Pos = getRelativePos(row2, container);

        const dirBottomX = dirPos.left + director.offsetWidth / 2;
        const dirBottomY = dirPos.top + director.offsetHeight;

        const r1TopY = r1Pos.top;
        const r2TopY = r2Pos.top;

        const trunk1Y = dirBottomY + (r1TopY - dirBottomY) / 2;
        const trunk2Y = r1Pos.top + row1.offsetHeight + (r2TopY - (r1Pos.top + row1.offsetHeight)) / 2;

        const cardsRow1 = row1.querySelectorAll('.org-node-card');
        const cardsRow2 = row2.querySelectorAll('.org-node-card');

        let pathD = '';

        // Executive Director bottom connector vertical trunk
        pathD += `M ${dirBottomX} ${dirBottomY} L ${dirBottomX} ${trunk1Y} `;

        // Row 1 Horizontal connector
        if (cardsRow1.length > 0) {
            const firstCardPos = getRelativePos(cardsRow1[0], container);
            const lastCardPos = getRelativePos(cardsRow1[cardsRow1.length - 1], container);
            const startX = firstCardPos.left + cardsRow1[0].offsetWidth / 2;
            const endX = lastCardPos.left + cardsRow1[cardsRow1.length - 1].offsetWidth / 2;

            pathD += `M ${startX} ${trunk1Y} L ${endX} ${trunk1Y} `;

            cardsRow1.forEach(card => {
                const cardPos = getRelativePos(card, container);
                const cardX = cardPos.left + card.offsetWidth / 2;
                const cardY = cardPos.top;
                pathD += `M ${cardX} ${trunk1Y} L ${cardX} ${cardY} `;
            });
        }

        // Mid-Trunk down to Row 2
        pathD += `M ${dirBottomX} ${trunk1Y} L ${dirBottomX} ${trunk2Y} `;

        // Row 2 Horizontal connector
        if (cardsRow2.length > 0) {
            const firstCardPos = getRelativePos(cardsRow2[0], container);
            const lastCardPos = getRelativePos(cardsRow2[cardsRow2.length - 1], container);
            const startX = firstCardPos.left + cardsRow2[0].offsetWidth / 2;
            const endX = lastCardPos.left + cardsRow2[cardsRow2.length - 1].offsetWidth / 2;

            pathD += `M ${startX} ${trunk2Y} L ${endX} ${trunk2Y} `;

            cardsRow2.forEach(card => {
                const cardPos = getRelativePos(card, container);
                const cardX = cardPos.left + card.offsetWidth / 2;
                const cardY = cardPos.top;
                pathD += `M ${cardX} ${trunk2Y} L ${cardX} ${cardY} `;
            });
        }

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', pathD);
        path.setAttribute('stroke', 'rgba(212, 175, 55, 0.18)');
        path.setAttribute('stroke-width', '1.5');
        path.setAttribute('fill', 'none');
        path.setAttribute('id', 'connectorPath');
        svg.appendChild(path);
    }

    function highlightConnectorPath(card) {
        const svg = document.getElementById('orgConnectorSvg');
        if (!svg || window.innerWidth <= 1024) return;

        const oldHighlight = document.getElementById('highlightPath');
        if (oldHighlight) oldHighlight.remove();

        const director = document.getElementById('directorNode');
        const row = card.closest('.org-grid-row');
        const container = document.querySelector('.relative-org-container');

        if (!director || !row || !container) return;

        const dirPos = getRelativePos(director, container);
        const cardPos = getRelativePos(card, container);

        const dirBottomX = dirPos.left + director.offsetWidth / 2;
        const dirBottomY = dirPos.top + director.offsetHeight;

        const cardX = cardPos.left + card.offsetWidth / 2;
        const cardY = cardPos.top;

        let pathD = '';

        if (row.classList.contains('row-1')) {
            const row1 = document.getElementById('orgDesktopRow1');
            const r1Pos = getRelativePos(row1, container);
            const trunkY = dirBottomY + (r1Pos.top - dirBottomY) / 2;

            pathD += `M ${dirBottomX} ${dirBottomY} L ${dirBottomX} ${trunkY} L ${cardX} ${trunkY} L ${cardX} ${cardY}`;
        } else {
            const row1 = document.getElementById('orgDesktopRow1');
            const row2 = document.getElementById('orgDesktopRow2');
            const r1Pos = getRelativePos(row1, container);
            const r2Pos = getRelativePos(row2, container);
            const trunk2Y = r1Pos.top + row1.offsetHeight + (r2Pos.top - (r1Pos.top + row1.offsetHeight)) / 2;

            pathD += `M ${dirBottomX} ${dirBottomY} L ${dirBottomX} ${trunk2Y} L ${cardX} ${trunk2Y} L ${cardX} ${cardY}`;
        }

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', pathD);
        path.setAttribute('stroke', '#d4af37'); // Warm Gold
        path.setAttribute('stroke-width', '2.5');
        path.setAttribute('fill', 'none');
        path.setAttribute('id', 'highlightPath');
        svg.appendChild(path);
    }

    function removeHighlightPath() {
        const highlight = document.getElementById('highlightPath');
        if (highlight) highlight.remove();
    }

    // Call layout and connectors on load and resize
    window.addEventListener('load', drawConnectorLines);
    window.addEventListener('resize', drawConnectorLines);
    setTimeout(drawConnectorLines, 500);

    /* --- CREDENTIALS SECTION LOGIC --- */
    const isEnCert = document.documentElement.lang === 'en' || window.location.pathname.includes('index-en.html');

    const credentialsData = [
        {
            title: "شهادة السجل التجاري",
            titleEn: "Commercial Registration Certificate",
            type: "وثيقة رسمية",
            typeEn: "Official Document",
            theme: "theme-green",
            issuer: "وزارة التجارة - المملكة العربية السعودية",
            issuerEn: "Ministry of Commerce - Kingdom of Saudi Arabia",
            icon: "fa-building-columns",
            pdf: "assets/documents/certificate1.pdf",
            preview: "assets/certificates/certificate1.webp"
        },
        {
            title: "شهادة تسجيل في ضريبة القيمة المضافة",
            titleEn: "VAT Registration Certificate",
            type: "وثيقة رسمية",
            typeEn: "Official Document",
            theme: "theme-navy",
            issuer: "هيئة الزكاة والضريبة والجمارك",
            issuerEn: "Zakat, Tax and Customs Authority (ZATCA)",
            icon: "fa-receipt",
            pdf: "assets/documents/certificate2.pdf",
            preview: "assets/certificates/certificate2.webp"
        },
        {
            title: "شهادة ISO/IEC 27001:2022",
            titleEn: "ISO/IEC 27001:2022 Certification",
            subtitle: "نظام إدارة أمن المعلومات (ISMS)",
            subtitleEn: "Information Security Management System (ISMS)",
            type: "شهادة دولية",
            typeEn: "International Certification",
            theme: "theme-navy",
            issuer: "Magnitude Management Services Pvt. Ltd.",
            issuerEn: "Magnitude Management Services Pvt. Ltd.",
            icon: "fa-shield-halved",
            pdf: "assets/documents/certificate3.pdf",
            preview: "assets/certificates/certificate3.webp"
        },
        {
            title: "شهادة ISO 14001:2015",
            titleEn: "ISO 14001:2015 Certification",
            subtitle: "نظام إدارة البيئة (EMS)",
            subtitleEn: "Environmental Management System (EMS)",
            type: "شهادة دولية",
            typeEn: "International Certification",
            theme: "theme-green",
            issuer: "Magnitude Management Services Pvt. Ltd.",
            issuerEn: "Magnitude Management Services Pvt. Ltd.",
            icon: "fa-leaf",
            pdf: "assets/documents/certificate5.pdf",
            preview: "assets/certificates/certificate5.webp"
        },
        {
            title: "شهادة ISO 41001:2018",
            titleEn: "ISO 41001:2018 Certification",
            subtitle: "نظام إدارة المرافق (FMS)",
            subtitleEn: "Facility Management System (FMS)",
            type: "شهادة دولية",
            typeEn: "International Certification",
            theme: "theme-gold",
            issuer: "Magnitude Management Services Pvt. Ltd.",
            issuerEn: "Magnitude Management Services Pvt. Ltd.",
            icon: "fa-toolbox",
            pdf: "assets/documents/certificate4.pdf",
            preview: "assets/certificates/certificate4.webp"
        },
        {
            title: "شهادة ISO 45001:2018",
            titleEn: "ISO 45001:2018 Certification",
            subtitle: "نظام إدارة الصحة والسلامة المهنية",
            subtitleEn: "Occupational Health & Safety Management System",
            type: "شهادة دولية",
            typeEn: "International Certification",
            theme: "theme-red",
            issuer: "Magnitude Management Services Pvt. Ltd.",
            issuerEn: "Magnitude Management Services Pvt. Ltd.",
            icon: "fa-helmet-safety",
            pdf: "assets/documents/certificate6.pdf",
            preview: "assets/certificates/certificate6.webp"
        },
        {
            title: "شهادة ISO 20000-1:2018",
            titleEn: "ISO 20000-1:2018 Certification",
            subtitle: "نظام إدارة خدمات تقنية المعلومات",
            subtitleEn: "IT Service Management System (ITSMS)",
            type: "شهادة دولية",
            typeEn: "International Certification",
            theme: "theme-purple",
            issuer: "Magnitude Management Services Pvt. Ltd.",
            issuerEn: "Magnitude Management Services Pvt. Ltd.",
            icon: "fa-network-wired",
            pdf: "assets/documents/certificate7.pdf",
            preview: "assets/certificates/certificate7.webp"
        },
        {
            title: "شهادة ISO 20000-1:2018",
            titleEn: "ISO 20000-1:2018 Certification",
            subtitle: "نظام إدارة خدمات تقنية المعلومات",
            subtitleEn: "IT Service Management System (ITSMS)",
            type: "شهادة دولية",
            typeEn: "International Certification",
            theme: "theme-purple",
            issuer: "Magnitude Management Services Pvt. Ltd.",
            issuerEn: "Magnitude Management Services Pvt. Ltd.",
            icon: "fa-network-wired",
            pdf: "assets/documents/certificate8.pdf",
            preview: "assets/certificates/certificate8.webp"
        }
    ];

    const credentialsWrapper = document.getElementById('credentialsWrapper');
    if (credentialsWrapper) {
        credentialsWrapper.innerHTML = credentialsData.map(doc => {
            const title = isEnCert ? (doc.titleEn || doc.title) : doc.title;
            const subtitle = isEnCert ? (doc.subtitleEn || doc.subtitle) : doc.subtitle;
            const btnText = isEnCert ? 'View Original Document' : 'عرض الوثيقة الأصلية';
            const countryText = isEnCert ? 'Kingdom of Saudi Arabia<br>Elite Integrated Business Co.' : 'المملكة العربية السعودية<br>شركة إيليت إنتيغريتد بيزنس';
            const subtitleHtml = subtitle ? `<h5>${subtitle}</h5>` : '';

            // Choose between Image preview and CSS mockup preview
            const previewHtml = doc.preview ? `
                <div class="cert-preview-image-container">
                    <img src="${doc.preview}" alt="${title}" class="cert-preview-img" loading="lazy" width="400" height="565">
                </div>
            ` : `
                <!-- Framed Mini-Document Preview (Pure CSS) -->
                <div class="cert-preview-frame ${doc.theme}">
                    <div class="cert-preview-header">
                        <i class="fa-solid ${doc.icon}"></i>
                        <span>EIB OFFICIAL REGISTER</span>
                    </div>
                    <div class="cert-preview-body">
                        <h4>${title}</h4>
                        ${subtitleHtml}
                        <p>${countryText}</p>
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
                                ${btnText} <i class="fa-solid fa-arrow-up-right-from-square"></i>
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

// EIB Hero Slider + Premium Thumbnail Preview + Lightbox
function initHeroSlider() {
    const slider = document.querySelector('.hero-slider');
    if (!slider) return;

    const slides = document.querySelectorAll('.hero-slide');
    let currentIndex = 0;
    const slideCount = slides.length;
    const intervalTime = 5000; // 5 seconds
    let slideInterval;
    let isTransitioning = false;

    // Extract image URLs from slides
    const heroImages = Array.from(slides).map(slide => {
        const imgEl = slide.querySelector('.hero-slide-img');
        if (!imgEl) return '';
        const dataBg = imgEl.getAttribute('data-bg');
        if (dataBg) return dataBg;
        const styleBg = imgEl.style.backgroundImage;
        if (styleBg) {
            const match = styleBg.match(/url\(['"]?(.*?)['"]?\)/);
            if (match) return match[1];
        }
        return '';
    }).filter(url => url !== '');

    // Preload slide images
    function preloadAllImages() {
        slides.forEach((slide) => {
            const imgEl = slide.querySelector('.hero-slide-img');
            if (imgEl && imgEl.dataset.bg) {
                const img = new Image();
                img.src = imgEl.dataset.bg;
                img.onload = () => {
                    imgEl.style.backgroundImage = `url('${imgEl.dataset.bg}')`;
                    imgEl.removeAttribute('data-bg');
                };
            }
        });
    }

    if (document.readyState === 'complete') {
        preloadAllImages();
    } else {
        window.addEventListener('load', preloadAllImages);
    }

    // === Lightbox DOM ===
    const lightbox = document.getElementById('heroLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
    const lightboxPrevBtn = document.getElementById('lightboxPrevBtn');
    const lightboxNextBtn = document.getElementById('lightboxNextBtn');
    const lightboxBackdrop = document.getElementById('lightboxBackdrop');

    let lightboxIndex = 0;

    function openLightbox(index) {
        if (!lightbox || !lightboxImg) return;
        lightboxIndex = index;
        updateLightboxContent();
        document.documentElement.classList.add('lightbox-active');
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        stopTimer();
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.documentElement.classList.remove('lightbox-active');
        // Sync slider to whichever image was last viewed in lightbox
        if (currentIndex !== lightboxIndex) {
            showSlide(lightboxIndex);
        }
        startTimer();
    }

    function updateLightboxContent() {
        if (!lightboxImg || !lightboxCounter) return;
        lightboxImg.src = heroImages[lightboxIndex];
        const padCur = String(lightboxIndex + 1).padStart(2, '0');
        const padTot = String(slideCount).padStart(2, '0');
        lightboxCounter.textContent = `${padCur} / ${padTot}`;
    }

    function nextLightbox() {
        lightboxIndex = (lightboxIndex + 1) % slideCount;
        updateLightboxContent();
    }

    function prevLightbox() {
        lightboxIndex = (lightboxIndex - 1 + slideCount) % slideCount;
        updateLightboxContent();
    }

    // Lightbox event listeners
    if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
    if (lightboxPrevBtn) lightboxPrevBtn.addEventListener('click', prevLightbox);
    if (lightboxNextBtn) lightboxNextBtn.addEventListener('click', nextLightbox);

    // === Dynamic Thumbnail Strip ===
    const thumbnailsContainer = document.getElementById('heroThumbnails');
    if (thumbnailsContainer && heroImages.length > 0) {
        const strip = thumbnailsContainer.querySelector('.hero-thumbnails-strip');
        if (strip) {
            heroImages.forEach((imgUrl, idx) => {
                const btn = document.createElement('button');
                btn.className = `hero-thumbnail ${idx === 0 ? 'active' : ''}`;
                btn.setAttribute('data-index', idx);
                btn.setAttribute('aria-label', `View Image ${idx + 1}`);
                btn.innerHTML = `
                    <img src="${imgUrl}" alt="Thumbnail ${idx + 1}">
                    <span class="thumbnail-cue"><i class="fa-solid fa-magnifying-glass-plus"></i></span>
                `;
                // Click ANY thumbnail → open lightbox for that image
                btn.addEventListener('click', () => {
                    openLightbox(idx);
                });
                strip.appendChild(btn);
            });
        }
    }

    // === Slide Navigation ===
    function showSlide(index) {
        if (isTransitioning) return;
        isTransitioning = true;

        // Ensure target image is loaded
        const targetSlide = slides[index];
        const imgEl = targetSlide.querySelector('.hero-slide-img');
        if (imgEl && imgEl.dataset.bg) {
            imgEl.style.backgroundImage = `url('${imgEl.dataset.bg}')`;
            imgEl.removeAttribute('data-bg');
        }

        // Deactivate current slide
        slides[currentIndex].classList.remove('active');

        // Activate new slide
        currentIndex = index;
        slides[currentIndex].classList.add('active');

        // Sync thumbnails without jumping window scroll
        const thumbnailButtons = document.querySelectorAll('.hero-thumbnail');
        thumbnailButtons.forEach((btn, btnIdx) => {
            if (btnIdx === currentIndex) {
                btn.classList.add('active');
                if (thumbnailsContainer) {
                    const strip = thumbnailsContainer.querySelector('.hero-thumbnails-strip');
                    if (strip) {
                        const btnLeft = btn.offsetLeft;
                        const btnWidth = btn.offsetWidth;
                        const stripWidth = strip.offsetWidth;
                        strip.scrollTo({
                            left: btnLeft - (stripWidth / 2) + (btnWidth / 2),
                            behavior: 'smooth'
                        });
                    }
                }
            } else {
                btn.classList.remove('active');
            }
        });

        setTimeout(() => {
            isTransitioning = false;
        }, 1200);
    }

    function nextSlide() {
        const nextIdx = (currentIndex + 1) % slideCount;
        showSlide(nextIdx);
    }

    function prevSlide() {
        const prevIdx = (currentIndex - 1 + slideCount) % slideCount;
        showSlide(prevIdx);
    }

    // Auto Playback Timer
    function startTimer() {
        stopTimer();
        slideInterval = setInterval(nextSlide, intervalTime);
    }

    function stopTimer() {
        if (slideInterval) {
            clearInterval(slideInterval);
        }
    }

    // Touch Support for Mobile Swiping
    let touchStartX = 0;
    let touchEndX = 0;

    slider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    slider.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchEndX - touchStartX;
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                prevSlide();
            } else {
                nextSlide();
            }
            startTimer();
        }
    }

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        // If lightbox is open, handle lightbox navigation
        if (lightbox && lightbox.classList.contains('open')) {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                prevLightbox();
            } else if (e.key === 'ArrowRight') {
                nextLightbox();
            }
            return;
        }

        // Otherwise handle slider navigation if in viewport
        const rect = slider.getBoundingClientRect();
        const inViewport = rect.top < window.innerHeight && rect.bottom > 0;
        if (inViewport) {
            if (e.key === 'ArrowLeft') {
                nextSlide();
                startTimer();
            } else if (e.key === 'ArrowRight') {
                prevSlide();
                startTimer();
            }
        }
    });

    // Init timer
    startTimer();
}

// Mobile Hamburger & Full-Screen Menu Toggle
function initMobileMenu() {
    const toggleBtn = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    if (!toggleBtn || !navMenu) return;

    function closeMenu() {
        navMenu.classList.remove('active');
        toggleBtn.classList.remove('active');
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.documentElement.classList.remove('menu-open');
    }

    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = navMenu.classList.toggle('active');
        toggleBtn.classList.toggle('active', isOpen);
        toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        document.documentElement.classList.toggle('menu-open', isOpen);
    });

    // Close mobile menu when clicking any link inside it
    const menuLinks = navMenu.querySelectorAll('a');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    // Close when clicking outside of the menu
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
            closeMenu();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMenu();
        }
    });
}

// Initialize on DOM ready
function initFilterSliders() {
    setupFilterSlider('.sectors-nav-slider-wrapper', 'sectorScrollPrev', 'sectorScrollNext', 180);
    setupFilterSlider('.projects-filter-slider-wrapper', 'projectScrollPrev', 'projectScrollNext', 200);
}

// Initialize all DOM components
function initAll() {
    initMobileMenu();
    initFilterSliders();
    initHeroSlider();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
} else {
    initAll();
}

/* --- EIB Cinematic Preloader Implementation --- */
function initEibPreloader() {
    const preloader = document.getElementById('eibPreloader');
    if (!preloader) return;

    // Immediately lock body/html scroll
    document.documentElement.classList.add('preloader-active');

    // Accessibility check: prefers-reduced-motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Select all slide image placeholders
    const slideImgs = document.querySelectorAll('.hero-slide-img');
    const imagePromises = [];

    // Parallel preload all slider images
    slideImgs.forEach((imgEl) => {
        const bgUrl = imgEl.getAttribute('data-bg');
        if (bgUrl) {
            const promise = new Promise((resolve) => {
                const img = new Image();
                img.src = bgUrl;
                img.onload = () => {
                    imgEl.style.backgroundImage = `url('${bgUrl}')`;
                    imgEl.removeAttribute('data-bg');
                    resolve(bgUrl);
                };
                img.onerror = () => {
                    // Resolve anyway to prevent block
                    resolve(bgUrl);
                };
            });
            imagePromises.push(promise);
        }
    });

    // Minimum animation duration: 2500ms (or 100ms for accessibility override)
    const animationPromise = new Promise(resolve => setTimeout(resolve, prefersReduced ? 100 : 2500));

    // Fallback maximum timeout: 5000ms
    const timeoutPromise = new Promise(resolve => setTimeout(resolve, 5000));

    // Wait for EITHER the timeout OR (both preloads and the minimum animation time)
    const criticalLoadPromise = Promise.all([
        Promise.all(imagePromises),
        animationPromise
    ]);

    Promise.race([
        criticalLoadPromise,
        timeoutPromise
    ]).then(() => {
        revealWebsite();
    });

    function revealWebsite() {
        if (preloader.classList.contains('preloader-done')) return;

        // Trigger vertical split CSS transition
        preloader.classList.add('preloader-done');

        // Unlock viewport scroll
        document.documentElement.classList.remove('preloader-active');

        // Refresh ScrollTrigger metrics once panels fully slide away (1.2s transition)
        setTimeout(() => {
            if (window.ScrollTrigger) {
                ScrollTrigger.refresh();
            }
            // Remove preloader node from DOM
            preloader.remove();
        }, 1250);
    }
}

// Boot preloader immediately
initEibPreloader();
