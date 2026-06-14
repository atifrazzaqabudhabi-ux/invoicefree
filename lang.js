// ================================
// LANGUAGE SYSTEM - lang.js
// EN / AR / UR / HI
// ================================

const languages = {

    en: {
        dir: 'ltr',
        nav_home: 'Home',
        nav_create: 'Create Invoice',
        nav_login: 'Login',
        hero_badge: '100% Free — No signup needed',
        hero_title: 'Create Free Professional<br>Invoices in Seconds',
        hero_sub: 'For doctors, restaurants, shops, freelancers and more.',
        btn_create: 'Create Invoice Free',
        btn_how: 'See How It Works',
        types_title: 'Choose Your Invoice Type',
        types_sub: 'Every type has its own smart fields and layout',
        type_doctor: 'Doctor / Clinic',
        type_restaurant: 'Restaurant',
        type_shop: 'Mobile Shop',
        type_general: 'General Shop',
        type_freelancer: 'Freelancer',
        type_custom: 'Custom',
        feat_vat: 'Auto VAT Calculator',
        feat_vat_sub: 'VAT and tax calculated automatically as you type',
        feat_save: 'Save History',
        feat_save_sub: 'All your invoices saved forever in the cloud',
        feat_share: 'Share Anywhere',
        feat_share_sub: 'WhatsApp, PDF, print in one click',
        feat_lang: '4 Languages',
        feat_lang_sub: 'English, Arabic, Urdu and Hindi supported',
        footer_free: 'Free forever. No ads. No signup required.',
        footer_copy: '© 2026 InvoiceFree. Made with ❤️ for small businesses.',
    },

    ar: {
        dir: 'rtl',
        nav_home: 'الرئيسية',
        nav_create: 'إنشاء فاتورة',
        nav_login: 'تسجيل الدخول',
        hero_badge: '100% مجاني — لا حاجة للتسجيل',
        hero_title: 'أنشئ فواتير احترافية<br>مجاناً في ثوانٍ',
        hero_sub: 'للأطباء والمطاعم والمحلات والمستقلين وأكثر.',
        btn_create: 'إنشاء فاتورة مجانية',
        btn_how: 'شاهد كيف يعمل',
        types_title: 'اختر نوع الفاتورة',
        types_sub: 'كل نوع له حقوله وتخطيطه الخاص',
        type_doctor: 'طبيب / عيادة',
        type_restaurant: 'مطعم',
        type_shop: 'محل موبايل',
        type_general: 'محل عام',
        type_freelancer: 'مستقل',
        type_custom: 'مخصص',
        feat_vat: 'حاسبة ضريبة القيمة المضافة',
        feat_vat_sub: 'تُحسب الضريبة تلقائياً أثناء الكتابة',
        feat_save: 'حفظ السجل',
        feat_save_sub: 'جميع فواتيرك محفوظة إلى الأبد',
        feat_share: 'مشاركة في أي مكان',
        feat_share_sub: 'واتساب، PDF، طباعة بنقرة واحدة',
        feat_lang: '٤ لغات',
        feat_lang_sub: 'دعم العربية والإنجليزية والأردية والهندية',
        footer_free: 'مجاني للأبد. بلا إعلانات. بلا تسجيل.',
        footer_copy: '© 2026 InvoiceFree. صُنع بـ ❤️ للشركات الصغيرة.',
    },

    ur: {
        dir: 'rtl',
        nav_home: 'ہوم',
        nav_create: 'انوائس بنائیں',
        nav_login: 'لاگ ان',
        hero_badge: '100% مفت — سائن اپ کی ضرورت نہیں',
        hero_title: 'سیکنڈوں میں مفت پیشہ ورانہ<br>انوائس بنائیں',
        hero_sub: 'ڈاکٹرز، ریستوران، دکانیں، فری لانسرز اور مزید کے لیے۔',
        btn_create: 'مفت انوائس بنائیں',
        btn_how: 'دیکھیں کیسے کام کرتا ہے',
        types_title: 'انوائس کی قسم منتخب کریں',
        types_sub: 'ہر قسم کے اپنے خاص خانے اور ڈیزائن ہیں',
        type_doctor: 'ڈاکٹر / کلینک',
        type_restaurant: 'ریستوران',
        type_shop: 'موبائل شاپ',
        type_general: 'جنرل شاپ',
        type_freelancer: 'فری لانسر',
        type_custom: 'کسٹم',
        feat_vat: 'خودکار VAT کیلکولیٹر',
        feat_vat_sub: 'ٹائپ کرتے ہی ٹیکس خودبخود حساب ہوتا ہے',
        feat_save: 'تاریخ محفوظ کریں',
        feat_save_sub: 'آپ کی تمام انوائسز ہمیشہ کے لیے محفوظ',
        feat_share: 'کہیں بھی شیئر کریں',
        feat_share_sub: 'واٹس ایپ، PDF، ایک کلک میں پرنٹ',
        feat_lang: '4 زبانیں',
        feat_lang_sub: 'اردو، عربی، انگریزی اور ہندی سپورٹ',
        footer_free: 'ہمیشہ مفت۔ کوئی اشتہار نہیں۔ کوئی سائن اپ نہیں۔',
        footer_copy: '© 2026 InvoiceFree. چھوٹے کاروباروں کے لیے ❤️ سے بنایا گیا۔',
    },

    hi: {
        dir: 'ltr',
        nav_home: 'होम',
        nav_create: 'इनवॉइस बनाएं',
        nav_login: 'लॉगिन',
        hero_badge: '100% मुफ्त — साइनअप की जरूरत नहीं',
        hero_title: 'सेकंडों में मुफ्त पेशेवर<br>इनवॉइस बनाएं',
        hero_sub: 'डॉक्टर, रेस्टोरेंट, दुकान, फ्रीलांसर और अधिक के लिए।',
        btn_create: 'मुफ्त इनवॉइस बनाएं',
        btn_how: 'देखें कैसे काम करता है',
        types_title: 'इनवॉइस प्रकार चुनें',
        types_sub: 'हर प्रकार के अपने स्मार्ट फील्ड और लेआउट हैं',
        type_doctor: 'डॉक्टर / क्लीनिक',
        type_restaurant: 'रेस्टोरेंट',
        type_shop: 'मोबाइल शॉप',
        type_general: 'जनरल शॉप',
        type_freelancer: 'फ्रीलांसर',
        type_custom: 'कस्टम',
        feat_vat: 'ऑटो VAT कैलकुलेटर',
        feat_vat_sub: 'टाइप करते ही टैक्स अपने आप कैलकुलेट होता है',
        feat_save: 'इतिहास सेव करें',
        feat_save_sub: 'आपके सभी इनवॉइस हमेशा के लिए सेव',
        feat_share: 'कहीं भी शेयर करें',
        feat_share_sub: 'WhatsApp, PDF, एक क्लिक में प्रिंट',
        feat_lang: '4 भाषाएं',
        feat_lang_sub: 'हिंदी, अंग्रेजी, अरबी और उर्दू समर्थित',
        footer_free: 'हमेशा मुफ्त। कोई विज्ञापन नहीं। कोई साइनअप नहीं।',
        footer_copy: '© 2026 InvoiceFree. छोटे व्यवसायों के लिए ❤️ से बनाया।',
    }
};

// ---- APPLY LANGUAGE ----
function applyLanguage(lang) {
    const t = languages[lang];
    if (!t) return;

    // Set direction (RTL for Arabic/Urdu)
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;

    // Update all elements safely
    const set = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = text;
    };

    set('nav_home', t.nav_home);
    set('nav_create', t.nav_create);
    set('nav_login', t.nav_login);
    set('hero_badge', t.hero_badge);
    set('hero_title', t.hero_title);
    set('hero_sub', t.hero_sub);
    set('btn_create', t.btn_create);
    set('btn_how', t.btn_how);
    set('types_title', t.types_title);
    set('types_sub', t.types_sub);
    set('type_doctor', t.type_doctor);
    set('type_restaurant', t.type_restaurant);
    set('type_shop', t.type_shop);
    set('type_general', t.type_general);
    set('type_freelancer', t.type_freelancer);
    set('type_custom', t.type_custom);
    set('feat_vat', t.feat_vat);
    set('feat_vat_sub', t.feat_vat_sub);
    set('feat_save', t.feat_save);
    set('feat_save_sub', t.feat_save_sub);
    set('feat_share', t.feat_share);
    set('feat_share_sub', t.feat_share_sub);
    set('feat_lang', t.feat_lang);
    set('feat_lang_sub', t.feat_lang_sub);
    set('footer_free', t.footer_free);
    set('footer_copy', t.footer_copy);

    // Save choice
    localStorage.setItem('language', lang);

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    const activeBtn = document.getElementById('lang_' + lang);
    if (activeBtn) activeBtn.classList.add('active');
}

// Load saved language on page load
document.addEventListener('DOMContentLoaded', function() {
    const saved = localStorage.getItem('language') || 'en';
    applyLanguage(saved);
});