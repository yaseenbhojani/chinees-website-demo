const translations = {
  zh: {
    pageTitle: "StyleBag - 专业女包制造工厂",
    pageTitleProducts: "StyleBag - 产品目录",
    pageTitleAbout: "StyleBag - 工厂实力",
    brandName: "StyleBag 制包厂",
    navHome: "首页",
    navCategories: "产品目录",
    navHot: "热销款式",
    navAbout: "工厂实力",
    heroBadge: "20年OEM/ODM经验",
    heroTitle: "专业女包定制生产",
    heroSubtitle: "源头工厂 · 500件起订 · 7天打样",
    shopNow: "查看目录",
    catTitle: "定制系列",
    catElectronics: "经典托特",
    catFashion: "时尚单肩",
    catHome: "晚宴手拿",
    catBeauty: "潮流双肩",
    filterAll: "全部",
    productsTitle: "批发目录",
    productsSubtitle: "支持LOGO定制 / 换料 / 改款",
    bestTitle: "工厂推荐",
    prod1Name: "经典牛皮托特包 (OEM)",
    prod2Name: "链条菱格单肩包 (OEM)",
    prod3Name: "丝绒晚宴手拿包 (OEM)",
    prod4Name: "极简设计双肩包 (OEM)",
    addToCart: "加入询价单",
    addedToCart: "已加入询价单！",
    featDelivery: "全球物流",
    featDeliveryDesc: "支持海运/空运/FBA专线",
    featSecure: "品质保证",
    featSecureDesc: "出厂全检，SGS认证材料",
    featQuality: "产能优势",
    featQualityDesc: "月产50,000只，交期准时",
    featSupport: "定制服务",
    featSupportDesc: "专业设计团队，免费打样",
    newsTitle: "获取最新报价表",
    newsDesc: "订阅以获取最新款式目录和批发价格单",
    emailPlaceholder: "输入您的企业邮箱",
    subscribe: "获取报价",
    aboutTitle: "工厂实力",
    aboutSubtitle: "20年专注高端女包制造与出口",
    storyTitle: "源头工厂，匠心制造",
    storyText1:
      "StyleBag 成立于 2004 年，坐落于中国皮具之都。我们拥有 5000 平方米现代化厂房和 200 多名熟练工匠，专注于为全球品牌提供高品质的 OEM/ODM 服务。",
    storyText2:
      "从版房打样到大货生产，我们提供一站式解决方案。严格的 ISO9001 质量管理体系确保每一个出厂的包袋都符合国际出口标准。",
    contactTitle: "业务联系",
    contactDesc: "欢迎来图来样定制，预约实地验厂。",
    contactAddr: "广州市花都区狮岭镇皮具工业园 A 区",
    formName: "联系人姓名",
    formEmail: "企业邮箱",
    formMessage: "询价详情 (包括款式、数量、材质要求)",
    formSubmit: "提交询价",
    formSent: "询价已提交！我们会尽快联系您。",
  },
  en: {
    pageTitle: "StyleBag - Premier Handbag Factory",
    pageTitleProducts: "StyleBag - Product Catalog",
    pageTitleAbout: "StyleBag - Factory & Capacity",
    brandName: "StyleBag Factory",
    navHome: "Home",
    navCategories: "Catalog",
    navHot: "Trending",
    navAbout: "Factory Info",
    heroBadge: "20 Years OEM/ODM Experience",
    heroTitle: "Premium Handbag Manufacturer",
    heroSubtitle: "Direct Factory · MOQ 500pcs · 7-Day Prototyping",
    shopNow: "View Catalog",
    catTitle: "Custom Series",
    catElectronics: "Classic Totes",
    catFashion: "Shoulder Bags",
    catHome: "Evening Clutches",
    catBeauty: "City Backpacks",
    filterAll: "All",
    productsTitle: "Wholesale Catalog",
    productsSubtitle: "Custom Logo / Material / Design Supported",
    bestTitle: "Factory Recommended",
    prod1Name: "Classic Leather Tote (OEM)",
    prod2Name: "Quilted Chain Bag (OEM)",
    prod3Name: "Velvet Evening Clutch (OEM)",
    prod4Name: "Minimalist City Backpack (OEM)",
    addToCart: "Add to Inquiry",
    addedToCart: "Added to Inquiry List!",
    featDelivery: "Global Shipping",
    featDeliveryDesc: "Sea/Air Freight & FBA Support",
    featSecure: "Quality Assurance",
    featSecureDesc: "100% QC, SGS Certified Materials",
    featQuality: "Production Capacity",
    featQualityDesc: "50,000 pcs/month, On-time Delivery",
    featSupport: "OEM Services",
    featSupportDesc: "In-house Design Team, Free Sampling",
    newsTitle: "Get Latest Price List",
    newsDesc: "Subscribe for new arrivals and wholesale price list",
    emailPlaceholder: "Enter business email",
    subscribe: "Get Quote",
    aboutTitle: "Factory Strength",
    aboutSubtitle: "20 Years Expertise in High-End Handbag Manufacturing",
    storyTitle: "Source Factory, Master Craftsmanship",
    storyText1:
      "Founded in 2004, StyleBag is located in the leather capital of China. With a 5,000 sqm modern facility and over 200 skilled artisans, we specialize in high-quality OEM/ODM services for global brands.",
    storyText2:
      "From prototyping to mass production, we provide a one-stop solution. Our strict ISO9001 quality management ensures every bag meets international export standards.",
    contactTitle: "Business Inquiry",
    contactDesc: "Custom orders welcome. Schedule a factory visit.",
    contactAddr: "Block A, Shiling Leather Industrial Park, Guangzhou",
    formName: "Contact Name",
    formEmail: "Business Email",
    formMessage: "Inquiry Details (Style, Qty, Material)",
    formSubmit: "Submit Inquiry",
    formSent: "Inquiry Submitted! We will contact you shortly.",
  },
};

document.addEventListener("DOMContentLoaded", () => {
  const langToggle = document.getElementById("lang-toggle");
  const contactForm = document.getElementById("contact-form");
  const addToCartBtns = document.querySelectorAll(".add-to-cart-btn");

  // Check localStorage for saved language, default to 'zh'
  let currentLang = localStorage.getItem("language") || "zh";

  // Initial render
  setLanguage(currentLang);
  updateCartCount(); // Initialize cart count

  // Toggle Button Event Listener
  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "zh" ? "en" : "zh";
    setLanguage(currentLang);
  });

  // Add To Cart Listeners (Inquiry List)
  addToCartBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      addToCart();
    });
  });

  // Contact Form Listener
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast(translations[currentLang].formSent);
      contactForm.reset();
    });
  }
});

let cartCount = 0;

function addToCart() {
  cartCount++;
  updateCartCount();
  const currentLang = localStorage.getItem("language") || "zh";
  showToast(translations[currentLang].addedToCart);
}

function updateCartCount() {
  const badge = document.getElementById("cart-count");
  if (badge) {
    badge.textContent = cartCount;
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

function setLanguage(lang) {
  // Update State
  localStorage.setItem("language", lang);

  // Update Button Text (Inverse of current language to show option)
  const langToggle = document.getElementById("lang-toggle");
  if (langToggle) {
    langToggle.textContent = lang === "zh" ? "English" : "中文";
  }

  // Update DOM Text
  updateText(lang);

  // Optional: Update HTML lang attribute
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
}

function updateText(lang) {
  // Update Inner Text for elements with data-i18n
  const elements = document.querySelectorAll("[data-i18n]");
  elements.forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      element.textContent = translations[lang][key];
    }
  });

  // Update Placeholders for inputs
  const inputs = document.querySelectorAll("[data-i18n-placeholder]");
  inputs.forEach((input) => {
    const key = input.getAttribute("data-i18n-placeholder");
    if (translations[lang] && translations[lang][key]) {
      input.placeholder = translations[lang][key];
    }
  });
}
