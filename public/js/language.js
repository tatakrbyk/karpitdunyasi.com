// Dil desteği JavaScript
class LanguageManager {
    constructor() {
        this.currentLang = localStorage.getItem('language') || 'tr';
        this.translations = {
            tr: {
                'nav.home': 'ANA SAYFA',
                'nav.about': 'KURUMSAL',
                'nav.products': 'ÜRÜNLERİMİZ',
                'nav.contact': 'İLETİŞİM',
                'search.placeholder': 'Ara...',
                'menu.label': 'Menü',
                'footer.copyright': '© 2024 Karpit Dünyası. Tüm hakları saklıdır.',
                'footer.address': 'Adres',
                'footer.phone': 'Telefon',
                'footer.email': 'E-posta',
                'footer.follow': 'Bizi Takip Edin',
                'footer.quickLinks': 'Hızlı Linkler',
                'footer.services': 'Hizmetlerimiz',
                'footer.about': 'Hakkımızda',
                'footer.contact': 'İletişim',
                'footer.products': 'Ürünlerimiz',
                'footer.privacy': 'Gizlilik Politikası',
                'footer.terms': 'Kullanım Şartları'
            },
            en: {
                'nav.home': 'HOME',
                'nav.about': 'ABOUT',
                'nav.products': 'PRODUCTS',
                'nav.contact': 'CONTACT',
                'search.placeholder': 'Search...',
                'menu.label': 'Menu',
                'footer.copyright': '© 2024 Karpit Dünyası. All rights reserved.',
                'footer.address': 'Address',
                'footer.phone': 'Phone',
                'footer.email': 'Email',
                'footer.follow': 'Follow Us',
                'footer.quickLinks': 'Quick Links',
                'footer.services': 'Our Services',
                'footer.about': 'About Us',
                'footer.contact': 'Contact',
                'footer.products': 'Our Products',
                'footer.privacy': 'Privacy Policy',
                'footer.terms': 'Terms of Use'
            }
        };
        this.init();
    }

    init() {
        this.setupLanguageButtons();
        this.updateLanguage(this.currentLang);
    }

    setupLanguageButtons() {
        const langButtons = document.querySelectorAll('.lang-btn');
        langButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = btn.getAttribute('data-lang');
                this.changeLanguage(lang);
            });
        });
    }

    changeLanguage(lang) {
        // Aktif buton sınıfını güncelle
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-lang="${lang}"]`).classList.add('active');

        // Dil değişkenini güncelle
        this.currentLang = lang;
        localStorage.setItem('language', lang);

        // Sayfayı güncelle
        this.updateLanguage(lang);
    }

    updateLanguage(lang) {
        const elements = document.querySelectorAll('[data-translate]');
        elements.forEach(element => {
            const key = element.getAttribute('data-translate');
            if (this.translations[lang] && this.translations[lang][key]) {
                element.textContent = this.translations[lang][key];
            }
        });

        // Placeholder'ları güncelle
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.placeholder = this.translations[lang]['search.placeholder'];
        }

        // Menü öğelerini güncelle
        this.updateNavigation(lang);
    }

    updateNavigation(lang) {
        const navItems = document.querySelectorAll('.main-nav a');
        navItems.forEach((item, index) => {
            const keys = ['nav.home', 'nav.about', 'nav.products', 'nav.contact'];
            if (keys[index]) {
                item.textContent = this.translations[lang][keys[index]];
            }
        });
    }

    // Yeni çeviri ekleme metodu
    addTranslation(key, trText, enText) {
        this.translations.tr[key] = trText;
        this.translations.en[key] = enText;
    }

    // Mevcut dilde metin alma
    getText(key) {
        return this.translations[this.currentLang][key] || key;
    }
}

// Sayfa yüklendiğinde dil yöneticisini başlat
document.addEventListener('DOMContentLoaded', () => {
    window.languageManager = new LanguageManager();
});

// Global fonksiyonlar
function changeLanguage(lang) {
    if (window.languageManager) {
        window.languageManager.changeLanguage(lang);
    }
}

function getText(key) {
    if (window.languageManager) {
        return window.languageManager.getText(key);
    }
    return key;
} 