// main.js – Hakhamanesh UI

const root = document.documentElement;
const toggleBtn = document.getElementById("themeToggle");
const nav = document.getElementById("mainNav");
const mobileToggle = document.getElementById("mobileMenuToggle");
const mobileOverlay = document.getElementById("mobileMenu");
const mobilePanel = document.getElementById("mobileMenuPanel");
const mobileClose = document.getElementById("mobileMenuClose");

const storageKey = "hakhamesh-theme";
const scrollThreshold = 60;
let navFixed = false;

console.log("Hakhamanesh main.js loaded");

// ---------- Theme ----------
const savedTheme = localStorage.getItem(storageKey);
if (savedTheme === "light") {
  root.classList.remove("dark");
} else if (savedTheme === "dark") {
  root.classList.add("dark");
}

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    const isDark = root.classList.toggle("dark");
    localStorage.setItem(storageKey, isDark ? "dark" : "light");
  });
}

// ---------- Navbar scroll ----------
if (nav) {
  const handleScroll = () => {
    const y = window.scrollY || window.pageYOffset;

    if (y > scrollThreshold && !navFixed) {
      navFixed = true;
      nav.classList.add("nav-fixed", "nav-floating-enter");
      nav.classList.remove("nav-floating-active");

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          nav.classList.remove("nav-floating-enter");
          nav.classList.add("nav-floating-active");
        });
      });
    } else if (y <= scrollThreshold && navFixed) {
      navFixed = false;
      nav.classList.remove("nav-fixed");
      nav.classList.add("nav-floating-enter");
      nav.classList.remove("nav-floating-active");

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          nav.classList.remove("nav-floating-enter");
          nav.classList.add("nav-floating-active");
        });
      });
    }
  };

  window.addEventListener("scroll", handleScroll);
  handleScroll();
}

// ---------- Mobile menu ----------
function escHandler(e) {
  if (e.key === "Escape") {
    closeMobileMenu();
  }
}

function openMobileMenu() {
  if (!mobileOverlay || !mobilePanel) return;
  console.log("openMobileMenu called");

  // اوورلی را نمایش بده
  mobileOverlay.classList.remove("opacity-0", "pointer-events-none");
  mobileOverlay.classList.add("opacity-100", "pointer-events-auto");

  // پنل را از راست بیار داخل
  mobilePanel.classList.remove("translate-x-full");
  mobilePanel.classList.add("translate-x-0");

  document.addEventListener("keydown", escHandler);
}

function closeMobileMenu() {
  if (!mobileOverlay || !mobilePanel) return;
  console.log("closeMobileMenu called");

  mobileOverlay.classList.add("opacity-0", "pointer-events-none");
  mobileOverlay.classList.remove("opacity-100", "pointer-events-auto");

  mobilePanel.classList.add("translate-x-full");
  mobilePanel.classList.remove("translate-x-0");

  document.removeEventListener("keydown", escHandler);
}

if (mobileToggle) {
  mobileToggle.addEventListener("click", () => {
    console.log("mobileMenuToggle clicked");
    openMobileMenu();
  });
}

if (mobileClose) {
  mobileClose.addEventListener("click", () => {
    closeMobileMenu();
  });
}

if (mobileOverlay) {
  mobileOverlay.addEventListener("click", (e) => {
    if (e.target === mobileOverlay) {
      closeMobileMenu();
    }
  });
}

if (mobilePanel) {
  mobilePanel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });
}



document.addEventListener("DOMContentLoaded", () => {
  console.log("Hakhamanesh main.js loaded (hero-pro)");

  // اسلایدر قبل/بعد Hero
  const heroSlider = document.getElementById("heroSlider");
  const heroSignLayer = document.getElementById("heroSignLayer");

  if (heroSlider && heroSignLayer) {
    const updateHeroSlider = (value) => {
      heroSignLayer.style.setProperty("--slider", value + "%");
    };

    // مقدار اولیه
    updateHeroSlider(heroSlider.value);

    heroSlider.addEventListener("input", (e) => {
      updateHeroSlider(e.target.value);
    });
  }
});

  // ---------- HERO PRO – انتخاب نوع تابلو ----------
  const typeButtons = document.querySelectorAll(
    "#heroSignTypeSwitch [data-sign-type]"
  );
  const typePill = document.getElementById("heroSignTypePill");
  const specType = document.getElementById("heroSpecType");
  const specLocation = document.getElementById("heroSpecLocation");
  const specPreview = document.getElementById("heroSpecPreview");
  const shortDesc = document.getElementById("heroSignShortDesc");

  const signConfigs = {
    channel: {
      pill: "تابلو چلنیوم سردرب",
      type: "حروف برجسته چلنیوم",
      location: "سردرب مغازه در خیابان اصلی",
      preview: "نور شب / روز",
      desc:
        "این پیش‌نمایش برای تابلو چلنیوم سردرب مناسب فروشگاه‌ها و برندهای خیابان‌های اصلی شهر است. قبل از ساخت، این تصویر برای شما ارسال می‌شود تا نور و ابعاد را تایید کنید.",
    },
    neon: {
      pill: "تابلو نئون فلکسی",
      type: "تابلو نئون فلکسی",
      location: "دکور داخلی، کافه، سالن زیبایی",
      preview: "نور محیط کم / فضای اینستاگرامی",
      desc:
        "تابلو نئون فلکسی برای فضاهای داخلی، کافه‌ها و سالن‌های زیبایی مناسب است؛ جایی که عکس و ویدیو گرفته می‌شود و نور نئون، پس‌زمینه‌ای جذاب برای شبکه‌های اجتماعی می‌سازد.",
    },
    steel: {
      pill: "تابلو استیل لوکس",
      type: "حروف استیل براق / مات",
      location: "لابی ساختمان، دفتر لوکس، مطب",
      preview: "نور خطی / بک‌لایت ملایم",
      desc:
        "تابلو استیل انتخاب مناسب برای فضاهای رسمی و لوکس است. ترکیب استیل براق با نور بک‌لایت، حس اعتماد و کیفیت بالای خدمات شما را به مخاطب منتقل می‌کند.",
    },
    guide: {
      pill: "تابلو راهنما / طبقات",
      type: "تابلو راهنما و مسیر‌نما",
      location: "مجتمع تجاری، اداری، درمانی",
      preview: "بدون نور / نور ملایم راهرو",
      desc:
        "تابلوهای راهنما، مسیر حرکت و بخش‌های مختلف مجموعه را برای مراجعین روشن می‌کنند. از طراحی نقشه تا یکپارچگی فونت و آیکون‌ها همگی متناسب با هویت بصری شما انجام می‌شود.",
    },
  };

  function applySignConfig(key) {
    const cfg = signConfigs[key];
    if (!cfg) return;

    if (typePill) {
      const pillText = typePill.querySelector("span:last-child");
      if (pillText) pillText.textContent = cfg.pill;
    }
    if (specType) specType.textContent = cfg.type;
    if (specLocation) specLocation.textContent = cfg.location;
    if (specPreview) specPreview.textContent = cfg.preview;
    if (shortDesc) shortDesc.textContent = cfg.desc;
  }

  if (typeButtons.length) {
    typeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.signType;

        // حالت فعال دکمه‌ها
        typeButtons.forEach((b) =>
          b.classList.remove("hero-pro-type-btn--active")
        );
        btn.classList.add("hero-pro-type-btn--active");

        applySignConfig(key);
      });
    });

    // مقدار اولیه (چلنیوم)
    applySignConfig("channel");
  }

