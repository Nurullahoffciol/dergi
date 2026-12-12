const stories = [
  {
    label: "ŞEHRİN KALBİ · 01",
    title: "Balıklıgöl",
    text: "Suyun yüzeyinde yüzyıllardır anlatılan bir hikâye. Şanlıurfa'nın en tanıdık simgesinde yolculuğumuz başlıyor.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bal%C4%B1kl%C4%B1g%C3%B6l,_Urfa_2015-11.jpg?width=1200",
    alt: "Göl kıyısında sakin bir manzara"
  },
  {
    label: "İNSANLIK TARİHİ · 02",
    title: "Göbeklitepe",
    text: "Binlerce yıl öncesine uzanan anıtsal taşlar, geçmişe dair bildiklerimizi yeniden düşünmeye çağırıyor.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/G%C3%B6bekli_tepe.JPG?width=1200",
    alt: "Tarihi taş mimari"
  },
  {
    label: "ŞEHRİN RİTMİ · 03",
    title: "Tarihi çarşılar",
    text: "Bakır ustalarının sesi, baharat kokuları ve han avlularındaki sohbetler: Urfa'nın gündelik hayatı.",
    image: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&w=1200&q=88",
    alt: "Tarihi şehir sokakları"
  },
  {
    label: "SOFRANIN GELENEĞİ · 04",
    title: "Urfa kebabı",
    text: "Köz ateşinin başında şekillenen, paylaşmanın tadını taşıyan yöresel bir klasik.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=88",
    alt: "Közde hazırlanan yemek"
  },
  {
    label: "İSOTUN İZİNDE · 05",
    title: "Yerel lezzetler",
    text: "İsot, taze otlar ve ustalıkla yoğrulan tarifler; Urfa mutfağının karakterini anlatıyor.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=88",
    alt: "Renkli yöresel sofra"
  },
  {
    label: "BİRLİKTE KEŞFEDELİM · 06",
    title: "Harran",
    text: "Konik kubbeli evleri ve köklü geçmişiyle, Urfa yolculuğuna bambaşka bir durak ekleyin.",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=88",
    alt: "Gün batımında tarihî şehir"
  }
];

const storyStack = document.querySelector("#storyStack");
const counter = document.querySelector("#storyCounter");
const enterButton = document.querySelector("#enterButton");
const intro = document.querySelector("#intro");
const introHeading = document.querySelector("#introHeading");
const siteShell = document.querySelector("#siteShell");
let currentStory = 0;

stories.forEach((story, index) => {
  const card = document.createElement("article");
  card.className = "story-card";
  card.setAttribute("role", "button");
  card.setAttribute("tabindex", index === 0 ? "0" : "-1");
  card.setAttribute("aria-label", `${story.title} kartını ilerlet`);
  card.innerHTML = `<img src="${story.image}" alt="${story.alt}" ${index > 1 ? 'loading="lazy"' : 'fetchpriority="high"'}><div class="story-card-copy"><span class="story-label">${story.label}</span><h2>${story.title}</h2><p>${story.text}</p></div>`;
  card.addEventListener("click", advanceStory);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      advanceStory();
    }
  });
  storyStack.append(card);
});

function advanceStory() {
  if (currentStory >= stories.length) return;
  const activeCard = storyStack.children[currentStory];
  activeCard.classList.add("is-dismissed");
  activeCard.setAttribute("aria-hidden", "true");
  currentStory += 1;
  const nextCard = storyStack.children[currentStory];
  if (nextCard) {
    nextCard.setAttribute("tabindex", "0");
    nextCard.focus({ preventScroll: true });
  }
  counter.textContent = `${String(Math.min(currentStory + 1, stories.length)).padStart(2, "0")} / ${String(stories.length).padStart(2, "0")}`;
  if (currentStory === stories.length) {
    counter.textContent = `${String(stories.length).padStart(2, "0")} / ${String(stories.length).padStart(2, "0")}`;
    document.querySelector(".story-hint").textContent = "YOLCULUK TAMAMLANDI";
    enterButton.hidden = false;
    enterButton.focus({ preventScroll: true });
  }
}

function openSite() {
  intro.classList.add("is-gone");
  siteShell.classList.add("is-visible");
  siteShell.removeAttribute("inert");
  document.body.classList.remove("intro-active");
  window.setTimeout(() => { intro.hidden = true; }, 950);
}

document.body.classList.add("intro-active");
window.setTimeout(() => introHeading.classList.add("is-fading"), 3200);
window.setTimeout(() => {
  if (!intro.hidden) introHeading.hidden = true;
}, 4200);
enterButton.addEventListener("click", openSite);
document.querySelector("#skipIntro").addEventListener("click", openSite);

const menuToggle = document.querySelector("#menuToggle");
const primaryNav = document.querySelector("#primaryNav");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Menüyü aç" : "Menüyü kapat");
  primaryNav.classList.toggle("is-open", !expanded);
});
primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Menüyü aç");
  }
});

const donateDialog = document.querySelector("#donateDialog");
document.querySelector("#donateButton").addEventListener("click", () => donateDialog.showModal());
document.querySelector("#dialogClose").addEventListener("click", () => donateDialog.close());
donateDialog.addEventListener("click", (event) => {
  if (event.target === donateDialog) donateDialog.close();
});
