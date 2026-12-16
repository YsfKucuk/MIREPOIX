const allergenLegend = [
  [1, "Cereals with gluten"], [2, "Crustaceans"], [3, "Eggs"], [4, "Fish"], [5, "Peanuts"],
  [6, "Soybeans"], [7, "Milk & lactose"], [8, "Tree nuts"], [9, "Celery"], [10, "Mustard"],
  [11, "Sesame"], [12, "Sulphur dioxide"], [13, "Lupin"], [14, "Molluscs"]
];

const food = [
  {
    title: "Small Plates",
    items: [
      ["Burrata & Cherry Tomato", "520 ₺", "Basil, olive oil, warm focaccia", [1, 7]],
      ["Carrot Tarator", "420 ₺", "Walnut, garlic, yoghurt, warm pide", [1, 7, 8]],
      ["Celery Tempura", "460 ₺", "Lemon mayo, sea salt", [1, 3, 10]],
      ["Club Sandwich", "480 ₺", "Cheese, lettuce, salami tomato, toasted bread", [1, 7]],
      ["Grilled Prawns", "680 ₺", "Garlic, butter, lemon", [2, 7]],
      ["Halloumi Skewers", "480 ₺", "Cherry tomato, mint, pomegranate molasses", [7]]
    ]
  },
  {
    title: "From the Grill & Oven",
    items: [
      ["Herb-Roasted Chicken", "950 ₺", "Free-range chicken, thyme jus, roasted carrots", [7]],
      ["Grilled Sea Bass", "1450 ₺", "Fennel, lemon beurre blanc, saffron potatoes", [4, 7]],
      ["Beef Tenderloin", "2400 ₺", "Celery purée, red wine jus", [7, 9]]
    ]
  },
  {
    title: "Desserts",
    items: [
      ["Lemon Cheesecake", "380 ₺", "Wild blueberry sauce, biscuit base", [1, 3, 7]],
      ["Belgian Chocolate Cake", "420 ₺", "Belgian chocolate, vanilla ice cream, toasted hazelnut", [1, 3, 7, 8]]
    ]
  }
];

const drinks = [
  {
    title: "Signature",
    items: [
      ["Mirepoix Martini", "680 ₺", "Gin, dry vermouth, sautéed onion salt", []],
      ["Carrot Negroni", "640 ₺", "Gin, Campari, sweet vermouth, carrot juice", []],
      ["Celery Mojito", "620 ₺", "Rum, celery, lime, mint", []]
    ]
  },
  {
    title: "Classics & Non-Alcoholic",
    items: [
      ["Espresso Martini", "680 ₺", "Vodka, fresh espresso, coffee liqueur", []],
      ["Old Fashioned", "720 ₺", "Bourbon, sugar syrup, orange peel", []],
      ["Turkish Coffee", "220 ₺", "Served with Turkish delight", []],
      ["The Sadık's Lemonade", "320 ₺", "Fresh lemon, mint,", []]
    ]
  }
];

let currentLanguage = "EN";
const groupTranslations = {
  "Small Plates": "Küçük Tabaklar",
  "From the Grill & Oven": "Izgara ve Fırın",
  Desserts: "Tatlılar",
  Signature: "İmza",
  "Classics & Non-Alcoholic": "Klasikler ve Alkolsüz"
};
const itemTranslations = {
  "Burrata & Cherry Tomato": ["Burrata ve Çeri Domates", "Fesleğen, zeytinyağı ve sıcak focaccia"],
  "Carrot Tarator": ["Havuç Tarator", "Ceviz, sarımsak, yoğurt ve sıcak pide"],
  "Celery Tempura": ["Kereviz Tempura", "Limonlu mayonez ve deniz tuzu"],
  "Club Sandwich": ["Kulüp Sandviç", "Peynir, marul, salam, domates ve kızarmış ekmek"],
  "Grilled Prawns": ["Izgara Karides", "Sarımsak, tereyağı ve limon"],
  "Halloumi Skewers": ["Hellim Şiş", "Çeri domates, nane ve nar ekşisi"],
  "Herb-Roasted Chicken": ["Otlu Fırın Tavuk", "Serbest gezen tavuk, kekikli jus ve fırın havuçlar"],
  "Grilled Sea Bass": ["Izgara Levrek", "Rezene, limonlu beurre blanc ve safranlı patates"],
  "Beef Tenderloin": ["Dana Bonfile", "Kereviz püresi ve kırmızı şarap jus"],
  "Lemon Cheesecake": ["Limonlu Cheesecake", "Yaban mersini sosu ve bisküvi tabanı"],
  "Belgian Chocolate Cake": ["Belçika Çikolatalı Kek", "Belçika çikolatası, vanilyalı dondurma ve kavrulmuş fındık"],
  "Mirepoix Martini": ["Mirepoix Martini", "Cin, sek vermut ve sotelenmiş soğan tuzu"],
  "Carrot Negroni": ["Havuç Negroni", "Cin, Campari, tatlı vermut ve havuç suyu"],
  "Celery Mojito": ["Kereviz Mojito", "Rom, kereviz, misket limonu ve nane"],
  "Espresso Martini": ["Espresso Martini", "Votka, taze espresso ve kahve likörü"],
  "Old Fashioned": ["Old Fashioned", "Bourbon, şeker şurubu ve portakal kabuğu"],
  "Turkish Coffee": ["Türk Kahvesi", "Lokum eşliğinde servis edilir"],
  "The Sadık's Lemonade": ["Sadık'ın Limonatası", "Taze limon ve nane"]
};
const allergenTranslations = { 1: "Gluten içeren tahıllar", 2: "Kabuklular", 3: "Yumurta", 4: "Balık", 5: "Yer fıstığı", 6: "Soya fasulyesi", 7: "Süt ve laktoz", 8: "Sert kabuklu yemişler", 9: "Kereviz", 10: "Hardal", 11: "Susam", 12: "Kükürt dioksit", 13: "Acı bakla", 14: "Yumuşakçalar" };
const cleanText = (value) => value.replace(/\u00c3\u00a9/g, "\u00e9").replace(/\u00c4\u00b1/g, "\u0131");

function renderMenu(targetId, groups) {
  const target = document.getElementById(targetId);
  const cocktailImages = { "Mirepoix Martini": "assets/mirepoix-martini.png", "Carrot Negroni": "assets/carrot-negroni.png", "Celery Mojito": "assets/celery-mojito.png" };
  target.innerHTML = groups.map((group) => `
    <section class="menu-group reveal">
      <h3>${currentLanguage === "TR" ? groupTranslations[group.title] : group.title}</h3>
      <div class="menu-list">
        ${group.items.map(([name, price, description, allergens]) => {
          const cleanName = cleanText(name);
          const localized = currentLanguage === "TR" && itemTranslations[cleanName] ? itemTranslations[cleanName] : [cleanName, cleanText(description)];
          const cleanPrice = price.replace(/\u00e2\u201a\u00ba/g, "\u20ba");
          return `
          <article class="menu-item reveal${cocktailImages[name] ? " has-image" : ""}">
            ${cocktailImages[name] ? `<img class="cocktail-image" src="${cocktailImages[name]}" alt="${name}" loading="lazy" />` : ""}
            <h4 class="dish-name">${localized[0]}</h4>
            <span class="price">${cleanPrice}</span>
            <p class="description">${localized[1]}</p>
            ${allergens.length ? `<div class="allergens" aria-label="Allergens">${allergens.map((code) => `<span class="allergen">${code}</span>`).join("")}</div>` : ""}
          </article>
        `; }).join("")}
      </div>
    </section>
  `).join("");
}

renderMenu("foodMenu", food);
renderMenu("drinksMenu", drinks);
function renderAllergenLegend() {
  document.getElementById("allergenLegend")?.remove();
  document.getElementById("foodMenu").insertAdjacentHTML("beforeend", `<div id="allergenLegend"><p class="allergen-note">${currentLanguage === "TR" ? "Alerjen bilgisi" : "Allergen information"}</p><div class="allergen-legend">${allergenLegend.map(([code, name]) => `<span><b class="allergen">${code}</b>${currentLanguage === "TR" ? allergenTranslations[code] : name}</span>`).join("")}</div></div>`);
}
renderAllergenLegend();

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
siteNav.addEventListener("click", () => siteNav.classList.remove("open"));

const translations = {
  EN: {
    navFood: "Food", navDrinks: "Drinks", navVideo: "Video", navTeam: "Team", navStory: "Our story",
    explore: "Explore the menu", spotlightEyebrow: "Tonight's recommendation", spotlightText: "Gin, dry vermouth and sautéed onion salt - a signature pour made for slow evenings.", viewCocktails: "View signature cocktails", kitchen: "Rooftop kitchen", food: "Food", drinks: "Drinks", cocktails: "Cocktails", atmosphere: "Mirepoix atmosphere", videoTitle: "See the room.<br />Feel the moment.", behind: "Behind the scenes", teamEyebrow: "The team behind the presentation", prepared: "Prepared by", storyEyebrow: "The name behind the menu", storyTitle: "The aromatic base of French cooking.", storyText: "Onion, carrot and celery, slowly softened together. The starting point for soups, sauces and braises - and the inspiration behind Mirepoix.", thankYou: "Thank you for joining us."
  },
  TR: {
    navFood: "Yemek", navDrinks: "İçecekler", navVideo: "Video", navTeam: "Ekip", navStory: "Hikâyemiz",
    explore: "Menüyü keşfet", spotlightEyebrow: "Günün önerisi", spotlightText: "Cin, sek vermut ve sotelenmiş soğan tuzu - yavaş akşamlar için imza kokteylimiz.", viewCocktails: "İmza kokteylleri keşfet", kitchen: "Rooftop mutfağı", food: "Yemek", drinks: "İçecekler", cocktails: "Kokteyller", atmosphere: "Mirepoix atmosferi", videoTitle: "Mekânı gör.<br />Anı hisset.", behind: "Kamera arkası", teamEyebrow: "Sunumun arkasındaki ekip", prepared: "Hazırlayanlar", storyEyebrow: "Menünün ardındaki hikâye", storyTitle: "Fransız mutfağının aromatik temeli.", storyText: "Soğan, havuç ve kereviz yavaşça yumuşatılır. Çorbaların, sosların ve fırın yemeklerinin başlangıcı; Mirepoix'in ilhamı.", thankYou: "Bize katıldığınız için teşekkürler."
  }
};

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language === "TR" ? "tr" : "en";
  document.querySelectorAll(".language-toggle").forEach((button) => button.classList.toggle("active", button.dataset.lang === language));
  document.querySelectorAll("[data-i18n]").forEach((element) => { element.innerHTML = translations[language][element.dataset.i18n]; });
  renderMenu("foodMenu", food);
  renderMenu("drinksMenu", drinks);
  renderAllergenLegend();
  observeReveals();
}

document.querySelectorAll(".language-toggle").forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.lang)));

function observeReveals() {
  const revealItems = document.querySelectorAll(".reveal:not(.revealed)");
  if (!("IntersectionObserver" in window)) { revealItems.forEach((item) => item.classList.add("revealed")); return; }
  const revealObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("revealed"); observer.unobserve(entry.target); } }), { rootMargin: "0px 0px -8% 0px" });
  revealItems.forEach((item) => revealObserver.observe(item));
}

observeReveals();

const navLinks = [...document.querySelectorAll(".site-nav a")];
const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
const sectionObserver = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) navLinks.forEach((link) => link.classList.toggle("is-current", link.getAttribute("href") === `#${entry.target.id}`)); }), { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => sectionObserver.observe(section));

window.addEventListener("scroll", () => {
  document.querySelector(".site-header").classList.toggle("scrolled", window.scrollY > 40);
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  document.querySelector(".scroll-progress").style.width = `${pageHeight > 0 ? (window.scrollY / pageHeight) * 100 : 0}%`;
}, { passive: true });

const introVideo = document.querySelector(".intro-video");
const muteToggle = document.querySelector(".mute-toggle");
muteToggle.addEventListener("click", () => {
  introVideo.muted = !introVideo.muted;
  const isMuted = introVideo.muted;
  muteToggle.textContent = isMuted ? "Sound off" : "Sound on";
  muteToggle.setAttribute("aria-label", isMuted ? "Videonun sesini aç" : "Videonun sesini kapat");
  muteToggle.setAttribute("aria-pressed", String(!isMuted));
});
