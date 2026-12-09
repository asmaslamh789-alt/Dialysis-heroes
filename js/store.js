/* ==========================================================================
   DIALYSIS HEROES — Central Data Store, Privacy Enforcement & Demo Data
   ========================================================================== */
(function (window) {
  'use strict';

  var STORAGE_KEY = 'dialysis_heroes_store_v1';
  var ADMIN_SESSION_KEY = 'dh_admin_authenticated';

  var MESSAGE_CATEGORIES = [
    'رسائل تشجيع للأطفال',
    'رسائل تقدير للأبطال',
    'رسائل من فريق المشروع',
    'رسائل من المشاركين',
    'رسائل تحفيزية قصيرة',
    'رسائل مرتبطة بالإنجازات الصغيرة'
  ];

  var CERTIFICATE_TYPES = [
    'شهادة بطل الأمل',
    'شهادة الشجاعة',
    'شهادة المشاركة',
    'شهادة الإنجاز',
    'شهادة التميز',
    'شهادة صديق الأبطال'
  ];

  var HERO_TITLES = [
    'بطل الأمل',
    'قلب شجاع',
    'نجم التحدي',
    'صانع الابتسامة',
    'بطل الإبداع',
    'صديق الأبطال'
  ];

  var RESOURCE_CATEGORIES = [
    'أوراق تلوين تعليمية',
    'بطاقات تحفيزية للأطفال',
    'أوراق أنشطة تفاعلية',
    'صفحات تعليمية عن العناية الصحية العامة',
    'أوراق توعوية مبسطة عن صحة الكلى',
    'أنشطة لتنمية التفكير والتركيز',
    'ألعاب تعليمية قابلة للطباعة',
    'بطاقات أنا بطل',
    'أوراق كتابة ورسائل أمل',
    'أنشطة جماعية يمكن تنفيذها في الفعاليات'
  ];

  var DEFAULT_BADGES = [
    { id: 'participation', name: 'بطل المشاركة', desc: 'للمشاركة الدافئة في أنشطة المشروع وفعالياته.' },
    { id: 'hope-star', name: 'نجم الأمل', desc: 'لإلهام الآخرين بروح إيجابية ومليئة بالأمل.' },
    { id: 'friends-hero', name: 'صديق الأبطال', desc: 'لإرسال كلمات الدعم والتشجيع لبقية الأصدقاء.' },
    { id: 'smile-maker', name: 'صاحب الابتسامة', desc: 'لصناعة لحظات لطيفة وابتسامة في كل لقاء.' },
    { id: 'knowledge-explorer', name: 'مستكشف المعرفة', desc: 'لإتمام الأنشطة والموارد التعليمية الممتعة.' },
    { id: 'joy-creator', name: 'صانع الفرح', desc: 'للمشاركة في تحديات الإبداع والرسم الإيجابي.' }
  ];

  function createDefaultState() {
    return {
      isDemoDataset: true,
      settings: {
        heroTitle: 'كل طفل هنا بطل… وكل بطل يستحق الأمل',
        heroSubtitle: 'مشروع إنساني وتفاعلي يدعم الأطفال الأبطال في رحلة الغسيل الكلوي، ليمنحهم مساحة للأمل والتقدير والتعلّم والاحتفال بكل خطوة شجاعة.',
        statsMode: 'auto', // 'auto' calculates from actual records; 'custom' uses verified admin counts
        customStats: {
          heroesCount: 6,
          messagesCount: 10,
          certificatesCount: 4,
          resourcesCount: 10
        },
        allowHeroEncouragement: true,
        allowCertSharing: true,
        defaultSignature: 'فريق مشروع DIALYSIS HEROES',
        adminPassword: 'heroes2026',
        aboutIdea: 'وُلد مشروع DIALYSIS HEROES من قناعة بسيطة وعميقة: أن الطفل الذي يواجه تحدي جلسات الغسيل الكلوي لا ينبغي أن يُعرّف بمرضه أو جلساته، بل بقوته وشجاعته وإبداعه وقدرته على الحلم.',
        aboutMission: 'نهدف إلى بناء مساحة رقمية وإنسانية دافئة تدمج بين الدعم النفسي، والتقدير المعنوي، والتوعية المبسطة المناسبة للأطفال وأسرهم، عبر أدوات تفاعلية مثل صندوق الأمل والشهادات الرقمية والمكتبة التعليمية.',
        aboutBoxRole: 'يُعد صندوق الأمل (A Box of Hope) الجسر العاطفي الأجمل في المشروع؛ حيث يتحول الدعم المعنوي إلى تجربة ملموسة ومبهجة تصل إلى كل طفل في صورة رسالة صادقة تصنع ابتسامة وتذكره أنه ليس وحده.',
        teamMembers: [
          { id: 'tm-1', name: 'فريق الإشراف الإنساني (نموذج)', role: 'تنسيق الأنشطة ومراجعة رسائل الدعم', isPlaceholder: true },
          { id: 'tm-2', name: 'فريق التصميم والمحتوى التعليمي (نموذج)', role: 'إعداد الموارد القابلة للطباعة والشهادات', isPlaceholder: true },
          { id: 'tm-3', name: 'المتطوعون وأصدقاء الأبطال (نموذج)', role: 'تنظيم الفعاليات ورسائل صندوق الأمل', isPlaceholder: true }
        ]
      },
      badges: DEFAULT_BADGES,
      heroes: [
        {
          id: 'hero-1',
          displayName: 'زياد (نموذج تجريبي)',
          age: 9,
          ageGroup: '9-12',
          heroTitle: 'بطل الأمل',
          avatarId: 'rocket',
          photoDataUrl: '',
          nameConsent: true,
          ageConsent: true,
          photoConsent: false,
          allowEncouragement: true,
          visible: true,
          isSample: true,
          stars: 14,
          badges: ['hope-star', 'participation', 'smile-maker'],
          motto: 'أحب رسم الفضاء وتخيّل رحلات مليئة بالنجوم والألوان.',
          story: 'زياد طفل مبدع يعشق الرسم وتصميم المجسمات الورقية. في كل نشاط يشارك فيه، يحمل معه دفتر ألوانه ليشارك أصدقاءه رسومات تبعث البهجة والتفاؤل.',
          achievements: [
            'إتمام 3 أوراق تلوين إبداعية',
            'كتابة رسالة تشجيع في صندوق الأمل',
            'الحصول على شهادة بطل الأمل'
          ],
          createdAt: '2026-11-20'
        },
        {
          id: 'hero-2',
          displayName: 'ليان (نموذج تجريبي)',
          age: 11,
          ageGroup: '9-12',
          heroTitle: 'صانعة الابتسامة',
          avatarId: 'crown',
          photoDataUrl: '',
          nameConsent: true,
          ageConsent: true,
          photoConsent: false,
          allowEncouragement: true,
          visible: true,
          isSample: true,
          stars: 18,
          badges: ['smile-maker', 'friends-hero', 'knowledge-explorer'],
          motto: 'كلمة لطيفة واحدة قادرة على إضاءة يوم كامل.',
          story: 'تحب ليان كتابة القصص القصيرة وابتكار عبارات مشجعة لأصدقائها. تشارك في تحديات الأبطال الأسبوعية وتحب جمع النجوم الرقمية عند إنهاء كل قصة.',
          achievements: [
            'مشاركة قصتها الإيجابية مع أصدقاء المشروع',
            'إنهاء تحدي الكلمة الإيجابية',
            'الحصول على شهادة التميز'
          ],
          createdAt: '2026-11-23'
        },
        {
          id: 'hero-3',
          displayName: 'عمر (نموذج تجريبي)',
          age: 7,
          ageGroup: '5-8',
          heroTitle: 'قلب شجاع',
          avatarId: 'shield',
          photoDataUrl: '',
          nameConsent: true,
          ageConsent: true,
          photoConsent: false,
          allowEncouragement: true,
          visible: true,
          isSample: true,
          stars: 11,
          badges: ['participation', 'joy-creator'],
          motto: 'أحب بناء القلاع بالمكعبات واكتشاف الألغاز الجديدة.',
          story: 'عمر يستمتع بألعاب التركيز والمتاهات المطبوعة، ويحب أن يختار بطاقة جديدة من صندوق الأمل مع أسرته كل أسبوع.',
          achievements: [
            'إكمال نشاط متاهة النجوم',
            'الحصول على شهادة الشجاعة'
          ],
          createdAt: '2026-11-26'
        },
        {
          id: 'hero-4',
          displayName: 'نور (نموذج تجريبي)',
          age: 10,
          ageGroup: '9-12',
          heroTitle: 'نجم التحدي',
          avatarId: 'art',
          photoDataUrl: '',
          nameConsent: true,
          ageConsent: false, // Demonstrates respecting guardian choice not to show age publicly
          photoConsent: false,
          allowEncouragement: true,
          visible: true,
          isSample: true,
          stars: 16,
          badges: ['hope-star', 'knowledge-explorer', 'joy-creator'],
          motto: 'الألوان تجعل كل فكرة تبدو أقرب إلى التحقق.',
          story: 'تستمتع نور بالأشغال اليدوية وتصميم بطاقات التهنئة. اختارت عائلتها عدم عرض العمر التزامًا بتفضيل الخصوصية الكامل.',
          achievements: [
            'تصميم بطاقة أنا بطل وتلوينها',
            'مشاركة رسمة مبهجة في معرض الإنجازات'
          ],
          createdAt: '2026-11-28'
        },
        {
          id: 'hero-5',
          displayName: 'آدم (نموذج تجريبي)',
          age: 14,
          ageGroup: '13-17',
          heroTitle: 'صديق الأبطال',
          avatarId: 'garden',
          photoDataUrl: '',
          nameConsent: true,
          ageConsent: true,
          photoConsent: false,
          allowEncouragement: true,
          visible: true,
          isSample: true,
          stars: 20,
          badges: ['friends-hero', 'hope-star', 'participation'],
          motto: 'الهدوء والتركيز يصنعان أجمل الإنجازات.',
          story: 'يهتم آدم بالتصوير الفوتوغرافي للطبيعة والخط العربي، ويحب كتابة رسائل تشجيعية للأبطال الأصغر سنًا عبر صندوق الأمل.',
          achievements: [
            'كتابة 4 رسائل أمل معتمدة للأصدقاء',
            'الحصول على شهادة صديق الأبطال'
          ],
          createdAt: '2026-12-01'
        },
        {
          id: 'hero-6',
          displayName: 'سلمى (نموذج تجريبي)',
          age: 8,
          ageGroup: '5-8',
          heroTitle: 'بطل الإبداع',
          avatarId: 'sun',
          photoDataUrl: '',
          nameConsent: true,
          ageConsent: true,
          photoConsent: false,
          allowEncouragement: false, // Demonstrates admin toggle disabling direct hero messaging
          visible: true,
          isSample: true,
          stars: 12,
          badges: ['smile-maker', 'joy-creator'],
          motto: 'أحب زراعة البذور الصغيرة ومشاهدتها تكبر كل صباح.',
          story: 'سلمى تحب الطبيعة والطيور والأناشيد المبهجة، وتشارك في فعاليات التلوين الجماعية بروح مليئة باللطف.',
          achievements: [
            'إتمام تحدي رسم شيء يسعدني',
            'الحصول على شهادة المشاركة'
          ],
          createdAt: '2026-12-04'
        }
      ],
      hopeMessages: [
        {
          id: 'msg-1',
          text: 'أنت أقوى مما تتخيل، وكل خطوة تخطوها تستحق الاحتفال.',
          category: 'رسائل تشجيع للأطفال',
          sender: 'فريق DIALYSIS HEROES',
          anonymous: false,
          cardStyle: 'gold',
          targetHeroId: null,
          approved: true,
          pinned: true,
          createdAt: '2026-11-18'
        },
        {
          id: 'msg-2',
          text: 'وجودك يصنع فرقًا، وابتسامتك أجمل إنجاز.',
          category: 'رسائل تقدير للأبطال',
          sender: 'مشارك داعم',
          anonymous: true,
          cardStyle: 'teal',
          targetHeroId: null,
          approved: true,
          pinned: true,
          createdAt: '2026-11-19'
        },
        {
          id: 'msg-3',
          text: 'أنت بطل قصتك، وكل يوم يحمل فرصة جديدة للأمل.',
          category: 'رسائل من فريق المشروع',
          sender: 'فريق المشروع',
          anonymous: false,
          cardStyle: 'navy',
          targetHeroId: null,
          approved: true,
          pinned: true,
          createdAt: '2026-11-21'
        },
        {
          id: 'msg-4',
          text: 'لا تحتاج أن تكون خارقًا لتكون بطلًا، يكفي أنك تواصل المحاولة.',
          category: 'رسائل تحفيزية قصيرة',
          sender: 'صديق الأبطال',
          anonymous: true,
          cardStyle: 'coral',
          targetHeroId: null,
          approved: true,
          pinned: false,
          createdAt: '2026-11-24'
        },
        {
          id: 'msg-5',
          text: 'كل نجمة تضيفها اليوم هي دليل على إبداعك وصبرك الجميل. استمر يا بطل!',
          category: 'رسائل مرتبطة بالإنجازات الصغيرة',
          sender: 'أميرة — متطوعة',
          anonymous: false,
          cardStyle: 'gold',
          targetHeroId: 'hero-1',
          approved: true,
          pinned: false,
          createdAt: '2026-11-27'
        },
        {
          id: 'msg-6',
          text: 'قصصك القصيرة تجعل قلوبنا تبتسم دائمًا. فخورون جدًا بكِ يا ليان!',
          category: 'رسائل تقدير للأبطال',
          sender: 'نورة — مشاركة',
          anonymous: false,
          cardStyle: 'teal',
          targetHeroId: 'hero-2',
          approved: true,
          pinned: false,
          createdAt: '2026-11-29'
        },
        {
          id: 'msg-7',
          text: 'خطواتك الصغيرة تصنع حكاية كبيرة من الشجاعة، ونحن هنا نصفق لك في كل محطة.',
          category: 'رسائل من المشاركين',
          sender: 'مجهول',
          anonymous: true,
          cardStyle: 'white',
          targetHeroId: 'hero-3',
          approved: true,
          pinned: false,
          createdAt: '2026-12-01'
        },
        {
          id: 'msg-8',
          text: 'نور، إبداعك في الألوان يضيء معرض الأبطال كل أسبوع!',
          category: 'رسائل تشجيع للأطفال',
          sender: 'فريق المشروع',
          anonymous: false,
          cardStyle: 'gold',
          targetHeroId: 'hero-4',
          approved: true,
          pinned: false,
          createdAt: '2026-12-02'
        },
        {
          id: 'msg-9',
          text: 'صبرك وتفكيرك الهادئ قدوة جميلة لكل أصدقائك في المشروع.',
          category: 'رسائل من فريق المشروع',
          sender: 'فريق الإشراف',
          anonymous: false,
          cardStyle: 'teal',
          targetHeroId: 'hero-5',
          approved: true,
          pinned: false,
          createdAt: '2026-12-03'
        },
        {
          id: 'msg-10',
          text: 'تذكر دائمًا أن الغيوم تمر، وتبقى نجوم الشجاعة مضيئة في سمائك.',
          category: 'رسائل تحفيزية قصيرة',
          sender: 'مشارك داعم',
          anonymous: true,
          cardStyle: 'navy',
          targetHeroId: null,
          approved: true,
          pinned: false,
          createdAt: '2026-12-05'
        },
        {
          id: 'msg-pending-1',
          text: 'أرسل لكم باقة من التفاؤل والابتسامة الدائمة، أنتم أبطالنا الحقيقيون!',
          category: 'رسائل من المشاركين',
          sender: 'سارة (رسالة بانتظار المراجعة)',
          anonymous: false,
          cardStyle: 'teal',
          targetHeroId: null,
          approved: false,
          pinned: false,
          createdAt: '2026-12-06'
        }
      ],
      certificates: [
        {
          id: 'cert-1',
          serial: 'DH-2026-1041',
          childName: 'زياد (نموذج تجريبي)',
          heroTitle: 'بطل الأمل',
          certType: 'شهادة بطل الأمل',
          reason: 'تقديرًا لشجاعته وإبداعه في رسم لوحات الأمل ومشاركة الابتسامة مع أصدقائه.',
          template: 'royal-teal',
          issueDate: '2026-11-22',
          signature: 'فريق مشروع DIALYSIS HEROES'
        },
        {
          id: 'cert-2',
          serial: 'DH-2026-1042',
          childName: 'ليان (نموذج تجريبي)',
          heroTitle: 'صانعة الابتسامة',
          certType: 'شهادة التميز',
          reason: 'لتميزها في كتابة رسائل إيجابية ملهمة وإتمام تحديات الأبطال بروح متفائلة.',
          template: 'swiss-star',
          issueDate: '2026-11-26',
          signature: 'فريق مشروع DIALYSIS HEROES'
        },
        {
          id: 'cert-3',
          serial: 'DH-2026-1043',
          childName: 'عمر (نموذج تجريبي)',
          heroTitle: 'قلب شجاع',
          certType: 'شهادة الشجاعة',
          reason: 'تكريمًا لصموده وابتسامته الجميلة ومشاركته في أنشطة التركيز والإبداع.',
          template: 'turquoise-hope',
          issueDate: '2026-11-30',
          signature: 'فريق مشروع DIALYSIS HEROES'
        },
        {
          id: 'cert-4',
          serial: 'DH-2026-1201',
          childName: 'آدم (نموذج تجريبي)',
          heroTitle: 'صديق الأبطال',
          certType: 'شهادة صديق الأبطال',
          reason: 'لتشجيعه الدائم لأصدقائه ونشر روح الدعم والتعاون داخل صندوق الأمل.',
          template: 'hero-shield',
          issueDate: '2026-12-03',
          signature: 'فريق مشروع DIALYSIS HEROES'
        }
      ],
      resources: [
        {
          id: 'res-1',
          title: 'بطل النجوم والابتسامة — ورقة تلوين',
          category: 'أوراق تلوين تعليمية',
          ageGroup: '5-8',
          ageLabel: '5–8 سنوات',
          description: 'رسمة مفرغة عالية الوضوح لدرع الأبطال والنجوم والقلوب مناسبة للتلوين بالأقلام الخشبية أو المائية.',
          previewType: 'coloring',
          fileType: 'PDF — A4',
          views: 18,
          downloads: 12,
          uploadedPdfDataUrl: '',
          createdAt: '2026-11-15',
          sections: [
            'لوّن درع البطل بالأزرق الطبي والتركواز والذهبي.',
            'اكتب اسمك البطل أسفل الصفحة وعلّقها في غرفتك.'
          ]
        },
        {
          id: 'res-2',
          title: 'بطاقات الجيب الإيجابية — 4 بطاقات للقص',
          category: 'بطاقات تحفيزية للأطفال',
          ageGroup: 'all',
          ageLabel: 'جميع الأعمار',
          description: 'مجموعة من 4 بطاقات مشجعة جاهزة للقص والحفظ مع علامات قص واضحة وعبارات تبعث الطمأنينة.',
          previewType: 'cards',
          fileType: 'PDF — A4',
          views: 24,
          downloads: 15,
          uploadedPdfDataUrl: '',
          createdAt: '2026-11-17',
          sections: [
            'أنا شجاع وخطواتي تستحق الاحتفال.',
            'ابتسامتي تضيء يومي ويوم من حولي.',
            'كل يوم هو بداية جديدة للأمل واللعب.',
            'مع عائلتي وأصدقائي أنا بطل حقيقي.'
          ]
        },
        {
          id: 'res-3',
          title: 'مغامرة الأمل اليومية — ورقة أنشطة',
          category: 'أوراق أنشطة تفاعلية',
          ageGroup: '9-12',
          ageLabel: '9–12 سنة',
          description: 'ورقة نشاط ممتعة تجمع بين تدوين لحظة جميلة في اليوم ورسم رمز يعبر عن المشاعر الإيجابية.',
          previewType: 'activity',
          fileType: 'PDF — A4',
          views: 15,
          downloads: 9,
          uploadedPdfDataUrl: '',
          createdAt: '2026-11-19',
          sections: [
            '1. ما أجمل شيء أسعدني اليوم؟',
            '2. اكتب كلمة شكر لشخص وقف بجانبك.',
            '3. اختر نجمة ولوّنها مقابل كل إنجاز صغير حققته.'
          ]
        },
        {
          id: 'res-4',
          title: 'دليل العناية الصحية اليومية للبطل',
          category: 'صفحات تعليمية عن العناية الصحية العامة',
          ageGroup: 'all',
          ageLabel: 'الأطفال والأسر',
          description: 'إرشادات مبسطة ومحببة للأطفال حول النظافة الشخصية، غسل اليدين، الراحة والنوم الجيد بلغة مشجعة.',
          previewType: 'health',
          fileType: 'PDF — A4',
          views: 21,
          downloads: 14,
          uploadedPdfDataUrl: '',
          createdAt: '2026-11-21',
          sections: [
            'غسل اليدين بالماء والصابون لمدة 20 ثانية يحافظ على صحتنا.',
            'النوم المبكر يمنح جسمنا طاقة للعب والإبداع.',
            'الاستماع لنصائح الأسرة والفريق الطبي يجعلنا أقوى دائمًا.'
          ]
        },
        {
          id: 'res-5',
          title: 'تعرّف على صديقتيك الكليتين — دليل مبسط',
          category: 'أوراق توعوية مبسطة عن صحة الكلى',
          ageGroup: '9-12',
          ageLabel: '9–12 سنة',
          description: 'شرح بصري لطيف ومطمئن لوظيفة الكليتين في الجسم بطريقة مناسبة للأطفال دون مصطلحات طبية مخيفة.',
          previewType: 'kidney',
          fileType: 'PDF — A4',
          views: 29,
          downloads: 19,
          uploadedPdfDataUrl: '',
          createdAt: '2026-11-24',
          sections: [
            'تعمل الكليتان كفريق ذكي يساعد الجسم على البقاء نظيفًا ومتوازنًا.',
            'الجلسات والاهتمام الطبي هما وسيلة مساعدة لطيفة تدعم جسمك ليشعر بتحسن.',
            'اسأل أسرتك أو فريق الرعاية عن أي سؤال يدور في بالك دائمًا.'
          ]
        },
        {
          id: 'res-6',
          title: 'متاهة النجوم وتطابق الأشكال',
          category: 'أنشطة لتنمية التفكير والتركيز',
          ageGroup: '5-8',
          ageLabel: '5–8 سنوات',
          description: 'نشاط ذهني ممتع يساعد الطفل على تتبع المسار للوصول إلى صندوق الأمل مع تمرين لمطابقة الرموز.',
          previewType: 'maze',
          fileType: 'PDF — A4',
          views: 19,
          downloads: 13,
          uploadedPdfDataUrl: '',
          createdAt: '2026-11-26',
          sections: [
            'ساعد النجمة في الوصول إلى صندوق الأمل دون ملامسة الجدران.',
            'احسب عدد القلوب والنجوم المخبأة في اللوحة.'
          ]
        },
        {
          id: 'res-7',
          title: 'لعبة بينجو الأبطال (ابحث عن الرموز)',
          category: 'ألعاب تعليمية قابلة للطباعة',
          ageGroup: 'all',
          ageLabel: 'جميع الأعمار',
          description: 'شبكة لعب تفاعلية قابلة للطباعة يمكن لعبها مع العائلة أو الأصدقاء أثناء الأنشطة الجماعية.',
          previewType: 'bingo',
          fileType: 'PDF — A4',
          views: 17,
          downloads: 11,
          uploadedPdfDataUrl: '',
          createdAt: '2026-11-28',
          sections: [
            'ارسم دائرة على المربع عندما تشارك ابتسامة أو تنهي رسمة أو تسمع كلمة جميلة.',
            'عند إكمال صف من 3 مربعات تحصل على تحية بطل الأمل!'
          ]
        },
        {
          id: 'res-8',
          title: 'بطاقة التعريف الرسمية: أنا بطل!',
          category: 'بطاقات أنا بطل',
          ageGroup: 'all',
          ageLabel: 'جميع الأعمار',
          description: 'بطاقة مميزة يكتب فيها الطفل لقبه البطولي وهوايته المفضلة وأكثر ما يفخر به.',
          previewType: 'hero-id',
          fileType: 'PDF — A4',
          views: 26,
          downloads: 20,
          uploadedPdfDataUrl: '',
          createdAt: '2026-11-30',
          sections: [
            'اسمي / لقبي البطولي:',
            'هوايتي المفضلة:',
            'قوتي الخاصة هي: الشجاعة والصبر والابتسامة.'
          ]
        },
        {
          id: 'res-9',
          title: 'نموذج كتابة رسالة إلى صندوق الأمل',
          category: 'أوراق كتابة ورسائل أمل',
          ageGroup: '9-12',
          ageLabel: '9–12 سنة والأسر',
          description: 'ورقة مسطرة ومزينة بنجوم الأمل لكتابة رسالة دعم لصديق أو لطفل بطل ووضعها في صندوق الأمل.',
          previewType: 'letter',
          fileType: 'PDF — A4',
          views: 16,
          downloads: 10,
          uploadedPdfDataUrl: '',
          createdAt: '2026-12-02',
          sections: [
            'إلى البطل العزيز:',
            'أردت أن أخبرك اليوم أن...'
          ]
        },
        {
          id: 'res-10',
          title: 'دليل نشاط "دائرة الأمل" للفرق والفعاليات',
          category: 'أنشطة جماعية يمكن تنفيذها في الفعاليات',
          ageGroup: '13-17',
          ageLabel: 'الأسر والفرق التطوعية',
          description: 'دليل إرشادي عملي لتنفيذ فعالية إيجابية آمنة مع الأطفال تركز على صناعة بطاقات التشجيع والأمل.',
          previewType: 'group',
          fileType: 'PDF — A4',
          views: 14,
          downloads: 8,
          uploadedPdfDataUrl: '',
          createdAt: '2026-12-05',
          sections: [
            'الهدف: خلق بيئة آمنة ومبهجة يحتفل فيها كل طفل بإنجازه.',
            'الأدوات: بطاقات ملونة، أقلام أمان، صندوق هدايا مزين.',
            'المدة المقترحة: 30 دقيقة دون أي مجهود بدني شاق.'
          ]
        }
      ],
      challenges: [
        { id: 'ch-1', title: 'اكتب رسالة تشجيع لشخص آخر', desc: 'شارك جملة دافئة تمنح صديقًا أو فردًا من أسرتك طاقة إيجابية.', stars: 2 },
        { id: 'ch-2', title: 'ارسم شيئًا يجعلك سعيدًا', desc: 'استخدم ألوانك المفضلة لرسم مكان أو حلم تحبه كثيرًا.', stars: 2 },
        { id: 'ch-3', title: 'شارك كلمة إيجابية', desc: 'قل لنفسك أو لمن حولك كلمة جميلة تبدأ بها يومك.', stars: 1 },
        { id: 'ch-4', title: 'أكمل نشاطًا تعليميًا', desc: 'اختر ورقة تلوين أو متاهة من مكتبة الموارد وأكملها بمتعة.', stars: 2 },
        { id: 'ch-5', title: 'اختر إنجازًا صغيرًا تريد الاحتفال به', desc: 'كل خطوة صغيرة مهمة — اكتب إنجازك واحتفل به معنا.', stars: 2 }
      ],
      gallery: [
        {
          id: 'gal-1',
          title: 'لوحة نجوم الأمل الإبداعية',
          heroName: 'زياد (نموذج تجريبي)',
          category: 'إبداعات الرسم',
          caption: 'مشاركة رمزية توضح كيف تُعرض رسومات الأبطال وأعمالهم الفنية بعد موافقة ولي الأمر.',
          approved: true,
          consentVerified: true,
          date: '2026-11-25'
        },
        {
          id: 'gal-2',
          title: 'فعالية كتابة بطاقات صندوق الأمل',
          heroName: 'مشاركة جماعية نموذجية',
          category: 'فعاليات الدعم',
          caption: 'تجهيز بطاقات أمل ملونة ورسائل تقدير ضمن نشاط آمن مخصص للأطفال وأسرهم.',
          approved: true,
          consentVerified: true,
          date: '2026-11-29'
        },
        {
          id: 'gal-3',
          title: 'تحدي الكلمة الإيجابية وإتمام المتاهة',
          heroName: 'عمر (نموذج تجريبي)',
          category: 'تحديات الأبطال',
          caption: 'الحصول على شارة بطل المشاركة بعد إنهاء نشاط التفكير والتركيز.',
          approved: true,
          consentVerified: true,
          date: '2026-12-03'
        }
      ],
      savedMessageIds: [],
      completedChallengeIds: []
    };
  }

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        var fresh = createDefaultState();
        saveState(fresh);
        return fresh;
      }
      var parsed = JSON.parse(raw);
      var defaults = createDefaultState();
      // Merge defensively so new fields remain present
      return {
        isDemoDataset: parsed.isDemoDataset !== undefined ? parsed.isDemoDataset : defaults.isDemoDataset,
        settings: Object.assign({}, defaults.settings, parsed.settings || {}),
        badges: Array.isArray(parsed.badges) ? parsed.badges : defaults.badges,
        heroes: Array.isArray(parsed.heroes) ? parsed.heroes : defaults.heroes,
        hopeMessages: Array.isArray(parsed.hopeMessages) ? parsed.hopeMessages : defaults.hopeMessages,
        certificates: Array.isArray(parsed.certificates) ? parsed.certificates : defaults.certificates,
        resources: Array.isArray(parsed.resources) ? parsed.resources : defaults.resources,
        challenges: Array.isArray(parsed.challenges) ? parsed.challenges : defaults.challenges,
        gallery: Array.isArray(parsed.gallery) ? parsed.gallery : defaults.gallery,
        savedMessageIds: Array.isArray(parsed.savedMessageIds) ? parsed.savedMessageIds : [],
        completedChallengeIds: Array.isArray(parsed.completedChallengeIds) ? parsed.completedChallengeIds : []
      };
    } catch (e) {
      return createDefaultState();
    }
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  function resetDemoState() {
    var fresh = createDefaultState();
    saveState(fresh);
    return fresh;
  }

  // Privacy-safe Hero Projection: enforces guardian consent rules strictly
  function getPublicHeroView(hero) {
    if (!hero || hero.visible === false) return null;
    return {
      id: hero.id,
      displayName: hero.nameConsent ? hero.displayName : 'بطل ملهِم',
      age: hero.ageConsent ? hero.age : null,
      ageGroup: hero.ageConsent ? hero.ageGroup : null,
      heroTitle: hero.heroTitle || 'بطل الأمل',
      avatarId: hero.avatarId || 'shield',
      photoDataUrl: (hero.photoConsent && hero.photoDataUrl) ? hero.photoDataUrl : '',
      allowEncouragement: Boolean(hero.allowEncouragement),
      isSample: Boolean(hero.isSample),
      stars: Number(hero.stars) || 0,
      badges: Array.isArray(hero.badges) ? hero.badges : [],
      motto: hero.motto || '',
      story: hero.story || '',
      achievements: Array.isArray(hero.achievements) ? hero.achievements : [],
      createdAt: hero.createdAt || ''
    };
  }

  function getComputedStats(state) {
    var s = state || loadState();
    if (s.settings && s.settings.statsMode === 'custom' && s.settings.customStats) {
      return {
        heroesCount: Number(s.settings.customStats.heroesCount) || 0,
        messagesCount: Number(s.settings.customStats.messagesCount) || 0,
        certificatesCount: Number(s.settings.customStats.certificatesCount) || 0,
        resourcesCount: Number(s.settings.customStats.resourcesCount) || 0,
        isCustom: true
      };
    }
    return {
      heroesCount: s.heroes.filter(function (h) { return h.visible !== false; }).length,
      messagesCount: s.hopeMessages.filter(function (m) { return m.approved === true; }).length,
      certificatesCount: s.certificates.length,
      resourcesCount: s.resources.length,
      isCustom: false
    };
  }

  function makeId(prefix) {
    return (prefix || 'id') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  }

  function makeCertSerial() {
    var yr = new Date().getFullYear();
    var num = Math.floor(1000 + Math.random() * 9000);
    return 'DH-' + yr + '-' + num;
  }

  function isAdminLoggedIn() {
    try {
      return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function setAdminLoggedIn(val) {
    try {
      if (val) window.sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      else window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch (e) {
      // Ignore storage failures
    }
  }

  window.DH = window.DH || {};
  window.DH.constants = {
    MESSAGE_CATEGORIES: MESSAGE_CATEGORIES,
    CERTIFICATE_TYPES: CERTIFICATE_TYPES,
    HERO_TITLES: HERO_TITLES,
    RESOURCE_CATEGORIES: RESOURCE_CATEGORIES
  };
  window.DH.store = {
    load: loadState,
    save: saveState,
    resetDemo: resetDemoState,
    getPublicHeroView: getPublicHeroView,
    getStats: getComputedStats,
    makeId: makeId,
    makeCertSerial: makeCertSerial,
    isAdminLoggedIn: isAdminLoggedIn,
    setAdminLoggedIn: setAdminLoggedIn
  };
})(window);
