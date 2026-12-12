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
  if (index === 0) card.classList.add("is-active-story");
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
  activeCard.classList.remove("is-active-story");
  activeCard.classList.add("is-dismissed");
  activeCard.setAttribute("aria-hidden", "true");
  currentStory += 1;
  const nextCard = storyStack.children[currentStory];
  if (nextCard) {
    nextCard.classList.add("is-active-story");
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

const placeStories = [
  {
    id: "balikligol",
    title: "Balıklıgöl ve Halilürrahman Platosu",
    district: "Eyyübiye · şehir merkezi",
    type: "city",
    category: "İnanç, mimari ve şehir belleği",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bal%C4%B1kl%C4%B1g%C3%B6l,_Urfa_2015-11.jpg?width=1400",
    imageAlt: "Balıklıgöl çevresinde su, taş ve yeşil alanların görünümü",
    lead: "Bir göletin çevresinde kümelenen yapılar, su canlıları, ağaç gölgeleri ve ziyaretçilerin sessizliği; Balıklıgöl'ü kent merkezinin en tanınan ortak buluşma alanlarından biri yapar.",
    sections: [
      ["Suyun çevresinde kurulan anlatı", "Balıklıgöl adı, kentte birbirine yakın iki su alanını ve onların çevresindeki tarihî-dinî yapıları anlatırken kullanılır. Halilürrahman Gölü ile Aynzeliha Gölü çevresinde dolaşırken, ziyaretçilerin gündelik hayatı ile inanç anlatılarının aynı mekânda buluştuğunu görürsünüz. Hz. İbrahim'in ateşe atılması ve ateşin suya, odunun balığa dönüşmesi hikâyesi İslamî gelenekte ve yerel hafızada önemli bir yere sahiptir. Bu anlatı bir inanç rivayetidir; alanın arkeolojik tarihini açıklayan bilimsel bir tarihlendirme değildir. İki anlatı biçimini birbirine karıştırmadan dinlemek, ziyaretin anlamını zenginleştirir."],
      ["Mimarinin ritmi", "Göl kıyısındaki Rızvaniye Camii ve medresesi, Halilürrahman Platosu'nun görünüşünü belirleyen tarihî yapılardandır. Kültür Portalı, caminin Rakka Valisi Rıdvan Ahmet Paşa tarafından 1736 yılında yaptırıldığını kaydeder. Külliyenin avlusu, kapısı ve kıyıyla kurduğu ilişkiyi görmek için yapıya yalnızca cepheden bakmayın: avlunun etrafında dolaşın, taş örgülerin ışıkla değişen tonlarını izleyin ve ibadet devam ediyorsa ziyaretinizi sessizce sürdürün. Cami içindeki süsleme ve mihrap gibi ayrıntıları incelerken yerel kullanımın önceliğini korumak, tarihî yapıya gösterilen saygının bir parçasıdır."],
      ["Nasıl deneyimlenir?", "Göl kıyısında acele etmeden dolaşın; suya, balıklara ve avlulardaki gündelik harekete zaman ayırın. Fotoğraf çekmek için farklı açılar ararken kalabalığın içinden geçmek yerine açık alanı ve diğer ziyaretçilerin mahremiyetini gözetin. Yakın çevredeki çarşıya ve tarihî hanlara yürüyerek devam etmek mümkündür; bu iki bölgeyi aynı gezi içinde birleştirmek merkezdeki mesafeleri verimli kullanır. Hava sıcak olduğunda gölgeli bir mola planlayın, suyun ya da hayvanların korunmasına zarar verecek yiyecek atmayın ve balıkları beslemenin güncel alan kurallarına uygun olup olmadığını görevlilere sorun."],
      ["Ziyaret notu", "Burası yaşayan bir ziyaret ve ibadet alanıdır; sessiz bölümlerde ses seviyenizi düşürün, ibadethanelere uygun kıyafet ve davranış kurallarına uyun. Günün saati ve mevsim manzarayı değiştirir; sabah ışığı, akşamüstü gölgeleri ve hafta sonu kalabalığı farklı deneyimler sunar. Belirli bir açılış saati veya balık besleme uygulaması bu dergide garanti edilmez. Güncel erişim bilgisi için Şanlıurfa Kültür Portalı'nı ve alan görevlilerinin duyurularını kontrol edin."]
    ],
    source: "https://www.kulturportali.gov.tr/turkiye/sanliurfa/gezilecekyer/rizvaniye-camii",
    sourceLabel: "Kültür Portalı · Rızvaniye Camii"
  },
  {
    id: "gobeklitepe",
    title: "Göbeklitepe",
    district: "Haliliye · kent merkezinin kuzeydoğusu",
    type: "history",
    category: "Neolitik dönem ve arkeoloji",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/G%C3%B6bekli_tepe.JPG?width=1400",
    imageAlt: "Göbeklitepe'deki T biçimli dikilitaşları gösteren arkeolojik alan",
    lead: "Germuş Dağları'ndaki kireçtaşı yükseltiler üzerinde yer alan Göbeklitepe, anıtsal taş yapılarıyla erken Neolitik dönem topluluklarının ortak yaşamını araştırmaya açar.",
    sections: [
      ["Taşların anlattığı şey", "UNESCO, Göbeklitepe'de avcı-toplayıcı toplulukların MÖ 9600–8200 arasına tarihlenen anıtsal yuvarlak-oval ve dikdörtgen yapılar kurduğunu belirtir. Bazı T biçimli kireçtaşı dikilitaşların üzerinde yaban hayvanı kabartmaları bulunur; UNESCO kaydında en yüksek örneklerden bazılarının 5,5 metreye ulaştığı aktarılır. Bu yapıların toplumsal buluşmalar ve ritüellerle ilişkili olduğu düşünülür; amaçları, günlük yaşamları ve inanç dünyaları hâlen arkeolojik araştırmalarla tartışılır. Alanın önemini anlamak, onu tek bir kesin açıklamaya indirgemek yerine buluntu, yorum ve devam eden bilimsel çalışmayı birlikte değerlendirmeyi gerektirir."],
      ["Bir kazı alanına nasıl bakılır?", "Dikilitaşların çevresindeki duvar ve bank izleri, yapının yalnızca dik duran taşlardan oluşmadığını gösterir. Kabartmalardaki tilki, yılan, kuş ve diğer hayvan betimlemeleri; insanların çevrelerindeki canlı dünyayı nasıl gözlemlediğine dair sorular doğurur. Fotoğraflara yakından bakarken her figürü bugünkü sembol sözlükleriyle kesin biçimde açıklamaktan kaçının. Arkeoloji alanında görülen düzen, kazı ve koruma çalışmalarıyla şekillenir; ziyaretçi güzergâhı hassas kalıntıları korumak için sınırlandırılabilir. Yürüyüş yolunun dışına çıkmamak ve taşlara dokunmamak, gelecek araştırmalar için bu dokuyu korur."],
      ["Müze ile birlikte düşünün", "Şanlıurfa Arkeoloji Müzesi, bölgedeki uzun tarihsel çerçeveyi kurmak ve farklı yerleşimlerden gelen eserleri bağlamlarıyla okumak için iyi bir tamamlayıcı duraktır. Müze sayfası; Paleolitik dönemden başlayıp Neolitik dönem, Göbeklitepe buluntuları, Nevali Çori ve sonraki dönemlere uzanan koleksiyonlardan söz eder. Önce müzede dönemlerin ve buluntu türlerinin genel sırasını kavrayıp sonra ören yerini ziyaret etmek, taş yapıları daha bilinçli görmenize yardımcı olabilir. Tersini tercih ederseniz, müzedeki eserler sahada edindiğiniz soruları derinleştirebilir."],
      ["UNESCO statüsü ve ziyaret", "Göbeklitepe 2018 yılında UNESCO Dünya Mirası Listesi'ne kaydedilmiştir. UNESCO tanımı, burayı insanlık tarihindeki en eski tapınak olarak kesin hükümle adlandırmaz; avcı-toplayıcı grupların büyük ölçekli anıtsal ve muhtemelen törensel yapılarını anlatır. Ziyaret alanı açık bir arkeolojik peyzajdır: güneş, rüzgâr ve arazi koşulları geziyi etkileyebilir. Ziyaret saatleri, ulaşım ve bilet bilgileri dönemsel değişebileceğinden yola çıkmadan Müze ve Örenyeri sayfasını kontrol edin. Erişilebilir güzergâhlar ve hizmetler hakkında ihtiyaçlarınızı önceden ilgili kuruma sorun."]
    ],
    source: "https://whc.unesco.org/en/list/1572/",
    sourceLabel: "UNESCO · Göbeklitepe Dünya Mirası kaydı"
  },
  {
    id: "harran",
    title: "Harran ve kümbet evler",
    district: "Harran · şehir merkezinin güneyi",
    type: "history",
    category: "Yerleşim tarihi ve geleneksel mimari",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=88",
    imageAlt: "Güneş ışığında taş ve tuğla mimari ayrıntısı",
    lead: "Harran, tarihî yerleşim alanı, anıtsal kalıntıları ve konik kubbeli evleriyle Urfa gezisinin merkez dışındaki en katmanlı duraklarından biridir.",
    sections: [
      ["Bir yerleşimden fazlası", "Harran'ın önemi yalnızca tek bir yapıdan kaynaklanmaz. UNESCO Geçici Listesi'ndeki “Harran and Sanliurfa” kaydı, bölgenin Yukarı Mezopotamya'daki konumunu, tarihî ticaret yollarıyla ilişkisini ve eski Harran'ın geçmişteki önemini aktarır. Geçici liste, bir alanın UNESCO Dünya Mirası Listesi'ne kesin olarak kaydedildiği anlamına gelmez; adaylık dosyasının ve değerlendirmenin ayrı bir aşamasıdır. Alandaki kalıntılara bakarken tarihî yerleşimi, günümüzde yaşayan ilçe merkezinden ayırmayı ve iki mekân arasındaki sürekliliği fark etmeyi deneyin."],
      ["Kubbeli evlerin yapım dili", "Kültür Portalı, Harran'la özdeşleşen arı kovanı biçimli yapıların kareye yakın bir taban üzerine tuğlaların bindirme tekniğiyle daralarak örülmesiyle oluştuğunu anlatır. Kayıtta günümüze ulaşan örneklerin yaklaşık 250 yıl önce Harran Ören Yeri'nden toplanan tuğlalarla inşa edildiği belirtilir. Bu bilgi, her evin aynı yaşta veya aynı teknikle yapıldığı iddiası değildir; farklı evlerin tarihini ve kullanımını yerinde okurken rehber veya yerel kaynaklardan teyit alın. Kubbelerin biçimi, geniş açıklığı kapatmak için tuğla sıralarını içeri doğru taşıran yapım yaklaşımını görünür kılar."],
      ["İklimle ilişki", "Kültür Portalı, evlerin malzeme ve mimari özelliklerinin iç mekânı yazın serin, kışın sıcak tutmaya yardımcı olduğunu kaydeder. Kerpiç sıva, tuğla ve hacim düzeni çevrenin iklimiyle kurulan tasarım ilişkisini gösterir. Bu yapıları yalnızca fotoğraf fonu gibi değil, günlük yaşamı şekillendiren bir konut çözümü olarak düşünün: gölge, hava dolaşımı, avlu ve duvar kalınlığı gibi ayrıntılara bakın. Günümüzün iklim uyumlu mimarisiyle karşılaştırma yapmak da geleneksel bilginin nasıl çalıştığını anlamak için verimli bir yol sunar."],
      ["Ziyaret ve koruma", "Kümbet evlerinin bir bölümü müze veya tanıtım alanı olarak düzenlenmiş olabilir; belirli yapıların açık olduğunu varsaymayın. Özel mülk, korunması gereken arkeolojik kalıntı ve kamusal alanı ayırt edin; izinsiz kapıdan girmeyin, duvarlara tırmanmayın ve tuğla sökmeyin. Şehir merkezinden ilçeye ulaşımı ve alanların güncel erişimini ayrı ayrı planlayın. Kültür Portalı kaydı Harran'ın 2000 yılından beri UNESCO Geçici Listesi'nde olduğunu bildirir; ziyaret öncesinde bu statüyü ve ilgili alan bilgisini resmî kaynaklardan yeniden kontrol edin."]
    ],
    source: "https://www.kulturportali.gov.tr/turkiye/sanliurfa/gezilecekyer/harran-kumbet-evleri",
    sourceLabel: "Kültür Portalı · Harran Kümbet Evleri"
  },
  {
    id: "muze",
    title: "Şanlıurfa Arkeoloji Müzesi",
    district: "Haliliye · şehir merkezi",
    type: "history",
    category: "Arkeoloji ve koleksiyonlar",
    image: "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=1400&q=88",
    imageAlt: "Müze salonunda sergilenen tarihî eserler",
    lead: "Bölgeden gelen buluntuları kronolojik bir anlatıyla izlemek, Urfa çevresindeki yerleşimlerin ölçeğini tek bir ören yerine sığmayan biçimde kavramayı sağlar.",
    sections: [
      ["Koleksiyonun geniş zaman aralığı", "T.C. Kültür ve Turizm Bakanlığı Müze sayfası, Şanlıurfa Arkeoloji Müzesi'nde Paleolitik dönem yüzey buluntuları ve canlandırmalardan başlayarak Neolitik eserleri, Göbeklitepe ve Nevali Çori buluntularını, daha sonraki dönemlerden seçkileri tanıtır. Koleksiyonun kronolojik kurgusu, bölgenin tarihini tek bir anıt üzerinden değil, farklı toplulukların ürettiği nesneler ve yerleşim izleri üzerinden düşünme olanağı verir. Eser etiketlerini, bulunduğu yer ve döneme ilişkin bilgilerle birlikte okumak, kısa bir salon gezisini bile daha anlamlı kılar."],
      ["Balıklıgöl Heykeli", "Müze tanıtımında Balıklıgöl Adamı olarak bilinen insan heykeli, Neolitik dönem koleksiyonunun dikkat çeken parçalarından biri olarak anılır. Bir heykelin tarihini veya bulunduğu konumu konuşurken müze etiketini ve resmî koleksiyon açıklamasını esas alın. Eserin görünüşünü bugünkü yüz ifadeleri ve kimlik kategorileriyle kesin biçimde yorumlamak yerine, kullanılan taş, yüzey işçiliği ve sergileme bağlamını gözlemlemek daha güvenilir bir başlangıçtır. Müzecilikte bir buluntunun bağlamı, kendisi kadar önemlidir."],
      ["Bir müze gezisini verimli kılmak", "Girişte plan veya kat şemasını alın, ilginizi çeken bölümleri not edin ve her vitrindeki her ayrıntıyı aynı hızda tüketmeye çalışmayın. Bölgesel tarih açısından Neolitik dönemi, yerleşim yaşamını ve çevre kazıları tanıtan salonlara zaman ayırın; ardından seçtiğiniz objelere geri dönün. Çocuklarla geziyorsanız bir hayvan kabartması veya taş alet gibi tek bir tema belirlemek dikkati canlı tutabilir. Fotoğraf çekimi, tripod, çanta ve erişilebilirlik kuralları değişebileceğinden görevlilerin güncel yönlendirmelerine uyun."],
      ["Saat ve erişilebilirlik bilgisi", "Bakanlığın Müze portalında ziyaret saatleri ve kapanış bilgileri yayımlanır; bu saatler tatil, bakım ve mevsim düzenlemeleriyle değişebilir. Bu dergi belirli bir saat veya bilet ücreti sabitlemez. Yolculuk günü resmî müze sayfasını açın, gişe kapanışını ayrıca kontrol edin ve ziyaret sürenizi buna göre planlayın. Hareket kısıtlılığı, işitme/görme desteği veya bebek arabasıyla erişim gibi bir ihtiyacınız varsa, giriş ve salon hizmetlerini önceden müzeye sorarak geziyi rahatlatabilirsiniz."]
    ],
    source: "https://muze.gov.tr/Language/Index/TR?url=%2Fmuze-detay%3FDistId%3DSUM%26SectionId%3DSUM02",
    sourceLabel: "T.C. Kültür ve Turizm Bakanlığı · Şanlıurfa Arkeoloji Müzesi"
  },
  {
    id: "halfeti",
    title: "Halfeti ve Fırat kıyısı",
    district: "Halfeti · kent merkezinin kuzeybatısı",
    type: "nature",
    category: "Nehir manzarası ve yerleşim tarihi",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=88",
    imageAlt: "Gün ışığının su yüzeyinde oluşturduğu yansımalar",
    lead: "Fırat kıyısındaki eski ve yeni yerleşim dokusu, baraj gölünün meydana getirdiği büyük dönüşümün ve kıyı yaşamının birlikte okunabildiği bir manzara sunar.",
    sections: [
      ["Suyun değiştirdiği coğrafya", "Kültür Portalı, Birecik Barajı'nın 2000 yılında devreye girmesiyle eski Halfeti'nin önemli bir bölümünün su altında kaldığını, kalan kesimde yeni yerleşimin oluştuğunu aktarır. Bu nedenle Halfeti'de görülen manzarayı yalnızca estetik bir su görüntüsü olarak ele almak eksik kalır: kıyıdaki yaşam, taşınan topluluklar ve sular altında kalan yapılar da bu görünümün parçasıdır. Fotoğraf çekerken bölge sakinlerinin günlük hayatını ve geçmişte yaşanan yer değiştirmeyi dekor gibi kullanmaktan kaçının; bu hafızayı saygıyla anın."],
      ["Eski yerleşimin dokusu", "Taş evler, dar sokaklar, kıyıdaki yapı izleri ve Merkez Camii çevresi ilçenin mimari karakterini yansıtır. Su seviyesine göre görünen kıyı çizgisi ve yapılara erişim değişebileceğinden, eski bir fotoğraftaki manzarayla bugünkü görünümün aynı olacağını varsaymayın. Güneş ışığının suya vurduğu saatlerde fotoğraf için güzel yansımalar oluşabilir; ancak dar sokaklarda ve özel mülklere yakın alanlarda sakinlerin mahremiyetine dikkat edin. Yerel anlatıları dinlerken kişisel deneyimlerin tek bir ortak hikâyeye indirgenmemesi önemlidir."],
      ["Tekne gezisi seçenekleri", "Kültür Portalı, Fırat üzerinde Halfeti'den hareket eden tekne gezilerinin Savaşan köyü ve Rumkale doğrultusunda farklı noktaları gösterebildiğini aktarır. Güzergâh, sürenin yaklaşık bir saat olması, ücret ve hareket saatleri işletmeye ve sezona göre değişebilir; içerik burada sabit bir tur taahhüdü vermez. İskelede güncel güzergâhı, can yeleği uygulamasını, çocuklar için güvenlik koşullarını ve dönüş saatini sorun. Rüzgâr ve hava durumu değişiklik yaratabilir; tekneye binmeden önce kendi güvenliğinizi ve grubunuzun ihtiyaçlarını değerlendirin."],
      ["Ziyaret etiği ve plan", "Halfeti şehir merkezine yakın kısa bir durak gibi görünse de ilçeye gidiş-dönüş için ulaşım zamanı ayırın. Bölgeyi başka bir ile veya ilçeye bağlayan yolların güncel durumunu kontrol edin; tekne turları için rezervasyon gerektiğini varsaymayın ya da gerekmediğini varsaymayın, işletmeyle doğrudan teyitleşin. Yerel işletmeleri tercih etmek, ziyaretin bölge ekonomisine katkı sağlamasına yardımcı olabilir. Atıkları yanınızda götürün, suya bir şey atmayın ve tarihi dokunun korunması için yapı taşlarına müdahale etmeyin."]
    ],
    source: "https://www.kulturportali.gov.tr/turkiye/sanliurfa/gezilecekyer/halfeti-1",
    sourceLabel: "Kültür Portalı · Halfeti"
  },
  {
    id: "karahantepe",
    title: "Karahantepe",
    district: "Haliliye · Tek Tek Dağları yönü",
    type: "nature",
    category: "Neolitik dönem ve arkeoloji",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=88",
    imageAlt: "Kireçtaşı ve eski taş mimarisini çağrıştıran arkeolojik manzara",
    lead: "Karahantepe, Tek Tek Dağları çevresinde yürütülen araştırmaların Neolitik dönem topluluklarını ve bölgedeki anıtsal mimariyi birlikte incelemesine katkı sunar.",
    sections: [
      ["Araştırma sahasının yeri", "Şanlıurfa Müze portalının Karahantepe açıklaması, alanı kent merkezinin yaklaşık 55 kilometre doğusunda, Tek Tek Dağları Milli Parkı içindeki kireçtaşı yükseltilerden birinde konumlandırır. Aynı açıklama, yüzey taraması ve jeomanyetik ölçümlerin farklı bölümleri işaret ettiğini; bazı teraslarda T biçimli dikilitaşların üst kısımlarının görüldüğünü kaydeder. Bu mesafe ve arazi bilgisi planlama için genel bir çerçevedir, güncel yol koşulunun veya toplu taşıma sıklığının garantisi değildir."],
      ["Göbeklitepe ile birlikte okuma", "Karahantepe ve Göbeklitepe, aynı geniş kültürel peyzajda araştırılan ve erken dönem topluluklarının yerleşim, üretim ve ortak etkinlikleri üzerine sorular doğuran alanlardır. İki yerin aynı olduğu veya aynı amaçla kullanıldığı sonucuna varmak doğru olmaz; kazı verileri, mimari düzen ve buluntular kendi bağlamında değerlendirilmelidir. Şanlıurfa Arkeoloji Müzesi'nde bölgeden gelen eserleri görmek, saha araştırmalarını tek bir fotoğraf veya popüler başlık yerine buluntu ilişkileri üzerinden düşünmenize yardımcı olur."],
      ["Araziyi korumak", "Açık ve kırsal bir alanda dolaşım; güneş, rüzgâr, zemin ve gölge koşullarından etkilenebilir. Ziyaretçiye açık güzergâhın dışına çıkmayın, yüzeydeki taşları toplamayın ve kazı alanında iz bırakmayın. Araştırma ve koruma ekiplerinin işaretlemeleri zamanla değişebilir; bariyerleri aşmak hem tarihî mirası hem ziyaretçiyi tehlikeye sokabilir. Rahat ayakkabı, su ve güneşten korunma gibi kişisel hazırlıklarınızı mevsime göre yapın."],
      ["Yola çıkmadan teyit", "Karahantepe için Müze portalındaki tanıtımı okuyun ve o gün ziyaretçi kabul edilip edilmediğini resmî kanaldan doğrulayın. Kazı, koruma, yol çalışması veya özel program nedeniyle erişim değişebilir. Bu sayfada açık/kapalı bilgisi, saat, bilet veya rehberlik hizmeti kesinleştirilmez. Kendi aracınızla veya yetkili bir gezi hizmetiyle ulaşım seçeneğini araştırın; sürüş ve dönüş planını gün ışığına göre yapın."]
    ],
    source: "https://muze.gov.tr/Language/Index/TR?url=%2Fmuze-detay%3FDistId%3DMRK%26SectionId%3DKRH01",
    sourceLabel: "T.C. Kültür ve Turizm Bakanlığı · Karahantepe Örenyeri"
  },
  {
    id: "gumruk-hani",
    title: "Gümrük Hanı ve çarşılar",
    district: "Eyyübiye · tarihî merkez",
    type: "city",
    category: "Ticaret tarihi ve yaşayan şehir",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Street_scene,_%C5%9Eanl%C4%B1urfa.jpg?width=1400",
    imageAlt: "Şanlıurfa'nın tarihî merkezindeki sokak dokusu",
    lead: "Han avlusu ile çevresindeki çarşılar, ticaretin, zanaatın ve gündelik karşılaşmaların kent mekânını nasıl biçimlendirdiğini gösterir.",
    sections: [
      ["Han fikri: barınma, depolama ve alışveriş", "Gümrük Hanı, Şanlıurfa'nın tarihî çarşı dokusundaki avlulu yapılardan biridir. İkincil yerel tarih kaynaklarında 16. yüzyıla ve Osmanlı dönemi ticaret hayatına bağlanır; bu bilgi yapının her bölümü için kesin bir tarihlendirme yerine yapının tarihî konumunu anlamak için kullanılmalıdır. Hanları yalnızca güzel taş cepheler olarak değil, yolculuk eden tüccarların, malların ve kent sakinlerinin aynı avluda kesiştiği işlevsel yapılar olarak değerlendirin. Avluya girince çevreyi bir tam tur dolaşmak, giriş-çıkışların ve dükkânların yerleşimini fark etmenizi sağlar."],
      ["Çarşılarda gözlem", "Tarihî merkezde bakırcılık, baharat, kumaş ve gündelik ihtiyaçlarla ilgili dükkânlar yan yana bulunabilir; ürün çeşitliliği zamanla değişir. Bir dükkânın önünde durup fotoğraf çekmeden önce esnafa izin sormak, alışveriş yapmasanız da kısa bir selam vermek ve yolu kapatmamak iyi bir ziyaret adabıdır. El işçiliği ürünü alırken malzemenin, üretim yerinin ve yapım biçiminin ne olduğunu sorabilirsiniz. Turistik bir objenin yerel üretim olduğunu varsaymayın; satıcıdan açık bilgi isteyin."],
      ["Avluda mola", "Han avlusu dinlenmek için doğal bir eşik sunar. Çay içmek veya kısa bir mola vermek isterseniz işletmenin güncel hizmetini ve oturma düzenini yerinde görün. Avluda sabahın sessizliği, gün içindeki hareketlilik ve akşamüstü ışığı farklı bir hava yaratabilir. Bir grup halinde geziyorsanız başkalarının geçiş alanını açık bırakın. Yapının taşlarına yazı yazmamak, duvara tırmanmamak ve atığı geride bırakmamak, gündelik kullanım ile kültürel mirasın birlikte sürmesine yardımcı olur."],
      ["Yürüyüş bağlantısı", "Gümrük Hanı'nı Balıklıgöl, kapalı çarşılar ve yakın tarihî yapılarla birleştiren yürüyüş rotası kurabilirsiniz. Harita uygulamaları dar sokaklarda yanıltıcı olabileceğinden tabelaları ve yerel yönlendirmeyi de kullanın. Rotayı ibadet saatlerine, kalabalığa, sıcaklığa ve grubunuzun hareket hızına göre ayarlayın. Bu mahalleler yaşayan yerleşimlerdir; pencereler, avlular ve ev girişleri turistik dekor değildir. Mahalle sakinlerini izinsiz görüntülemekten kaçının."]
    ],
    source: "https://sanliurfa.com/tarihi-yerler/gumruk-hani",
    sourceLabel: "Yerel tarih notu · Gümrük Hanı (ikincil kaynak)"
  },
  {
    id: "rizvaniye",
    title: "Rızvaniye Camii ve Medresesi",
    district: "Eyyübiye · Balıklıgöl kıyısı",
    type: "city",
    category: "Osmanlı dönemi mimarisi",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=88",
    imageAlt: "Taş kemerli tarihî yapı ve avlu",
    lead: "Göl kıyısındaki cami ve medrese, Balıklıgöl platosunun tarihî siluetinde suyla mimarinin birlikte algılandığı bir duraktır.",
    sections: [
      ["1736'ya uzanan kayıt", "Kültür Portalı, Rızvaniye Camii'nin Halilürrahman Gölü'nün kuzey kenarında bulunduğunu ve Rakka Valisi Rıdvan Ahmet Paşa tarafından 1736 yılında yaptırıldığını bildirir. Kaynaklarda yapının adı Rıdvaniye biçiminde de geçebilir. Caminin çevresindeki medrese ve külliye öğelerini aynı tarihî çevrenin parçaları olarak ele almak, tek yapıyı izole bir fotoğraf noktasına dönüştürmekten daha anlamlıdır. Bir yapı hakkındaki bilgi farklı yerel kaynaklarda değişik biçimde aktarılıyorsa, resmî tanıtım kaydını başlangıç noktası alın."],
      ["Mimariyi okumak", "Yapıya yaklaşırken kapı, avlu, göl kıyısı ve duvar yüzeylerinin birbirine göre konumuna bakın. Ahşap kapı, taş işçiliği ve iç mekândaki mihrap gibi öğeler mimari anlatının parçalarıdır; bunları görmek için ziyaret koşullarına uyun. Camilerde ibadet devam edebilir; ziyaret için uygun olmayan alanlara girmeyin ve fotoğraf çekimi konusunda görevliye danışın. Yapının işlevini sürdürmesi, tarihî değerinin gündelik yaşamla iç içe olduğunu hatırlatır."],
      ["Ziyaret davranışı", "İbadethane alanında sakin ve ölçülü davranın; ziyaret saatlerini ibadet düzenine göre planlamak için yerel duyuruları gözleyin. Giyim, ayakkabı ve fotoğraf kuralları değişebilir. İzin verilmeden ibadet eden kişileri çekmeyin, telefonunuzu sessiz moda alın ve girişteki yönlendirmelere uyun. Avluyu toplu fotoğraf çekimi için kapatmak yerine diğer ziyaretçilere alan bırakın."],
      ["Balıklıgöl rotasındaki yeri", "Rızvaniye'yi Halilürrahman Gölü, yakın çevredeki avlular ve çarşı yönüne devam eden bir merkez yürüyüşüne ekleyebilirsiniz. Rota kısa görünse de merdiven, kalabalık, zemin ve sıcaklık bazı ziyaretçiler için yürümeyi zorlaştırabilir. Erişilebilir giriş ve dinlenme noktalarının durumunu önceden öğrenmek geziyi kolaylaştırır. Bu sayfadaki açıklama tarihî yapı tanıtımıdır; ibadet veya kurum kurallarının yerini almaz."]
    ],
    source: "https://www.kulturportali.gov.tr/turkiye/sanliurfa/gezilecekyer/rizvaniye-camii",
    sourceLabel: "Kültür Portalı · Rızvaniye Camii"
  },
  {
    id: "halfeti-firat",
    title: "Fırat kıyısı ve Savaşan yönü",
    district: "Halfeti · tekne iskelesi çevresi",
    type: "nature",
    category: "Su manzarası ve hafıza",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=88",
    imageAlt: "Fırat'ı çağrıştıran geniş su yüzeyi ve kıyı çizgisi",
    lead: "Halfeti'deki tekne rotaları kıyı manzarasını, su altında kalmış yerleşim izlerini ve bölgedeki gündelik yaşamı aynı gezide görünür kılar.",
    sections: [
      ["Kıyıdan görünen hafıza", "Kültür Portalı, Halfeti'nin bir bölümünün Birecik Barajı nedeniyle sular altında kaldığını ve eski yerleşimin bazı yapılarının bugünkü manzara içinde iz bıraktığını anlatır. Bu dönüşüm, yalnızca turistik bir tekne rotası değil; evlerini ve yaşam alanlarını geride bırakmak zorunda kalan insanlar için toplumsal bir değişimdir. Ziyaret sırasında fotoğraf ve anlatıları bu tarihsel bağlamdan koparmamaya çalışın. Su çizgisinin değişmesi görüntüyü de etkileyebilir; geçmişte çekilmiş fotoğraflarla güncel kıyı arasındaki farkı merak etmek, çevresel değişimi anlamanın bir yoludur."],
      ["Tekne rotasında ne sorulur?", "İskelede hangi güzergâhın izleneceğini, turun hangi noktalarda duracağını, toplam süresini ve çocuklar için güvenlik uygulamasını sorun. Kültür Portalı, Savaşan ve Rumkale yönünün bazı tekne gezilerinde görülebildiğini kaydeder; her turun bu güzergâhı izlediği anlamına gelmez. Tur ücretini, hareket saatini ve dönüş yerini işletmeyle teyitleşin. Hava koşulları veya yoğunluk nedeniyle değişiklik olabileceğini akılda tutun."],
      ["Su güvenliği", "Tekneye binerken can yeleğinin nerede olduğunu öğrenin ve çocukların yeleği doğru bedenle giydiğinden emin olun. Tekne hareket hâlindeyken kenarlara çıkmayın, kaptanın talimatlarına uyun ve dengeyi etkileyebilecek ani hareketlerden kaçının. Yüzme veya su sporları etkinliğinin her noktada serbest olduğunu varsaymayın. Suya atık veya yiyecek bırakmamak, hem çevreyi hem kıyıdaki canlıları korur."],
      ["Duyarlı bir ziyaret", "Halfeti'de yerel işletmelerden hizmet almak, ziyaretin yerel ekonomiye katkı sağlamasını destekleyebilir. Fiyatı ve hizmet içeriğini önceden konuşun; zorunlu veya standart olmayan ücretleri resmî gibi kabul etmeyin. Evlerin, teknelerin ve insan yüzlerinin fotoğrafı için izin alın. Bölgenin suyla kurduğu ilişkiyi yalnızca bir manzara gibi değil, değişen yerleşim düzeni ve insanların hatıralarıyla birlikte düşünün."]
    ],
    source: "https://www.kulturportali.gov.tr/turkiye/sanliurfa/gezilecekyer/halfeti-1",
    sourceLabel: "Kültür Portalı · Halfeti"
  },
  {
    id: "sanliurfa-mutfak",
    title: "Şanlıurfa mutfağına giriş",
    district: "Şehir merkezi ve ilçeler",
    type: "city",
    category: "Sofra kültürü",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=88",
    imageAlt: "Renkli sebzeler ve ortak sofrayı çağrıştıran tabak",
    lead: "Yöresel mutfak; ürün, mevsim, ateş ve ustalığın yanında birlikte yeme kültürüyle de şekillenir.",
    sections: [
      ["Malzemenin coğrafyası", "Urfa mutfağını tek bir baharatla açıklamak mümkün değildir. Bulgur, et, yoğurt, sebze, kuru bakliyat ve mevsim ürünleri farklı yemeklerde farklı görevler üstlenir. İsot, kurutma ve biber işleme geleneğiyle tanınır; ancak her yemeğin ölçüsü, acılığı ve hazırlanma yöntemi evlere ve ustalara göre değişebilir. Pazarlarda ürün alırken üreticiye çeşidi, mevsimi ve kullanım önerisini sorun. Yemeği yalnızca “acı” olarak etiketlemek, malzemenin dumanlı, meyvemsi ve derin aromalarını gözden kaçırır."],
      ["Sofra bir araya gelme biçimi", "Bazı yemekler ortak tabaktan, bazıları porsiyon veya sarma şeklinde sunulur. Sofradaki paylaşma biçimi ev sahibinin ve işletmenin tercihidir; herkesin aynı düzeni uyguladığını varsaymayın. Yemeğe başlamadan önce servis sırasını ve içeriği sormak, hem kültürel merakı hem beslenme ihtiyacını karşılar. Özel günlerde ve kalabalık aile sofralarında yemek, sohbetin ritmine göre uzayabilir. Bir tabaktaki malzemeler kadar onun ne zaman ve kimlerle paylaşıldığını da öğrenmek mutfak anlatısını zenginleştirir."],
      ["Gıda güvenliği ve alerjen", "Süt ürünü, gluten, kuruyemiş, susam veya et içeren yemekler için işletmeden içerik bilgisi alın. Çiğ etle hazırlanmış geleneksel ürünlerde soğuk zincir ve hijyen koşullarını özellikle sorun; uzun süre oda sıcaklığında beklemiş ürünü tüketmeyin. Alerjiniz varsa yalnızca yemeğin adını değil sos, baharat karışımı ve hazırlama yüzeylerini de sorun. Bu dergi restoran tavsiyesi veya sağlık yönlendirmesi vermez; güvenli tüketim tercihi ziyaretçiye ve hizmet sağlayıcıya aittir."],
      ["Tarifi korumak", "Tescilli ürün tanımı, belirli içerik ve üretim adımlarını kayda geçirir; ev tarifleri ise birebir aynı olmak zorunda değildir. Türk Patent ve Marka Kurumu kayıtları bu farkı anlamak için yararlı bir başvuru kaynağıdır. Bir üreticiye tarifini sorarken paylaşmak istemediği bilgiyi zorlamayın; emeği, bilgisini ve ticari sırlarını gözetin. Bu sayfadaki tarif notları kültürel tanıtım içindir ve her evin, fırının veya lokantanın uygulamasını temsil ettiği iddiasında değildir."]
    ],
    source: "https://ci.turkpatent.gov.tr/cografi-isaretler?cityId=63",
    sourceLabel: "Türk Patent ve Marka Kurumu · Şanlıurfa coğrafi işaretleri"
  },
  {
    id: "harran-oren-yeri",
    title: "Harran Ören Yeri",
    district: "Harran · Harran Ovası",
    type: "history",
    category: "Antik kent ve yerleşim katmanları",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=88",
    imageAlt: "Tarihî taş ve tuğla kalıntılarını çağrıştıran arkeolojik doku",
    lead: "Harran Ören Yeri; höyük, sur, kale ve farklı dönemlere ait mimari izleriyle, antik kentin bugünkü ilçe içindeki yerini anlamaya açılır.",
    sections: [
      ["Ova merkezindeki kent", "Kültür Portalı, Harran Ören Yeri'ni Harran Ovası'nın merkezinde ve Şanlıurfa kent merkezinin yaklaşık 44 kilometre güneyinde konumlandırır. Aynı kayıt, Harran adının MÖ 2. binyılın başlarına ait Kültepe ve Mari tabletlerinde geçtiğini aktarır. Bu yazılı kayıtlardaki adın bugünkü kentle ilişkisi, bölgenin uzun yerleşim tarihini okumada önemli bir ipucudur. Antik kentin günümüzdeki kalıntıları, bu uzun sürecin yalnızca bazı mimari parçalarını korur."],
      ["Kalıntıların oluşturduğu bütün", "Höyük, kale, sur ve cami gibi yapı kalıntıları ayrı ayrı fotoğraflanabilir; ancak bunları tek bir kent planının parçaları olarak düşünün. Surların izini takip ederken kalıntının hangi döneme ait olduğunu etiket veya resmî kaynakla doğrulayın. Bir yapının eski kent merkezi içinde bulunması, bütün unsurların aynı anda yapıldığı anlamına gelmez. Müze kaydında anlatılan bilgilerle sahada gördüklerinizi karşılaştırıp sorularınızı not edin."],
      ["Harran ve bilgi tarihi", "Kültür Portalı, Harran'ın tarihî kaynaklarda astronomi ve eğitimle anılan bir merkez olduğunu; kentle ilişkilendirilen üniversite kalıntılarının da ziyaret anlatısında yer aldığını aktarır. Bu tarihî önem, bugün görülen her kalıntıyı bir eğitim yapısı olarak adlandırmayı haklı çıkarmaz. Bir yapının işlevi hakkında kesin konuşmadan önce plan, yazıt ve uzman yayını gibi kanıtları arayın. Popüler anlatıdaki “ilk üniversite” nitelemesini kaynakta nasıl ve hangi tarihsel anlamda kullandığını kontrol ederek aktarın."],
      ["Ziyaret öncesi", "Ören yeri ile kümbet evlerini aynı yer veya aynı dönem sanmayın; her iki durak için erişim ve güncel ziyaret bilgisini ayrı doğrulayın. Resmî kayıtta yer alan rivayetleri tarihî belgeyle karıştırmadan aktarın. Sıcak ve açık arazide yürüme süresi planınıza etki edebilir; su, gölge ve dönüş ulaşımını hesaba katın. Taşlara tırmanmayın, yüzeyden parça almayın ve koruma sınırlarını aşmayın."]
    ],
    source: "https://www.kulturportali.gov.tr/turkiye/sanliurfa/gezilecekyer/harran-oren-yeri",
    sourceLabel: "Kültür Portalı · Harran Ören Yeri"
  },
  {
    id: "sogmatar",
    title: "Soğmatar Antik Kenti",
    district: "Tek Tek Dağları · Harran yönü",
    type: "history",
    category: "Kaya mezarları ve kült alanı",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=88",
    imageAlt: "Açık arazide kayaya oyulmuş tarihî alanı çağrıştıran kaya dokusu",
    lead: "Soğmatar'daki mağara, kutsal tepe, kabartmalar ve kaya mezarları; antik toplulukların çevre ve inançla kurduğu ilişkiye dair somut izler taşır.",
    sections: [
      ["Tek Tek Dağları'nda bir kült alanı", "Kültür Portalı, Soğmatar'ı Harran'ın yaklaşık 53 kilometre kuzeyinde ve MS 2. yüzyıla tarihlenen bir alan olarak tanıtır. Aynı kayda göre bölgede Ay Tanrısı Sin'le ilişkilendirilen mağara, kutsal tepe, tanrı kabartmaları, yazıtlar ve kaya mezarları bulunur. Bu bilgiler, alanın dönemin inanç dünyasıyla ilişkisini araştırmak için başlangıç sağlar; tek başına bütün topluluğun ritüellerini veya sosyal düzenini açıklamaz."],
      ["Kaya yüzeyindeki izler", "Kayaya oyulmuş mezar odaları, nişler ve yüzey yazıları açık arazide farklı noktalara dağılmıştır. Bu izleri gezerken taşın dokusuna dokunmayın ve yazıtları kendi başınıza kazımaya çalışmayın. Yüzeyde görülen çizgiler bazen doğal aşınma veya modern hasar olabilir; arkeologların tanımlaması olmadan yeni bir bulgu gibi yorumlamayın. Gölge az olabileceği için alanı dolaşma süresi, sıcaklık ve rüzgâr koşullarına göre planlayın."],
      ["İnanç tarihi ve dil", "Kültür Portalı, bölgenin Ay ve gezegen tanrılarıyla ilişkili bir kült merkezi olduğunu belirtir. Bu ifade dönemin tarihsel ve arkeolojik bağlamında değerlendirilmelidir; günümüzde yaşayan inanç topluluklarıyla basit bir devamlılık kurmak doğru olmaz. Bir tanrı adı veya yazıt okuması aktarılırken uzman kaynağın çevirisini ve yorum sınırlarını kontrol edin. Efsanevi anlatı ile arkeolojik yorum ayrı başlıklarda sunulduğunda hem tarihî hem kültürel bağlam daha anlaşılır olur."],
      ["Ulaşım ve koruma", "Soğmatar, merkezden uzakta kırsal bir alandadır; aynı gün birden fazla uzak noktaya gitmeden önce sürüş ve dönüş süresini teyit edin. Ziyaretçi erişimi veya yol koşulları değişebilir; ilgili resmî kurumdan güncel bilgi alın. İşaretli patikada kalın, taşlara tırmanmayın ve çöplerinizi yanınızda götürün. Bir kaya mezarının açık görünmesi içeri girilebileceği anlamına gelmez; güvenlik ve koruma kurallarına uyun."]
    ],
    source: "https://www.kulturportali.gov.tr/turkiye/sanliurfa/gezilecekyer/sogmatar-antik-kenti",
    sourceLabel: "Kültür Portalı · Soğmatar Antik Kenti"
  },
  {
    id: "suayb",
    title: "Şuayb Antik Kenti",
    district: "Harran ilçesi · kırsal yerleşim",
    type: "history",
    category: "Geç Roma dönemi yerleşimi",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=88",
    imageAlt: "Açık alanda taş temel ve kaya oyma izleri",
    lead: "Şuayb Antik Kenti'nin taş temel izleri ve kaya oyma mekânları, farklı dönemlerde kullanılmış bir yerleşimin bugüne ulaşan parçalarını bir arada gösterir.",
    sections: [
      ["Tarihlendirme ve alan", "Kültür Portalı, Şuayb Antik Kenti'ni Şanlıurfa merkezinin yaklaşık 80 kilometre uzağında, Geç Roma döneminde MS 4–5. yüzyılda kurulmuş olduğu düşünülen bir yerleşim olarak tanıtır. Buradaki “düşünülen” sözü önemlidir: tarih, kesin bir yapım günü değil, araştırma ve mimari yorumla ilişkilendirilen dönem aralığıdır. Alanın genişliği ve parçalı kalıntıları nedeniyle ziyaret öncesinde güncel konum ve ulaşımı kontrol edin."],
      ["Kaya mezarı ve sonraki kullanımlar", "Resmî açıklamada, bazı kayaya oyulmuş mekânların ilk dönemlerinde mezar, daha sonra ibadet yeri veya mesken olarak kullanılmış olabileceği belirtilir. Bu tür işlev değişikliği, bir yapının tek tarihle ve tek amaçla açıklanamayacağını gösterir. Odaların içindeki nişler ve duvar yüzeyindeki çizimler, bağlamından koparılmadan belgelenmelidir. Bilimsel yayın veya alan panosu kesin bir işlev açıklamıyorsa ihtimal bildiren ifadeyi koruyun."],
      ["Mekânı okumak", "Açık alanda yapılar arasındaki mesafeye ve kayaya oyulmuş odaların yerleşime göre konumuna bakın. Günümüz ziyaretçi rotası geçmişteki dolaşım düzeniyle aynı olmayabilir. Taş temel izleri ve mezar çevrelerini korumak için yoldan ayrılmayın, duvarlara basmayın ve izinsiz kazı yapmayın. Fotoğraf çekiminde kaya yüzeylerini ışığa göre incelemek ayrıntıyı gösterir; yüzeye temas ederek veya tebeşirle çizerek görünürlüğü artırmaya çalışmayın."],
      ["Saha hazırlığı", "Merkezden uzaktaki arkeolojik durakları aynı gün birleştirirken sürüş süresini ve yolun son durumunu hesaba katın. Yakıt, su, telefon şarjı ve dönüş planı özellikle kırsal rotalarda önem kazanır. Alan ziyarete kapalı olabilir veya belirli bölümlere erişim kısıtlanabilir; yola çıkmadan ilgili resmî duyuruyu kontrol edin. Bu rehberde sabit saat ya da ücret verilmemesi bu nedenle bilinçli bir tercihtir."]
    ],
    source: "https://www.kulturportali.gov.tr/turkiye/sanliurfa/gezilecekyer/suayb-antik-kenti--suayip-sehri-",
    sourceLabel: "Kültür Portalı · Şuayb Antik Kenti"
  }
];

const foodStories = [
  {
    id: "urfa-kebabi",
    title: "Urfa kebabı",
    kind: "main",
    form: "Izgara · ana yemek",
    lead: "Kuzu eti, ateş ve ustanın el hareketi: sade görünen kebabın karakterini malzeme seçimi ve pişirme dengesi belirler.",
    paragraphs: [
      "Urfa kebabı adı farklı lokanta ve evlerde farklı sunumlarla karşınıza çıkabilir. Kıyma, etin hazırlanışı, kuyruk yağı ve baharat ölçüsü ustadan ustaya değişir. Bu yüzden bir yerde yediğiniz kebabı bütün şehrin tek standardı gibi anlatmak yerine, o ustanın yorumunu keşfetmek daha doğru olur. Menüde kullanılan etin ve eşlikçilerin içeriğini sorun; acı düzeyi ve servis biçimini tercihlerinize göre netleştirin.",
      "Köz ateşinin sıcaklığı, şişin biçimi ve etin ateşle arasındaki mesafe pişme sonucunu etkiler. Usta kebabı çevirirken yüzeyde oluşan renk, yağın akışı ve etin dokusu arasında denge kurar. Bu gözlem mutfak kültürüne saygılı bir merakla bakmayı sağlar; mutfak alanına izinsiz girmeden veya çalışanı işinden alıkoymadan hazırlık sürecini sorun.",
      "Kebabın yanında taze yeşillik, soğan, közlenmiş biber veya ekmek sunulabilir; tabak düzeni mekâna göre değişir. Yemek sıcak servis edildiğinde tadı ve dokusu daha belirgin olur. Ortak bir sofradaysanız porsiyonları paylaşmadan önce gruptaki herkesin tercihine bakın. Çöpe gidecek kadar fazla sipariş vermemek, iyi bir sofra deneyiminin parçasıdır.",
      "Türk Patent ve Marka Kurumu kayıtlarında Urfa Tepsi Kebabı ve Urfa Patlıcanlı Kebabı gibi ayrı coğrafi işaretli ürünler yer alır. Bunlar şişte hazırlanan her Urfa kebabıyla aynı ürün değildir. Tescil belgesinde ürün adı, coğrafi sınır ve yönteme dair şartlar bulunur; etikette kullanılan adın tescil kapsamıyla eşleşip eşleşmediğini kayıttan kontrol edebilirsiniz."
    ],
    source: "https://ci.turkpatent.gov.tr/cografi-isaretler/38096",
    sourceLabel: "Türk Patent · Urfa Patlıcanlı Kebabı"
  },
  {
    id: "cig-kofte",
    title: "Şanlıurfa çiğ köftesi",
    kind: "share",
    form: "Bulgur · yoğurma · paylaşım",
    lead: "Bulgur, isot ve yoğurma tekniğinin buluştuğu çiğ köfte, kent mutfağının hem ev hem de sokak kültüründe görünür bir yer tutar.",
    paragraphs: [
      "Türk Patent ve Marka Kurumu, Şanlıurfa Çiğ Köftesi'ni 2009 yılında mahreç işaretiyle tescilli ürünler arasında listeler. Tescil, belirli bir coğrafyayla ün bağı kurar; her işletmenin veya evin aynı tarifi uyguladığı anlamına gelmez. Ürünün hazırlanışı ve kullanılan malzemeler servis yerine göre değişebilir. Sipariş verirken etli veya etsiz seçeneği, acı miktarını ve alerjenleri açıkça sorun.",
      "Yoğurma süreci bulgurun sıvıyı çekmesi ve malzemelerin birbirine bağlanması için zaman ister. El hareketleri ve kıvam takibi, tarifin yalnızca malzeme listesinden ibaret olmadığını gösterir. Geleneksel hazırlama usulünü izlemek isterseniz, bunu yapan ustadan izin alarak kısa bir gözlem yapın; çalışma alanına yaklaşmadan önce yönlendirmeye uyun.",
      "Porsiyonun marul, limon, yeşillik veya ekmekle sunulması işletmenin alışkanlığına göre değişir. Çiğ ürün içerebilecek tariflerde hijyen, saklama sıcaklığı ve taze hazırlanma koşulları önem taşır. Gıda güvenliği konusunda kuşkunuz varsa tüketmeyin. Vegan veya vejetaryen besleniyorsanız yalnızca “etsiz” etiketine güvenmeyip tüm bileşenleri sorun.",
      "Çiğ köfteyi bir sofrada paylaşırken tabaktan almayı kolaylaştıran servis araçlarını kullanın ve ortak alanı temiz bırakın. Yanında gelen biberin acılığı yemeğin kendisinden farklı olabilir. İlk kez tadıyorsanız küçük bir lokmayla başlayıp acı seviyesini kendinize göre ayarlayın; yöresel deneyim herkesin aynı acı düzeyini sevmesini gerektirmez."
    ],
    source: "https://ci.turkpatent.gov.tr/cografi-isaretler/37973",
    sourceLabel: "Türk Patent · Şanlıurfa Çiğ Köfte"
  },
  {
    id: "urfa-lahmacunu",
    title: "Urfa lahmacunu",
    kind: "main",
    form: "Fırın · ince hamur",
    lead: "İnce hamur, kıymalı harç ve yüksek ısılı fırın; Şanlıurfa'nın tescilli fırıncılık ürünlerinden birini meydana getirir.",
    paragraphs: [
      "Urfa lahmacunu, kıymalı ekmek adıyla da anılır. Türk Patent ve Marka Kurumu kayıtlarında Şanlıurfa Lahmacunu ayrı bir coğrafi işaretli ürün olarak bulunur; tarifin tescil şartları belirli malzeme ve üretim adımlarını tanımlar. Bu yüzden başka yörelerin lahmacunlarıyla aynı kabul edilmemelidir. Fırınlar günlük üretim ve servis biçimlerinde farklılık gösterebilir.",
      "Mayasız veya az mayalı ince hamurun üzerine yayılan iç harç, fırın ısısında kısa sürede pişer. İç malzeme, hamura dengeli biçimde yayıldığında kenar ve orta bölüm birlikte pişebilir. Fırıncının kullandığı teknik, hamurun kalınlığı ve fırın sıcaklığı sonucu değiştirir. Ürünün hazırlandığı fırına izin verildiği ölçüde bakmak, ekmeğin ateşle kurduğu ilişkiyi anlamanın keyifli bir yoludur.",
      "Sıcak lahmacun çoğunlukla yeşillik, limon veya ayran gibi eşlikçilerle sunulabilir. Servis tercihini işletmeye sorun; her masa aynı usulü uygulamayabilir. Fırından yeni çıkan ürünün sıcaklığına dikkat edin ve paylaşacaksanız tabağın üzerine temiz servis ekipmanı kullanın. Glüten veya et tüketmeyenler için ürün uygun olmayabilir; sipariş öncesi içeriği teyit edin.",
      "Bir fırın ziyaretinde sıraya ve çalışanların hareket alanına saygı gösterin. Ürünü fotoğraflamak için çalışanların yüzünü veya diğer müşterilerin masasını izinsiz kadraja almayın. Tescil belgesini okumak, ürün adının ve yöresel ünün nasıl kayıt altına alındığını öğrenmek için iyi bir devam okumasıdır."
    ],
    source: "https://ci.turkpatent.gov.tr/cografi-isaretler/38097",
    sourceLabel: "Türk Patent · Şanlıurfa Lahmacunu"
  },
  {
    id: "bostana",
    title: "Bostana",
    kind: "share",
    form: "Mevsim sebzeleri · salata",
    lead: "Bostana, sofraya serinlik ve ekşilik katan; domates, yeşillik ve yerel ölçülerle yorumlanan taze bir eşlikçidir.",
    paragraphs: [
      "Türk Patent ve Marka Kurumu'nun Şanlıurfa coğrafi işaretleri arasında Bostana da yer alır. Ürünün resmi sicil kaydı, adı ve üretim tanımını incelemek için temel başvuru noktasıdır. Evde hazırlanan bostana tarifleri ise malzeme oranı, doğrama biçimi ve ekşilik düzeyinde farklılaşabilir. Yöresel yemeği tek ve değişmez bir reçeteye indirmek yerine, mevsim ve mutfak sahibinin tercihine yer açın.",
      "Taze domates, salatalık, biber ve otların ince doğranması yemeğin dokusunu belirler. Bazı sunumlarda sulu ve ekşimsi bir kıvam öne çıkar; başka sofralarda sebzeler daha iri kalabilir. Mevsiminde yetişmiş sebzenin aroması, fazla baharat gerektirmeden tabağa canlılık verir. Pazardan malzeme seçerken üreticiye ürünün nerede yetiştiğini ve hangi dönemde olgunlaştığını sormak mutfakla coğrafya arasındaki bağı görünür kılar.",
      "Bostana çoğu kez kebap veya bulgur ağırlıklı tabakların yanında ferahlatıcı bir denge oluşturur. Ortak sofrada servis ediliyorsa temiz bir servis kaşığı kullanın. Üründe kullanılan otlara veya baharatlara hassasiyetiniz varsa sipariş öncesinde içeriği öğrenin. Çiğ sebzelerin yıkanma ve saklama koşulları gıda güvenliği için önemlidir.",
      "Bu salata, mevsimin değişmesini tabakta anlatan bir örnektir. Kışın veya yazın bulunan sebzeler aynı aromayı vermeyebilir; bir lokantanın bostanası da ev tarifinden farklı olabilir. Yemeğin adını, yanında nelerle sunulduğunu ve ustanın hangi malzemeyi özellikle seçtiğini sorarak deneyimi derinleştirin."
    ],
    source: "https://ci.turkpatent.gov.tr/cografi-isaretler?cityId=63",
    sourceLabel: "Türk Patent · Şanlıurfa Bostanası / Bostana"
  },
  {
    id: "isot",
    title: "İsot ve biber geleneği",
    kind: "share",
    form: "Baharat · kurutma ve işleme",
    lead: "İsot, Şanlıurfa mutfağında renk ve aroma kadar üretim emeğiyle de tanınan yöresel biber ürünüdür.",
    paragraphs: [
      "Biberin kurutulması, ayıklanması ve işlenmesi; güneş, zaman ve işçilik gerektiren bir mutfak geleneğidir. Ürün rengini ve aromasını işleme yönteminden alır; her isot aynı acılıkta değildir. Renk üzerinden kalite veya acı yoğunluğu hakkında kesin hüküm vermeyin. Satıcıdan ürünün nasıl işlendiğini, hangi yemeklerde kullanıldığını ve ne kadar acı olduğunu öğrenebilirsiniz.",
      "Bir baharatın mutfaktaki rolü, yalnızca acı eklemek değildir. İsot farklı tariflerde koku, renk ve derinlik verir; çiğ köfteden sıcak yemeklere kadar farklı ölçülerde kullanılabilir. Kendi mutfağınızda deneyecekseniz küçük miktarla başlayın. Acı düzeyi kişiden kişiye farklı algılanır; sofradaki herkes için uygun olması için ayrı servis etmek yararlı olabilir.",
      "Alışverişte paket üzerindeki üretici ve saklama bilgilerini kontrol edin. Gevşek ürün alıyorsanız ürünün saklama koşulunu ve tazeliğini sorun. Ürünün menşei, üreticisi veya coğrafi işaret bilgisi hakkında satıcıdan açık yanıt alın; her kırmızı biber ürününü Urfa isotu olarak varsaymayın.",
      "Kurutma döneminde üretim alanlarını fotoğraflamak istiyorsanız üreticiden izin isteyin. Çalışanların yüzünü, ev içlerini ve özel alanları izinsiz görüntülemeyin. Bir ürünün arkasındaki emeği anlatırken üreticiyi anonim bir fon gibi değil, bilgi ve deneyim sahibi kişi olarak tanıyın."
    ],
    source: "https://ci.turkpatent.gov.tr/cografi-isaretler?cityId=63",
    sourceLabel: "Türk Patent · Şanlıurfa coğrafi işaretleri"
  },
  {
    id: "tepsi-kebabi",
    title: "Urfa tepsi kebabı",
    kind: "main",
    form: "Fırın · ortak tepsi",
    lead: "Tescilli tepsi kebabı, et ve sebzenin aynı tepside piştiği; hazırlama tekniğiyle servis geleneğini birlikte taşıyan bir yemektir.",
    paragraphs: [
      "Türk Patent kaydında Şanlıurfa Tepsi Kebabı / Urfa Tepsi Kebabı 2022 tarihli mahreç işaretli ürün olarak listelenir. Sicil belgesi erkek kuzu eti, kuyruk yağı ve Birecik patlıcanı gibi malzemeleri; hazırlama ve servis koşullarıyla birlikte tarif eder. Bu tanım tescilli ürünün niteliğini gösterir, lokantalardaki tüm tepsi yemeklerinin otomatik olarak aynı tescil standardında olduğu anlamına gelmez.",
      "Tepside et ve sebzenin bir arada pişmesi, malzemelerin birbirine bıraktığı su ve yağı yemeğin dokusuna taşır. Birecik patlıcanı dilimleriyle ilişkilendirilen tescil usulü, ürünün coğrafi bağını görünür kılar. Fırın ısısı, malzeme hazırlığı ve tepsinin büyüklüğü gibi pratik ayrıntıları ustadan öğrenebilirsiniz; her fırın tekniğini aynı kabul etmeyin.",
      "Sicil belgesinde közlenmiş biber, soğan, Urfa açık ekmeği ve ayranla servis bilgisi yer alır. Eşlikçiler işletmeye göre değişebilir; ürün tescilli adla sunuluyorsa tescil belgesini incelemek farkları anlamaya yardımcı olur. Ortak tepside servis varsa grubun porsiyon ve paylaşım tercihlerini önceden konuşun.",
      "Bu yemek, fırın ve ev mutfağı arasında kurulan ilişkiyi gösterir. Büyük tepsiler aile veya grup sofrasına uygun olabilir; tek kişiyseniz porsiyon büyüklüğünü ve artan yemeğin paketlenip paketlenemeyeceğini sorun. Sipariş vermeden önce alerjenleri ve kullanılan yağ türünü öğrenin."
    ],
    source: "https://ci.turkpatent.gov.tr/Files/GeographicalSigns/24ac059d-50f8-445f-99ae-5c06e789e216.pdf",
    sourceLabel: "Türk Patent · Şanlıurfa Tepsi Kebabı sicil belgesi"
  },
  {
    id: "sillik",
    title: "Şıllık tatlısı",
    kind: "sweet",
    form: "Tatlı · ince hamur ve şerbet",
    lead: "Şıllık, ince katmanlı hamurunun üzerine dökülen şerbet ve yöresel sunumuyla Urfa sofrasının tatlı bölümünde anılır.",
    paragraphs: [
      "Şıllık tatlısı adını duyduğunuzda, farklı işletmelerin farklı porsiyon ve sunumlar yapabileceğini akılda tutun. Krep benzeri ince hamurun katlanması veya sarılması, iç harç kullanımı ve şerbet yoğunluğu tariften tarife değişebilir. Yerel mutfağın sözlü aktarımı nedeniyle tek bir ev reçetesini bütün şehir için geçerli saymak doğru olmaz.",
      "Şerbetin sıcaklığı, hamurun inceliği ve bekletilme süresi tatlının dokusunu etkiler. Bazı servislerde ceviz veya kaymak gibi eşlikçiler görülebilir; bunlar alerjen içerir. Sipariş öncesi kuruyemiş, süt ve glüten bilgilerini sorun. Tatlıyı ilk kez tadıyorsanız porsiyon büyüklüğünü paylaşım için uygun olup olmadığıyla birlikte öğrenin.",
      "Tatlı adları ve tarifleri yerel söyleyişlerde farklı biçimlerde kaydedilebilir. Menülerdeki yazımı, işletmenin kullandığı malzemeleri ve servis biçimini doğrudan sorabilirsiniz. Bir yemeğin hikâyesini anlatırken kesin köken iddiaları yerine, doğrulanmış kaynak ve yerel anlatı arasındaki farkı belirtmek önemlidir.",
      "Şıllık, Urfa sofrasının yalnızca acı ve kebaptan ibaret olmadığını hatırlatır. Tatlıyı yemek sonunda ağır bir zorunluluk gibi değil, sofra deneyiminin tercihe bağlı bir parçası olarak görün. Bir grup içinde beslenme kısıtı olan varsa ortak sipariş vermeden önce ona danışın."
    ],
    source: "https://ci.turkpatent.gov.tr/cografi-isaretler?cityId=63",
    sourceLabel: "Türk Patent · Şanlıurfa coğrafi işaretleri"
  },
  {
    id: "acik-ekmek",
    title: "Urfa açık ekmeği",
    kind: "share",
    form: "Fırın · eşlikçi",
    lead: "İnce açılan ekmek, kebap ve ortak sofra kültürünü taşıyan fırın geleneğinin gündelik ve tanıdık parçalarından biridir.",
    paragraphs: [
      "Şanlıurfa Açık Ekmeği Türk Patent sicilinde coğrafi işaretli ürünler arasındadır ve bazı tescilli yemeklerin servis tariflerinde de anılır. Tescil, yalnızca ürün adını değil, belirli bir yöre ve üretim yöntemiyle kurulan bağı anlatır. Evde yapılan ekmek ile tescil şartlarını karşılayan ticari ürün arasındaki ayrım, üretim yöntemi ve uygunlukla ilgilidir.",
      "Hamurun açılması, fırın yüzeyinin sıcaklığı ve pişme süresi ekmeğin inceliğini ve esnekliğini etkiler. Yerel fırınlarda üretim ritmi gün içindeki talebe göre değişebilir. Fırın çalışanlarının iş akışına müdahale etmeden, uygun olduğunda hamur ve pişirme yöntemi hakkında soru sorun.",
      "Açık ekmek sofrada kebabı veya tepsi yemeğini sarmak, tabaktaki suyu almak ya da eşlikçileri paylaşmak için kullanılabilir. Servis geleneği evden eve değişir; herkesin aynı şekilde yemesini beklemeyin. Glüten hassasiyeti olanlar için uygun olmayabileceğinden içerik ve çapraz bulaşma bilgisini işletmeden öğrenin.",
      "Fırından sıcak çıkan ekmekle paketli ürünün saklama koşulu farklıdır. Alışveriş sonrası uzun süre bekletecekseniz üreticinin önerisini sorun. Gereğinden fazla alıp çöpe atmak yerine, grup ihtiyacına uygun miktar istemek hem ekonomik hem de sürdürülebilir bir tercihtir."
    ],
    source: "https://ci.turkpatent.gov.tr/cografi-isaretler?cityId=63",
    sourceLabel: "Türk Patent · Şanlıurfa coğrafi işaretleri"
  },
  {
    id: "yumurtali-kofte",
    title: "Urfa yumurtalı köfte",
    kind: "share",
    form: "Bulgur · isot · sadeyağ",
    lead: "Bulgur köftesinin yoğurma emeği, sıcak sadeyağda pişirilen yumurtayla buluşur; tescil belgesi bu yemeğin malzeme ve mevsim bağını kaydeder.",
    paragraphs: [
      "Türk Patent'in sicil belgesine göre Urfa Yumurtalı Köfte, köftelik bulgur ve Şanlıurfa Biberi (isot) ile yoğrulan karışıma sadeyağda kızartılmış yumurtanın eklenmesiyle hazırlanır. Belge, yemeğin bölgedeki diğer köfte çeşitleriyle ilişkisini ve yılın farklı dönemlerinde tercih edilme biçimlerini de anlatır. Coğrafi işaretli ad, yalnızca bulgur ve yumurta içeren her tabağı aynı tescilli ürün yapmaz; sicildeki bütün üretim şartları önemlidir.",
      "Sicilde tarif edilen hazırlamada soğan, salça, isot ve baharat önce yoğrulup macun kıvamına getirilir; bulgur aşamalı biçimde eklenir. Yoğurma sürerken yumurta sadeyağda pişirilir. Köfte yumuşatılıp yeşillikle buluşturulduktan sonra sıcak yumurta ve yağı eklenir. Bu tarif özeti belgedeki yöntemin tanıtımıdır; evlerde veya lokantalarda daha farklı uygulamalar bulunabilir.",
      "Tescil belgesi mevsime göre yeşillik ve sebze eşlikçilerinin değişebileceğini belirtir. Yemeğin yanında marul, nane, tere veya farklı yerel otların bulunması sofrayı mevsimle ilişkilendirir. Yumurta, gluten ve süt yağı gibi içerikler bulunduğundan alerji veya beslenme tercihi olanların sipariş öncesinde içeriği ve kullanılan yağı sorması gerekir.",
      "Bu yemek, yoğurma tekniğinin yalnızca kol gücü olmadığını; kıvamı, suyu ve malzeme sırasını hissetmeyi gerektirdiğini gösterir. Ustadan tarifi öğrenirken onun izni ve rahatlığına dikkat edin, gizli tarif veya işletme bilgisini yayımlamadan önce onay alın. Kaynak olarak tescil belgesine bağlantı vererek resmî yöntemle kişisel deneyimi birbirinden ayırın."
    ],
    source: "https://ci.turkpatent.gov.tr/Files/GeographicalSigns/318.pdf",
    sourceLabel: "Türk Patent · Urfa Yumurtalı Köfte sicil belgesi"
  },
  {
    id: "hashas-kebabi",
    title: "Urfa haşhaş kebabı",
    kind: "main",
    form: "Kebap · mahreç işaretli ürün",
    lead: "Urfa Haşhaş Kebabı, coğrafi işaret sicilinde kendi adı ve üretim koşullarıyla yer alan kebaplardan biridir.",
    paragraphs: [
      "Türk Patent ve Marka Kurumu, Urfa Haşhaş Kebabı / Şanlıurfa Haşhaş Kebabı'nı 2017 yılında mahreç işaretiyle tescilli yemekler arasında listeler. Bu kayıt, yemeğin Şanlıurfa'yla kurduğu ün ve üretim bağını belgeler. Kebabın adındaki “haşhaş” sözcüğünü okuyup malzeme oranı veya tadı hakkında tahminde bulunmak yerine sicil belgesindeki içerik ve yöntemi inceleyin.",
      "Kebaplarda etin hazırlanması, şişe yerleştirilmesi ve ateşle temas süresi ustalık gerektirir. Sicil belgesindeki yöntem, tescilli ürünün tanımı için başvuru kaynağıdır; her lokantanın menüsündeki benzer adın aynı üretim şartlarını karşıladığını otomatik olarak kanıtlamaz. Menüde tescil logosu varsa, işletmenin uygun kullanım koşullarına dair bilgi edinmek mümkündür.",
      "Bir porsiyon sipariş ederken etin hangi bölümünden hazırlandığını, acı düzeyini ve eşlikçileri sorun. Farklı işletmelerin sunumlarını karşılaştırırken birini tek doğru kabul etmeyin. Taze hazırlanma ve pişme koşulları gibi gıda güvenliği konularında emin değilseniz işletmeye danışın; çiğ veya az pişmiş ürün tüketiminde kişisel sağlık risklerini göz önünde bulundurun.",
      "Yemeği tanıtan kısa bir notta tescil yılı ve ürünün tam adını kaynaktan doğrulamak, diğer Urfa kebaplarından ayrımını kolaylaştırır. Fotoğrafını paylaşırken lokantanın iznini ve yemeği hazırlayan kişilerin mahremiyetini gözetin. Yemek hikâyesi, yalnızca tabaktan değil, ustalık ve üretim bağlamından da oluşur."
    ],
    source: "https://ci.turkpatent.gov.tr/cografi-isaretler/38071",
    sourceLabel: "Türk Patent · Urfa Haşhaş Kebabı"
  },
  {
    id: "icli-kofte",
    title: "Urfa içli köftesi",
    kind: "share",
    form: "Bulgur · iç harç · kızartma",
    lead: "Dış katmanı ince tutup iç harcı güvenle kapatmak, içli köftede malzeme kadar el becerisi ve ölçü de gerektirir.",
    paragraphs: [
      "Türk Patent sicil belgesinde Urfa İçli Köftesi, bulgurlu dış harcın önceden hazırlanan kıymalı iç harçla doldurulup kapatılması ve kızartılmasıyla tanımlanır. Belge, malzeme türleri ve üretim aşamalarını ayrıntılı biçimde kaydeder. Tescilli tarifteki kuzu eti, isot ve bulgur bileşenleri yemeğin yöreyle bağının bir parçasıdır. Etsiz veya farklı dolgulu ev tarifleri bulunabilir; bunlar tescilli ürünün birebir aynısı olduğu iddiasında değildir.",
      "İç harcın hazırlanıp soğutulması, dış katmanın yoğrulması ve her köftenin düzgün kapatılması ayrı becerilerdir. Harç dışarı sızarsa kızartma sırasında biçim bozulabilir; bu nedenle ustalık, hamurun nemini ve kalınlığını hissetmeyi içerir. Belgedeki tarif tanıtım içindir; gıda güvenliği için çiğ etle çalışma, saklama ve pişirme koşulları konusunda güvenilir resmî önerilere uyun.",
      "Porsiyonun büyüklüğü ve sunum biçimi işletmeye göre değişebilir. İçli köftede et, ceviz, bulgur ve kızartma yağı bulunabileceğinden alerjen veya diyet tercihi olanlar içeriği önceden sormalıdır. Ortak tabakta servis edilen ürünü temiz servis ekipmanıyla alın. Sıcak iç harcın ağza zarar vermemesi için ilk lokmada dikkatli olun.",
      "Bir köftenin biçimini fotoğraflamak, iç yapıyı ve hazırlama emeğini göstermeye yetmez. Tarifi anlatırken tescil belgesini kaynak verin; kendi ev denemenizi de kişisel yorum olarak açıkça belirtin. Geleneksel yemeklerin çoğu kuşaktan kuşağa aktarılan bilgi taşır ve her usta kendi el alışkanlığını koruyabilir."
    ],
    source: "https://ci.turkpatent.gov.tr/Files/GeographicalSigns/383.pdf",
    sourceLabel: "Türk Patent · Urfa İçli Köftesi sicil belgesi"
  },
  {
    id: "ciger-kebabi",
    title: "Urfa ciğer kebabı",
    kind: "main",
    form: "Şiş · odun kömürü",
    lead: "Küçük parçalara ayrılan ciğer ve kuyruk yağı, Şanlıurfa Biberi ile odun kömüründe pişirilerek servis edilir.",
    paragraphs: [
      "Türk Patent'in Urfa Ciğer Kebabı sicil belgesi ürünü; kuzu karaciğeri ve kuyruk yağının şişe dizilip odun kömüründe pişirilmesiyle hazırlanan bir kebap olarak tanımlar. Belgede Şanlıurfa Biberi ve tuzun kullanıldığı, közlenmiş biber, soğan, yeşillik ve ekmek gibi eşlikçilerle sunulabildiği aktarılır. Bu bilgi tescilli ürün şartlarını özetler; farklı işletmelerin sunumu değişebilir.",
      "Ciğerin küçük ve benzer büyüklükte kesilmesi, şişte dengeli pişmesine yardımcı olur. Kuyruk yağıyla birlikte ateş üzerinde pişerken ustanın şişi döndürme zamanı ve kömürün ısısı sonuca etki eder. Bu yüzden tescil belgesinin yanında mutfak emeğini de görmek önemlidir. Ateş başına izinsiz yaklaşmayın; sıcak yüzeyler ve şişler ciddi yanık riski taşır.",
      "Sıcak servis geleneksel sunumun bir parçasıdır. İçerik ve pişme derecesi konusunda işletmeye danışın; saklama veya hijyen koşullarıyla ilgili endişeniz varsa tüketmeyin. Ciğer ürünü, hayvansal gıda tüketmeyenler ve bazı sağlık koşulları olanlar için uygun olmayabilir. Grup siparişinde herkesin tercihini ve porsiyon miktarını önceden belirlemek, israfı önler.",
      "Yemeği anlatırken ciğer kebabını kuzu etinden yapılan diğer kebaplarla karıştırmayın. Kaynak bağlantısı ve ürünün tam adı, coğrafi işaret bilgisine ulaşmayı kolaylaştırır. Menüde tescil ibaresi bulunduğunda belge şartlarını kontrol edin; yalnızca benzer isim kullanımı tescil uygunluğunu göstermez."
    ],
    source: "https://ci.turkpatent.gov.tr/Files/GeographicalSigns/323.pdf",
    sourceLabel: "Türk Patent · Urfa Ciğer Kebabı sicil belgesi"
  },
  {
    id: "kazan-kebabi",
    title: "Urfa kazan kebabı",
    kind: "main",
    form: "Tencere · sebze ve et",
    lead: "Kazan kebabında patlıcan ve domates bütünlüğü korunarak kesilir, harç aralara yerleştirilir ve yemek kısık ateşte pişer.",
    paragraphs: [
      "Türk Patent sicilinde Urfa Kazan Kebabı / Şanlıurfa Kazan Kebabı, 2018 tarihli mahreç işaretli yemek olarak yer alır. Sicil belgesi ürünü, patlıcan ve domatesin birbirinden ayrılmadan kesilmesi, aralara harç konması ve aynı pişirme kabında hazırlanması üzerinden tanımlar. Yörede üretilen sadeyağ da tescil tarifindeki malzemeler arasındadır.",
      "Bu yemeğin görünür yapım tekniği, sebzenin dilimlerini tamamen koparmadan açmak ve iç harcı kesiklerin arasına dağıtmaktır. Pişirme kabına dik veya yan yerleştirilen malzeme, sos ve ısıyla yumuşar. Sicil belgesinde verilen yöntemi evde deneyecekseniz gıda güvenliği ve doğru pişirme için güncel resmi önerilere bakın. Bu metin profesyonel yemek tarifi veya güvenlik talimatı değildir.",
      "Kazan kebabı, şişte pişen kebaplardan farklı biçimde kapalı kapta yavaşça hazırlanır. Yemeğin kıvamı ve kullanılan sebzenin mevsimi sonucu değiştirir. Servis ve porsiyon biçimi restoranlara göre farklı olabilir; menüde tescilli ad varsa üreticinin hangi sicil şartını izlediğini öğrenebilirsiniz.",
      "Yemek adıyla birlikte kullanılan malzemeleri doğru yazmak, başka tariflerle karışıklığı azaltır. Bir aile tarifi veya işletme yorumunu kaydederken izin isteyin; tarifin ticari veya özel bilgi olup olmadığını sorun. Coğrafi işaret belgesi, bir adın hangi koşullarda kullanılabileceğini anlamak için doğrudan kaynak sağlar."
    ],
    source: "https://ci.turkpatent.gov.tr/cografi-isaretler/38099",
    sourceLabel: "Türk Patent · Urfa Kazan Kebabı"
  },
  {
    id: "uzlemeli-pilav",
    title: "Urfa üzlemeli pilavı",
    kind: "share",
    form: "Pilav · tescilli yöresel yemek",
    lead: "Üzlemeli pilav, Türk Patent sicilinde Şanlıurfa'yla ilişkilendirilmiş ve ayrı ürün adıyla tescil edilmiş yemeklerden biridir.",
    paragraphs: [
      "Urfa (Şanlıurfa) Üzlemeli Pilavı, Türk Patent ve Marka Kurumu sicilinde mahreç işaretli bir yemek olarak kayıtlıdır. Sicil, başvuru ve tescil tarihini, coğrafi sınırı ve ürün grubunu belirtir. Bir yemeğin tescilli olması, adının ve üretim şartlarının belgede tanımlandığı anlamına gelir; çevrimiçi menüde benzer adla sunulan her pilavın aynı koşullara uyduğu garanti edilmez.",
      "Bir pilavı tanırken pirinç veya bulgurun yanında eşlikçi malzemelerin, yağın ve pişirme sırasının rolünü sorun. Tescil belgesindeki tarif ayrıntısını doğrudan açıp ürünün resmi tanımını incelemek, farklı yorumları karşılaştırmayı kolaylaştırır. Sicil içeriği değişebilir; tarif hakkında kesin gramaj veya yöntem paylaşmadan önce en güncel belgeyi okuyun.",
      "Pilav ortak sofrada ana yemeğin yanında veya tek başına servis edilebilir; porsiyon ve eşlikçiler işletmeye göre değişir. Glüten, kuruyemiş, süt ürünü veya hayvansal yağ gibi içerikler varsa sipariş öncesi teyit alın. Kendi tarif denemeniz ile coğrafi işaretli ürün arasındaki farkı belirtmek, hem mutfak geleneğine hem üreticinin emeğine saygıdır.",
      "Bir ürünü tatmak, onu bütünüyle tanımak demek değildir. Tescil belgesini okuduktan sonra yemeği hazırlayan kişiye hangi aşamada ustalık gerektiğini sorun; kişi paylaşmak istemezse bunu kabul edin. Lezzet notlarınızda kendi izleniminizi (“bana göre”, “bu işletmede”) resmî kayıt bilgisinden ayrı tutun."
    ],
    source: "https://ci.turkpatent.gov.tr/cografi-isaretler/38335",
    sourceLabel: "Türk Patent · Urfa Üzlemeli Pilavı"
  }
];

const timelineEntries = [
  {
    date: "MÖ 10. ve 9. binyıllar",
    title: "Göbeklitepe'nin anıtsal yapıları",
    text: "UNESCO Dünya Mirası kaydı, Göbeklitepe'deki yuvarlak-oval ve dikdörtgen anıtsal yapıların avcı-toplayıcı gruplar tarafından Seramik Öncesi Neolitik dönemde MÖ 9600–8200 arasında kurulduğunu bildirir. T biçimli dikilitaşların bir kısmındaki yabani hayvan kabartmaları, dönemin insan-toplum-doğa ilişkisine dair ipuçları sunar. “Tapınak” sözü popüler anlatıda sık geçse de UNESCO yapıları ritüellerle veya ortak etkinliklerle ilişkili olabilecek anıtsal yapılar olarak dikkatli biçimde tanımlar.",
    source: "https://whc.unesco.org/en/list/1572/"
  },
  {
    date: "MÖ 10. binyıl ve sonrası",
    title: "Yukarı Mezopotamya'da değişen yaşam",
    text: "Şanlıurfa çevresindeki arkeolojik alanlar, yerleşik yaşamın, yapı üretiminin ve toplulukların ortak buluşmalarının tek bir çizgide ve tek bir hızda gelişmediğini düşündürür. Taş yapıların varlığı, insanların çevre kaynaklarını örgütleyebildiğini ve birlikte emek verdiğini gösterir. Geçmişin toplumsal düzeni hakkında kesin çıkarım yapmadan önce buluntu bağlamına, tarihlendirme yöntemine ve araştırmacıların yorumuna bakmak gerekir.",
    source: "https://whc.unesco.org/en/list/1572/"
  },
  {
    date: "Tunç Çağı ve antik dönemler",
    title: "Ticaret yolları ve Harran",
    text: "UNESCO'nun Harran ve Şanlıurfa Geçici Liste kaydı, eski Harran'ın tarihî ticaret güzergâhlarıyla ilişkisini ve eski metinlerde yer almasını vurgular. Bu geniş dönemi tek bir devlet veya tek bir halkın kesintisiz egemenliği gibi okumak yerine, ticaret yollarının, siyasi sınırların ve yerleşimlerin zaman içinde değiştiğini hatırlayın. Harran'ın bugünkü görünümü, bu uzun geçmişin yalnızca bazı katmanlarını günümüze taşır.",
    source: "https://whc.unesco.org/en/tentativelists/1400/"
  },
  {
    date: "Orta Çağ",
    title: "Bilgi merkezleri ve bölgesel ağlar",
    text: "Harran ve Şanlıurfa'nın tarihî konumu, farklı inançların, dillerin ve üretim ağlarının kesiştiği bir coğrafyada yer alır. UNESCO geçici adaylık metni Harran'ı erken dönem bilim ve eğitim tarihiyle ilişkilendirir. Bu tarihî önem, bugün ziyaret edilen her kalıntının aynı döneme ait olduğu anlamına gelmez. Yapılar arasındaki dönem farklarını anlamak için müze açıklamalarına ve uzman çalışmalarına başvurun.",
    source: "https://whc.unesco.org/en/tentativelists/1400/"
  },
  {
    date: "1563",
    title: "Gümrük Hanı'nın inşa dönemi",
    text: "Yerel tarih kaynakları Gümrük Hanı'nı Osmanlı dönemindeki ticaret yapıları arasında tanıtır ve yapım tarihini 1563 olarak verir. Hanın avlulu planı, farklı şehirlerden gelen yolcu ve malların kentte karşılaşmasını sağlayan mimari geleneğin izlerini taşır. Tarihlendirme ve banilik gibi ayrıntıları okurken yerel tarih yazımı ile birincil arşiv belgesini ayırt edin; bu dergi hanı ticaret hayatının simge yapılarından biri olarak sunar.",
    source: "https://sanliurfa.com/tarihi-yerler/gumruk-hani"
  },
  {
    date: "1736",
    title: "Rızvaniye Camii",
    text: "Kültür Portalı, Rızvaniye Camii'nin Rakka Valisi Rıdvan Ahmet Paşa tarafından 1736 yılında yaptırıldığını kaydeder. Yapı, Halilürrahman Gölü kıyısındaki tarihî çevreyle birlikte değerlendirilir. Tarihî ibadethaneler hem mimari miras hem de günümüzde yaşayan kullanım alanlarıdır; ziyaret sırasında ibadet düzenini ve mekânın kurallarını öncelemek gerekir.",
    source: "https://www.kulturportali.gov.tr/turkiye/sanliurfa/gezilecekyer/rizvaniye-camii"
  },
  {
    date: "Yaklaşık son iki yüzyıl",
    title: "Harran'ın konik kubbeli evleri",
    text: "Kültür Portalı, günümüze ulaşan Harran kümbet evlerinin yaklaşık 250 yıl önce Harran Ören Yeri'nden toplanan tuğlalarla yapıldığını belirtir. Kareye yakın taban üzerinde yükselen, tuğlaları içeri doğru bindirerek kurulan kubbeler yerel yapı bilgisinin örneğidir. Bu tarih, antik Harran'ın bütün kalıntılarının aynı döneme ait olduğu anlamına gelmez; antik alan ile daha geç dönem konut örneklerini ayırın.",
    source: "https://www.kulturportali.gov.tr/turkiye/sanliurfa/gezilecekyer/harran-kumbet-evleri"
  },
  {
    date: "2000",
    title: "Harran Geçici Liste'de; Halfeti'de yeni bir kıyı çizgisi",
    text: "Harran ve Şanlıurfa, UNESCO Dünya Mirası Geçici Listesi'ne 2000 yılında alınmıştır. Aynı yıl Birecik Barajı'nın devreye girmesi Halfeti çevresindeki yerleşimleri ve kıyı yaşamını dönüştürmüştür. Bu iki gelişme birbirinden farklı tarihî süreçlerdir; zaman çizgisinde yan yana durmaları, bölgede mirasın korunması kadar yerleşim ve çevre değişiminin de önemini hatırlatır.",
    source: "https://whc.unesco.org/en/tentativelists/1400/"
  },
  {
    date: "2009",
    title: "Şanlıurfa Çiğ Köftesi'nin tescili",
    text: "Türk Patent ve Marka Kurumu kaydına göre Şanlıurfa Çiğ Köftesi, 2006 yılında yapılan başvurunun ardından 18 Mart 2009 tarihinde mahreç işaretiyle tescil edilmiştir. Coğrafi işaret tescili, ürün adıyla yer arasındaki ün ve üretim bağına dair koruma çerçevesi sunar. Bu kayıt ev tariflerini tek biçime sokmaz; farklı ustaların uygulamalarını karşılaştırırken tescil belgesini kaynak olarak kullanın.",
    source: "https://ci.turkpatent.gov.tr/cografi-isaretler/37973"
  },
  {
    date: "2018",
    title: "Göbeklitepe Dünya Mirası Listesi'nde",
    text: "UNESCO Dünya Mirası Komitesi Göbeklitepe'yi 2018 yılında Dünya Mirası Listesi'ne kaydetti. Bu statü, alanın evrensel miras değerinin tanındığını ve koruma gerekliliğini vurgular. Dünya Mirası statüsü alanı dilediğiniz gibi kullanabileceğiniz bir açık alan hâline getirmez; ziyaretçiler işaretli güzergâhları izlemeli, kalıntılara dokunmamalı ve koruma ekiplerinin duyurularına uymalıdır.",
    source: "https://whc.unesco.org/en/list/1572/"
  },
  {
    date: "2022",
    title: "Tepsi kebabının coğrafi işaret kaydı",
    text: "Şanlıurfa Tepsi Kebabı / Urfa Tepsi Kebabı 2022 yılında mahreç işaretiyle tescil edildi. Sicil belgesi malzemeleri, üretim yöntemini ve servis biçimini tarif eder. Böylece coğrafi işaret yalnızca bir yemeğin adını değil, üretim aşamalarının yöreyle kurduğu bağı da kayıt altına alır. Yemekleri anlatırken şiş kebabı, patlıcanlı kebap ve tepsi kebabı gibi farklı ürünleri birbirine karıştırmayın.",
    source: "https://ci.turkpatent.gov.tr/Files/GeographicalSigns/24ac059d-50f8-445f-99ae-5c06e789e216.pdf"
  }
];

const routePlans = {
  "one-day": {
    label: "Merkezde bir gün",
    intro: "Tek günde çok durak işaretlemek yerine, yakın çevredeki üç odak arasında sakin bir yürüyüş ve mola planlayın. Bu bir taslaktır; ziyaret süreleri kişiye, kalabalığa ve kurum saatlerine göre değişir.",
    blocks: [
      { time: "SABAH", title: "Arkeoloji müzesinde dönemlere bakış", text: "Müzenin resmî açılış ve bilet bilgilerini önceden kontrol edin. Kronolojik salonları dolaşın; Neolitik dönem, Göbeklitepe ve bölgesel buluntularla ilgili etiketleri okuyup ilginizi çeken eserleri not edin." },
      { time: "ÖĞLEYE DOĞRU", title: "Balıklıgöl platosunda yavaş bir tur", text: "Göl kıyısı, avlular ve Rızvaniye Camii çevresini ziyaret edin. Burasının yaşayan bir ibadet ve ziyaret alanı olduğunu gözetin; fotoğraf için insanlardan izin alın ve sessiz bölümlerde sakin olun." },
      { time: "ÖĞLEDEN SONRA", title: "Han ve çarşı dokusunu keşfet", text: "Gümrük Hanı ve yakın çarşı sokaklarında zanaatları gözlemleyin. Bir dükkânda ürünün yapımını sorun, mola verin ve dönüşten önce günün ulaşım/kapalı saatlerini tekrar kontrol edin." }
    ]
  },
  "two-days": {
    label: "İki günde merkez ve arkeoloji",
    intro: "İki güne ayırmak, şehir merkezini ve kent dışındaki arkeolojik alanları birbirine karıştırmadan gezmeye yardımcı olur. Ulaşım aracı ve güncel ziyaret saatlerini önceden doğrulayın.",
    blocks: [
      { time: "1. GÜN · SABAH", title: "Müzede bölgenin büyük resmini gör", text: "Şanlıurfa Arkeoloji Müzesi'nin resmî sayfasından güncel saatleri teyit edin. Buluntulara kronolojik bakın ve ziyaretinizi birkaç ilgi başlığıyla sınırlayarak eserleri acele etmeden inceleyin." },
      { time: "1. GÜN · ÖĞLEDEN SONRA", title: "Göl kıyısı ve tarihî çarşı", text: "Balıklıgöl ve çevresindeki tarihî yapıları ibadet düzenine saygılı biçimde görün. Ardından Gümrük Hanı ve çarşıları yürüyerek keşfedin; alışveriş ve mola için esnek zaman bırakın." },
      { time: "2. GÜN · GÜN BOYU", title: "Göbeklitepe'yi kendi bağlamında gez", text: "Yola çıkmadan resmi alan duyurularını, erişim koşullarını ve gidiş-dönüş ulaşımını doğrulayın. Güneş ve arazi şartlarına göre hazırlanın. Mümkünse müzedeki notlarınıza dönerek T biçimli taşlar ve kabartmaları buluntu bağlamıyla ilişkilendirin." }
    ]
  },
  "slow": {
    label: "Yavaş keşif · üç gün veya daha fazla",
    intro: "Çevre ilçeleri tek güne sıkıştırmadan, ziyaret alanlarına ve yerel yaşama zaman ayıran esnek bir yol. Her günün yerini; sezon, yol ve alan erişimine göre değiştirin.",
    blocks: [
      { time: "1. GÜN", title: "Merkezde yürüyüş ve dinlenme", text: "Müze, Balıklıgöl, Rızvaniye çevresi ve tarihî çarşılar için ayrı molalar bırakın. Yürüme mesafelerini haritadan kontrol edin ve grup hızına göre durak sayısını azaltın." },
      { time: "2. GÜN", title: "Göbeklitepe ve arkeoloji çevresi", text: "Alan ve müze duyurularını doğrulayıp gidiş-dönüşü birlikte planlayın. Koruma şeritlerinin dışına çıkmayın. Günü başka bir uzak ilçeyle birleştirmek yerine gözlem ve dinlenmeye zaman ayırın." },
      { time: "3. GÜN", title: "Harran ya da Halfeti için ayrı bir gün", text: "Harran'ın mimari ve yerleşim geçmişini görmek veya Halfeti'de kıyı/tekne rotası planlamak için ulaşım ve işletme bilgilerini ayrı ayrı teyit edin. İki ilçeyi aynı güne sığdırmak zorunda değilsiniz." }
    ]
  }
};

const factNotes = [
  {
    title: "MÖ, BCE ve yaklaşık tarihler",
    text: "Tarihî tarihlendirmeler, arkeolojik tabakaya ve kullanılan yönteme göre aralık biçiminde verilir. MÖ 9600–8200 gibi ifadeler tek bir olay gününü değil, araştırmaların belirlediği geniş bir dönemi anlatır. İnternet üzerindeki kısa özetler bazen bu aralığı tek bir tarihe indirger; kaynak metni kontrol ederek bu basitleştirmeden kaçının."
  },
  {
    title: "Dünya Mirası ve Geçici Liste ayrımı",
    text: "UNESCO Dünya Mirası Listesi'ne kaydedilmiş yerlerle Geçici Liste'de bulunan yerler aynı statüde değildir. Göbeklitepe 2018'de Dünya Mirası Listesi'ne kaydedilmiştir; Harran ve Şanlıurfa ise 2000 tarihli Geçici Liste kaydında yer alır. Geçici liste adaylık sürecinin parçasıdır ve Dünya Mirası olarak tescil edildiği anlamına gelmez."
  },
  {
    title: "Rivayet, ibadet ve arkeoloji",
    text: "Balıklıgöl çevresindeki anlatılar yerel ve dinî hafızanın önemli parçalarıdır. Bu rivayetler, arkeolojik buluntuların tarihlendirilmesi veya bilimsel araştırmanın sonucu olarak sunulmamalıdır. Bir ziyaret anlatısını aktarırken “rivayet edilir” ifadesini kullanmak, kültürel değeri korurken farklı bilgi türlerini karıştırmayı önler."
  },
  {
    title: "Coğrafi işaret neyi korur?",
    text: "Coğrafi işaret, bir ürünün belirli bir yerle kurduğu ün, kalite veya üretim bağına dair hukuki kayıt sağlar. Tescilli ürünün şartları sicil belgesinde tanımlanır. Bu kayıt, aynı ada benzeyen her tabak için otomatik uygunluk garantisi değildir; üretim yöntemi ve coğrafi sınır gibi şartlara bakmak gerekir."
  }
];

const fieldStories = [
  ...factNotes.map((note, index) => ({
    id: `fact-${index + 1}`,
    category: "heritage",
    categoryLabel: "KAYNAK OKURYAZARLIĞI",
    title: note.title,
    lead: note.text,
    paragraphs: [
      note.text,
      "Gezi sırasında bir bilgiyi duyduğunuzda kaynağını sorun: müze etiketi mi, belediye/kurum kaydı mı, akademik yayın mı, yoksa bir kişinin aileden aktardığı yerel hafıza mı? Bunların hepsi değerlidir, ancak aynı türde kanıt sunmaz. Dergi notlarımızda resmî kayıt ve yerel anlatıyı ayırarak aktarmaya çalışıyoruz."
    ]
  })),
  {
    id: "tas-yapilari-okumak", category: "heritage", categoryLabel: "MİRASI OKUMAK",
    title: "Taş yapıya bakarken neleri fark edebilirsin?",
    lead: "Bir yapıyı anlamak için yalnızca cephesini değil; zemine oturuşunu, girişini, gölgeyi ve bugün nasıl kullanıldığını da gözlemle.",
    paragraphs: [
      "Önce yapıya biraz uzaktan bakın. Kütle topografyayla nasıl ilişki kuruyor, giriş hangi yöne açılıyor, duvar çizgisi bir avluya ya da sokağa bağlanıyor mu? Ardından yaklaşıp taşların boyutu, derzlerin genişliği ve yüzeydeki aşınma gibi ayrıntıları görün. Bu gözlem bir binayı tarihlendirmez; ancak hangi soruları sormanız gerektiğini belirlemenize yardımcı olur. Tarih, mimari stil ve onarım bilgisi için bir uzman kaynağa ve resmî kayda ihtiyaç vardır.",
      "Taşın rengi, fotoğrafta kullanılan filtre ve günün ışığıyla değişebilir; bu nedenle tek bir görüntüden malzeme türü veya yapım dönemi çıkarmayın. Bir yapı üzerinde yeni ve eski taşların bir arada görünmesi, onarım veya farklı kullanım dönemlerinin izi olabilir. Ancak bu da tek başına kesin kanıt sayılmaz. Ziyaret alanındaki bilgi panolarını okuyun, belirsiz olduğunda görevliye sorun ve notlarınıza gözlemle yorumu ayrı cümlelerde yazın."
    ]
  },
  {
    id: "anitli-mimari", category: "heritage", categoryLabel: "ARKEOLOJİ",
    title: "Anıtsal yapılar ve ortak emek",
    lead: "Büyük taş yapıların varlığı, geçmiş toplulukların malzemeyi, zamanı ve iş bölümünü birlikte örgütleyebildiğini düşündürür.",
    paragraphs: [
      "Göbeklitepe gibi erken dönem alanlarında anıtsal düzeni görmek, insanların nasıl toplandığına dair sorular doğurur. Taşların çıkarılması, taşınması, biçimlendirilmesi ve dikilmesi emek gerektirir. Arkeologlar izleri, tabakaları ve buluntuları karşılaştırarak bu emeğin nasıl örgütlendiğini araştırır; ziyaretçilerse yerinde gördüklerini bu araştırmaların sonucu gibi sunmamalıdır. Bir yapının işlevine ilişkin fikirler kanıt ve yeni kazılarla değişebilir.",
      "Saha notu tutarken “burada insanlar kesinlikle şu amaçla toplanıyordu” demek yerine, “UNESCO kaydı yapıları muhtemelen ritüellerle ilişkili olarak yorumluyor” gibi kaynak ve belirsizlik içeren bir cümle kurun. Bu yöntem anlatıyı zayıflatmaz; tersine merakın nasıl bilgiye dönüştüğünü gösterir. Bilimsel ihtiyat, geçmişin önemini küçültmek değil, onu doğru bir çerçevede anlatmaktır."
    ]
  },
  {
    id: "ziyaretci-rotasi", category: "travel", categoryLabel: "ROTA TASARIMI",
    title: "Bir güne kaç durak sığar?",
    lead: "İyi bir rota, haritada çok sayıda iğne işaretlemekten çok, duraklar arasında yeterli zaman ve esneklik bırakır.",
    paragraphs: [
      "Bir gezi gününü planlarken önce değişmeyecek unsurları belirleyin: müze veya alanın ziyaret saati, ulaşımın ilk ve son seferi, grubunuzun hareket temposu ve yemek molası. Sonra birbirine yakın yerleri aynı güne yerleştirin. Haritada kısa görünen mesafe, yokuş, sıcaklık, kalabalık veya zemin nedeniyle daha uzun sürebilir. Her durak için gerçekçi bir ziyaret süresi belirlemek yerine, bir aralık bırakıp gün içindeki koşullara göre karar vermek daha rahat bir plan sağlar.",
      "Bir günlük geziye şehir merkezi, Göbeklitepe, Harran ve Halfeti'nin hepsini eklemek yoğun sürüş ve az gözlem anlamına gelebilir. Bazı ziyaretçiler için daha az durak daha iyi bir deneyim yaratır. Grup içinde çocuk, yaşlı veya hareket desteğine ihtiyaç duyan biri varsa planı en hızlı yürüyene göre değil, herkesin katılabileceği bir tempoya göre kurun. Geziyi kısaltmak başarısızlık değildir; iyi bir yolculuk, geri kalan durakları başka bir güne bırakabilmektir."
    ]
  },
  {
    id: "ziyaret-oncesi", category: "travel", categoryLabel: "HAZIRLIK",
    title: "Resmî saat ve yol bilgisini teyit et",
    lead: "Çevrimiçi bir rehberde yazan açılış saati, bilet ücreti ya da servis tarifesi değişmiş olabilir.",
    paragraphs: [
      "Bir kurumu ziyaret edeceğiniz gün önce kurumun kendi web sayfasını ve son duyurularını kontrol edin. Bilet gişesinin kapanışı ile ziyaretçi alanının kapanışı farklı saat olabilir. Bayram, resmî tatil, bakım, kazı çalışması veya mevsim koşulları planı etkileyebilir. Web sayfası açık değilse telefonla teyit etmek ya da kurumun resmî sosyal hesabındaki son duyuruya bakmak yararlı olabilir.",
      "Ulaşım planında yalnızca gidişi değil, dönüş seçeneğini de düşünün. Özellikle kent dışındaki alanlarda aracın son seferi, bekleme süresi ve telefon kapsaması değişebilir. Bu dergi her zaman güncel saat yayımlama taahhüdü vermez; okuduğunuz bilgiye bir “son kontrol” tarihi eklemek ve asıl kaynağa bağlanmak bu nedenle önemlidir."
    ]
  },
  {
    id: "yerel-anlati", category: "heritage", categoryLabel: "HAFIZA",
    title: "Yerel anlatıyı nasıl dinlemeli?",
    lead: "Sözlü tarih; insanların mekânla, aileleriyle ve günlük yaşamla kurduğu bağı taşır, ama her anlatı aynı iddiayı kanıtlamak için kullanılmaz.",
    paragraphs: [
      "Bir esnafın hanla ilgili çocukluk anısı, bir aile büyüğünün mahalledeki değişime dair hatırası veya bir rehberin yerel rivayeti, yaşanmış deneyimi anlatır. Bu anlatılar tarihî belgeyle aynı şey değildir; yine de şehrin nasıl hatırlandığını anlamanın değerli yoludur. Kayıt almak istiyorsanız önce açıkça izin isteyin, kişinin adının yayımlanmasını isteyip istemediğini sorun ve anlattığını bağlamı dışında kullanmayın.",
      "Bir anlatı başka bir resmî kaynakla çelişiyorsa, kişiyi yanlışlamak yerine farkın nereden gelebileceğini araştırın. Aile belleği, kuşaklar arasında değişen adlar ve mahalle sınırları içeriyor olabilir. Dergide yer vereceğiniz bilgi için zaman, yer ve kaynak ilişkisini not edin. Özel bir acı veya taşınma deneyimi paylaşılırken bunu dramatik bir manzara hikâyesine çevirmemek, dinleyene ve anlatıcıya saygının parçasıdır."
    ]
  },
  {
    id: "fotograf-izni", category: "travel", categoryLabel: "SAHA ETİĞİ",
    title: "Fotoğraf çekerken izin ve mahremiyet",
    lead: "Bir yeri fotoğraflamakla o yerde yaşayan insanları görüntülemek aynı şey değildir; ikincisi için izin ve dikkat gerekir.",
    paragraphs: [
      "Müze ve ören yerlerinde flaş, tripod, profesyonel ekipman ve video çekimi farklı kurallara tabi olabilir. Girişteki uyarıları okuyun ve görevliye sorun. Yasak işaretinin yanında telefonla çekimin serbest olduğunu varsaymayın. Kutsal kabul edilen alanlarda ibadet eden kişileri, çocukları veya özel görüşme yapan ziyaretçileri izinsiz kadraja almayın. Bir kişi fotoğrafınızdan rahatsız olduğunu belirtiyorsa görüntüyü silmek ve tartışmayı büyütmemek gerekir.",
      "Sokakta insan portresi çekmek istiyorsanız önce anlaşılır bir dille izin isteyin. Fotoğrafın nerede yayımlanacağını ve yüzün görünür olup olmayacağını belirtin. Çocukların fotoğrafı için ebeveyn veya yasal sorumlu izni alın. Bir insanın kıyafeti, işi veya dili onu temsil eden tek bir anlatıya indirgenmemelidir. Fotoğraf notunuza yerin adını ekleyin, fakat özel adres ve kişisel bilgileri paylaşmayın."
    ]
  },
  {
    id: "muzede-goruntu", category: "heritage", categoryLabel: "MÜZE OKURYAZARLIĞI",
    title: "Müze etiketini bir araştırma ipucu gibi oku",
    lead: "Eser başlığı, dönem, buluntu yeri ve envanter bilgisi; objeyi yalnızca güzel bir nesne olmaktan çıkarıp bağlamına yerleştirir.",
    paragraphs: [
      "Bir vitrinde önce eser adını, tarihlendirmeyi, hangi kazıda ya da yerleşimde bulunduğunu ve malzemesini okuyun. Tarih aralıkları yaklaşık olabilir; sergilenen nesne, kazı alanındaki bir yapının tüm kullanım biçimini tek başına açıklamayabilir. Müze etiketi kısa tutulduğu için kaynakça veya ek açıklama başka bir panoda yer alabilir. Kendi sorularınızı not edin ve daha sonra müzenin resmi sayfası veya katalogları üzerinden araştırın.",
      "Bir eserin yeniden yerleştirilmiş olması, onun bulunduğu arkeolojik bağlamla aynı şey değildir. Taşınabilir eserler müzeye koruma ve sergileme amacıyla getirilir. Etiket üzerinde “kopya”, “replika” veya “canlandırma” ifadesi varsa bunu özgün buluntu diye anlatmayın. Fotoğrafla not tutarken tarih etiketini de kadraja almak, sonradan yanlış hatırlamayı önler; fakat çekim iznini önce kontrol edin."
    ]
  },
  {
    id: "kubbeli-ev", category: "heritage", categoryLabel: "MİMARİ",
    title: "Harran evlerinin kubbesine yakından bak",
    lead: "Konik kubbe, yalnızca siluet değildir; tuğlanın nasıl yerleştirildiğini ve iç mekânın nasıl kurulduğunu gösteren bir yapı çözümüdür.",
    paragraphs: [
      "Kültür Portalı'nın anlatımında Harran'ın kümbet evleri, kareye yakın bir taban üzerinde tuğlaların bindirme tekniğiyle içeri doğru taşırılmasıyla yükselir. Dışarıdan bakarken alt bölümün genişliği ile tepeye doğru daralan çizgi arasındaki farkı görün. Kubbelerin üst üste dizilmiş biçimi, taşıyıcı malzeme ve yapım tekniğinin birlikte çalıştığını gösterir. Bu görünüşü başka yörelerdeki benzer evlerle karşılaştırmak mümkündür; her benzerlik aynı tarih veya kökeni kanıtlamaz.",
      "Kaynak, evlerin malzeme ve mimari sayesinde iç mekânı yazın serin, kışın sıcak tutabildiğini bildirir. Bu bilgiyi bugünkü her ev için kesin performans ölçümü gibi sunmayın. Yapının bakımı, iç sıva, pencereler ve kullanım biçimi sonucu değiştirir. Bir mimari çözümün iklimle ilişkisini anlamak için duvar kalınlığına, açıklıklara ve gölgeye bakın; hassas yapıya dokunmayın."
    ]
  },
  {
    id: "halfeti-hafiza", category: "heritage", categoryLabel: "YERLEŞİM HAFIZASI",
    title: "Sular altında kalan yerler hakkında konuşmak",
    lead: "Baraj gölü manzarasının arkasında taşınan topluluklar, kaybolan günlük mekânlar ve yeni yaşam düzenleri bulunur.",
    paragraphs: [
      "Halfeti çevresinde barajla oluşan değişimi anlatırken yalnızca minare veya ev görüntüsüne odaklanmak, bu değişimin insan hayatına etkisini görünmez kılabilir. Eski yerleşimin bazı bölümlerinin su altında kalması, gündelik rotaların ve toplulukların yaşadığı yerlerin değişmesine yol açtı. Bir mekânın kaybı yalnızca bina kaybı değildir: komşuluk, bahçe, iş ve hatıra da bu dönüşümle birlikte etkilenebilir. Ziyaretçi olarak bu tarihi dinleyin; yerel halkın her anısını paylaşmak zorunda olmadığını da kabul edin.",
      "Tekne turu anlatılarında su altında kalan yapılar gösterildiğinde, rehberin verdiği bilgileri birden fazla kaynakla karşılaştırın. Fotoğraf çekimini tarihi deneyimi tüketmenin tek yolu saymayın; kıyıdan manzarayı sessizce izlemek ve bölge sakinlerinin günlük hayatını engellememek de anlamlıdır. Çevre değişimi hakkında bilgi ararken baraj ve su kaynaklarıyla ilgili resmî ve akademik kaynakları kullanın; tek bir gezi broşürüne dayanarak geniş sonuçlar çıkarmayın."
    ]
  },
  {
    id: "isot-kokusu", category: "food", categoryLabel: "MUTFAK",
    title: "İsotu sadece acılık olarak düşünme",
    lead: "İsot, farklı yemeklerde aroması, rengi ve işleniş biçimiyle rol oynar; acılık düzeyi tek kalite ölçüsü değildir.",
    paragraphs: [
      "Bir baharatı tanımak için önce koklayın, sonra yemeğin içinde nasıl değiştiğini gözleyin. Kurutma biçimi, ürünün tazeliği ve saklama koşulları kokuyu etkileyebilir. İsotu tek bir “en doğru” acı düzeyine göre değerlendirmek, farklı üretici ve tariflerin çeşitliliğini gözden kaçırır. Satıcıdan ürünün hangi yemeklere uygun olduğunu ve nasıl saklanması gerektiğini öğrenin.",
      "Yemekte isotun tadını anlamak istiyorsanız, baharatın yanında kullanılan yağ, soğan, domates ve diğer malzemelerin rolünü de sorun. İlk lokmada acı gelmesi, geride kalan aromayı fark etmeyi zorlaştırabilir; küçük miktarla tatmak daha kontrollü bir deneyim sunar. Sağlık veya alerji durumu varsa yemeğin içeriğini işletmeden doğrulayın. Baharat paketi alırken üretici etiketini ve saklama önerisini saklayın."
    ]
  },
  {
    id: "ortak-sofra", category: "food", categoryLabel: "SOFRA ADABI",
    title: "Paylaşımlı sofrada yer aç",
    lead: "Yemek paylaşımı misafirperverliği görünür kılabilir; iyi bir misafir olmak kendi ihtiyacını ve başkasının sınırını birlikte gözetmektir.",
    paragraphs: [
      "Paylaşımlı tabakta herkesin aynı malzemeyi yiyebileceğini varsaymayın. Alerji, dini tercih, vejetaryenlik veya kişisel beslenme kısıtı olabileceğini baştan konuşmak, siparişi kolaylaştırır. Ortak tabaktan servis alırken temiz kaşık kullanın ve tabağa kendi çatalınızı daldırmayın. Ev sofrasında ev sahibinin sunduğu ikramı nazikçe kabul edebilir veya yiyemediğiniz bir malzemeyi açıkça söyleyebilirsiniz; kültürlere saygı göstermek kendinizi zorlamak anlamına gelmez.",
      "Yemek israfını azaltmak için önce grubun ihtiyacına uygun miktar sipariş edin. Porsiyon büyüklüğünü sorabilir, artan yemeklerin güvenli biçimde paketlenip paketlenemeyeceğini öğrenebilirsiniz. Yemek fotoğrafı çekerken diğer masaları ve çalışanları izinsiz görüntülemeyin; çekimi servis akışını engelleyecek kadar uzatmayın. Sofrada sohbet sürerken telefonu bırakmak, bulunduğunuz anı daha iyi hissetmenize yardımcı olur."
    ]
  },
  {
    id: "yoresel-urun", category: "food", categoryLabel: "ALIŞVERİŞ",
    title: "Yöresel ürün alırken hangi soruları sor?",
    lead: "Ürün adı kadar üreticisi, malzemesi, saklama koşulu ve tescil bilgisini de öğrenmek alışverişi bilinçli hâle getirir.",
    paragraphs: [
      "Bir ürünün üzerinde coğrafi işaret logosu veya yöre adı varsa, bunu sicildeki ürün adı ve kayıtla karşılaştırın. Tescil belgesinde hangi coğrafi sınırın, hangi malzemelerin ve hangi üretim aşamalarının yer aldığı açıklanır. Ambalajsız üründe üretici, hasat veya üretim dönemi ve saklama şartlarını satıcıya sorun. Bir ürünün yerel görünmesi, otomatik biçimde yerel üretildiğini kanıtlamaz.",
      "Baharat, kurutulmuş sebze, peynir veya tatlı gibi ürünleri taşırken sıcaklık ve ambalaj koşullarını düşünün. Uçak ve sınır geçişlerinde yiyecek taşıma kuralları farklı olabilir; seyahat öncesi ilgili işletme ve taşıyıcı kurallarını kontrol edin. Satın aldığınız ürünü kullanma biçimini ve üreticinin önerisini not etmek, evde tekrar deneyimlemenizi kolaylaştırır."
    ]
  },
  {
    id: "sicak-hava", category: "travel", categoryLabel: "MEVSİM",
    title: "Sıcak havada geziyi güvenli planla",
    lead: "Açık hava arkeolojik alanlarında gölge sınırlı olabilir; günün en sıcak saatleri planın temposunu ve ihtiyaçları değiştirir.",
    paragraphs: [
      "Mevsim ve günlük hava tahminine bakıp açık alan yürüyüşlerini daha serin saatlere yerleştirin. Su içmek, güneşten korunmak ve gölgede dinlenmek için mola bırakın. Aşırı sıcaklık uyarısı varsa planı ertelemek veya kapalı mekânlarla değiştirmek doğru bir seçim olabilir. Bu rehber sağlık tavsiyesi değildir; kendinizi iyi hissetmiyorsanız yardım isteyin ve acil durumlarda yerel sağlık hizmetlerine başvurun.",
      "Gruptaki herkes aynı sıcaklık ve yürüme temposunu tolere etmeyebilir. Dinlenme noktalarının yerini önceden öğrenmek ve dönüş için yedek ulaşım ayarlamak rahatlık sağlar. Açık renk ve hafif giysi, şapka ve uygun ayakkabı gibi temel hazırlıkları mevsime göre düşünün. Alan kurallarının güneşlik, şemsiye veya su şişesine ilişkin özel düzenlemesi varsa ziyaret öncesi teyit edin."
    ]
  },
  {
    id: "engelsiz-gezi", category: "travel", categoryLabel: "ERİŞİLEBİLİRLİK",
    title: "Erişilebilirlik sorularını yola çıkmadan sor",
    lead: "Bir web sayfasındaki genel “uygun” ifadesi, herkesin erişim ihtiyacını karşılayan ayrıntılı bilgi değildir.",
    paragraphs: [
      "Müzeye veya ören yerine ulaşım, otoparktan girişe kadar olan yol, rampa eğimi, asansör, tuvalet ve dinlenme noktası gibi ayrıntıları doğrudan kuruma sorun. Tekerlekli sandalye kullanan biri için tarihî taş zemin, eşik, dar kapı veya eğim belirleyici olabilir. Görme veya işitme desteği için sunulan materyalleri ve rehberli tur seçeneklerini de öğrenin. Bu bilgiler değişebilir; seyahat gününe yakın teyit edin.",
      "Erişilebilirlikle ilgili kendi deneyiminizi paylaşırken başka kişilerin ihtiyaçları adına tek bir genel hüküm kurmayın. “Benim kullandığım güzergâhta şu rampa vardı” gibi somut gözlem, başka ziyaretçilere yardımcı olabilir. Fotoğraflarla zemin, kapı ve oturma alanlarını gösterirken ölçüyü ve tarihini ekleyin. Ulaşım aracı ve konaklama sağlayıcılarıyla da aynı ayrıntıları önceden konuşun."
    ]
  },
  {
    id: "cocuklarla-gezi", category: "travel", categoryLabel: "AİLEYLE GEZİ",
    title: "Çocuklarla müze ve ören yeri gezisi",
    lead: "Kısa bir keşif sorusu, çocukların dikkatini canlı tutabilir; her vitrini görmek zorunlu değildir.",
    paragraphs: [
      "Yola çıkmadan önce çocuğa bir tema seçtirin: taşlarda görünen hayvanlar, eski eşyaların yapıldığı malzeme veya bir yapının neden dairesel olduğuna dair soru. Müze salonlarını bu tema etrafında gezip dinlenme ve atıştırma molası verin. Çocuğun yaşına uygun açıklama yapın; emin olmadığınız bir soruya kesin yanıt uydurmak yerine birlikte müze etiketini okuyun.",
      "Açık alanlarda güneş, zemin ve kalabalık koşullarını düşünün. Çocukların taşlara dokunmaması, işaretli rotada kalması ve diğer ziyaretçilerin alanına saygı göstermesi için önceden konuşun. Bebek arabası, bebek bakım alanı veya çocuklara uygun tuvalet bilgisi gerekiyorsa kurumdan güncel erişimi sorun. Herkesi memnun edecek bir tempoda olmak, geziyi daha keyifli kılar."
    ]
  },
  {
    id: "sessiz-mola", category: "travel", categoryLabel: "GEZİ TEMPOSU",
    title: "Mola, rotanın parçasıdır",
    lead: "Bir şehir gezisinde dinlenme, gözlem ve sohbet için bırakılan boşluklar zaman kaybı değil, deneyimin kendisidir.",
    paragraphs: [
      "Bir programın her saatini doldurmak, beklenmedik kalabalık veya ulaşım değişikliğinde stresi artırır. İki uzun yürüyüş arasına oturma ve su molası koyun. Gruptan biri yorgunsa bir durağı çıkarmak, herkesi yetiştirmek için acele etmekten daha iyi olabilir. Yakındaki kafe veya dinlenme alanlarının güncel açık olduğunu varsaymadan kontrol edin.",
      "Mola sırasında çevredeki gündelik hayatı izleyin; bir esnafın iş akışını, avludan gelen sesi veya gölgelerin değişimini fark edin. Bunu yaparken insanları gizlice görüntülemeyin ve özel konuşmaları kaydetmeyin. Not defterinize hislerinizi ve gözlemlerinizi yazın; kişisel izlenimi tarihî bilgi gibi sunmamak için aralarındaki farkı açık tutun."
    ]
  },
  {
    id: "bagis-seffafligi", category: "travel", categoryLabel: "PROJE ŞEFFAFLIĞI",
    title: "Bağış çağrısı neden doğrulanmış bilgi ister?",
    lead: "Para toplama isteği, alıcı ve kullanım amacı anlaşılır biçimde açıklanmadıkça ziyaretçiden güven talep etmemelidir.",
    paragraphs: [
      "Bağış sayfasında ad, IBAN, amaç ve ödeme kanalının birbiriyle tutarlı olması gerekir. Bilgi doğrulanmadan IBAN yayımlamak, ziyaretçiyi yanlış hesaba yönlendirebilir. Bu dergi proje sahibinden alıcı bilgisi alınmadığı için doğrudan hesap göstermiyor; ziyaretçinin e-posta yoluyla soru sormasına imkân veriyor. Proje sahibi bilgileri paylaşırsa değişiklik yalnızca sahipliği ve kullanım amacını doğruladıktan sonra yapılmalıdır.",
      "İnternette bağış yaparken hesap sahibinin adını ve kurumun kimliğini kontrol edin; mesajla gönderilen son dakika hesap değişikliklerini ayrı bir kanaldan doğrulayın. Ödeme yapma zorunluluğu yoktur; içerikten yararlanmak için bağış şartı konmamalıdır. Şeffaf bir çağrı, bağışın hangi proje masraflarına ayrılacağını ve bağışçı verilerinin nasıl korunacağını açıkça anlatır."
    ]
  },
  {
    id: "yapinin-kullanim-dongusu", category: "heritage", categoryLabel: "MİRAS VE GÜNDELİK YAŞAM",
    title: "Tarihî bir yapı hâlâ kullanılıyorsa",
    lead: "Yaşayan bir cami, han veya avlu; geçmişin kalıntısı olduğu kadar bugünün gündelik mekânıdır.",
    paragraphs: [
      "Tarihî bir yapıya girdiğinizde önce oranın bugün kimin için ve hangi amaçla kullanıldığını anlamaya çalışın. Bir ibadethane ibadete, bir han ticarete, bir konut aile yaşamına hizmet ediyor olabilir. Ziyaretçinin merakı, kullanım hakkını ortadan kaldırmaz. Kapalı kapı, özel alan veya ibadet saatiyle karşılaşırsanız rotanızı değiştirin; rehberlik izni olmadan kapıdan içeri girmeyin. Bu basit davranış, yerel toplulukların kendi mirasıyla ilişkisini korumaya yardımcı olur.",
      "Koruma ile kullanım arasında denge kurmak çoğu tarihî yapıda devam eden bir meseledir. Bir binanın yeni bir işlev kazanması, bütün eski işlevlerinin kaybolduğu anlamına gelmez; eski kullanım izleri yeni düzende görünür kalabilir. Yapı hakkında yorum yaparken yalnızca “eskiden neydi?” diye sormayın. “Bugün kimler kullanıyor, nasıl korunuyor, ziyaretçi hangi kurallara uymalı?” soruları da mirasın yaşayan tarafını görmenizi sağlar."
    ]
  },
  {
    id: "alan-panolarini-okumak", category: "heritage", categoryLabel: "ALAN OKURYAZARLIĞI",
    title: "Bilgi panolarını gezi notuna dönüştür",
    lead: "Bir panodaki kısa açıklama, büyük bir kazı veya yapı tarihinin özeti olabilir; birkaç ayrıntıyı not etmek sonradan doğrulamayı kolaylaştırır.",
    paragraphs: [
      "Panoda kurumun adını, açıklamanın tarihini, dönemi ve kullandığı temel sözcükleri not edin. “Bulunmuştur”, “tarihlenmektedir”, “olduğu düşünülmektedir” gibi fiiller bilginin ne kadar kesin sunulduğunu gösterir. Bunlar anlatımı zayıflatan ifadeler değil, araştırmanın sınırını dürüstçe belirten işaretlerdir. Panonun hangi yapı veya buluntuya ait olduğunu yazın; aynı alan içinde farklı noktalarda farklı metinler yer alabilir.",
      "Pano metni ile rehber anlatısı arasında fark duyarsanız, iki kaynağın da kim tarafından hazırlandığını ve hangi veriye dayandığını sorun. Notlarınızı daha sonra resmî kurum sayfası veya katalogla karşılaştırın. Fotoğraf çekimine izin varsa metnin tamamının fotoğrafını almak yerine kaynak ve tarih bilgisini de kadraja dahil edin; böylece görüntü bir bağlama kavuşur. Çevrimiçi paylaşımda panodan alınan uzun metni kaynaksız biçimde kopyalamak yerine kendi sözlerinizle özetleyin."
    ]
  },
  {
    id: "eser-koruma", category: "heritage", categoryLabel: "KORUMA",
    title: "Bir kalıntıya dokunmamak neden önemli?",
    lead: "Taş, kabartma ve yüzey izleri araştırmacıların okuyabildiği veriler taşır; küçük bir temas bile bu izi aşındırabilir.",
    paragraphs: [
      "Arkeolojik alandaki yüzeyler hava, su, sıcaklık ve insan hareketiyle zaman içinde değişebilir. Elinizi taşa koymak, üzerine oturmak veya kenarından parça koparmak yalnızca görüntüyü etkilemez; yüzeydeki ince tabakayı, boya veya aşınma izini de değiştirebilir. Ziyaret güzergâhı ve bariyerler, kalıntıyı görmekle onu korumak arasında güvenli bir mesafe oluşturur. İşaretli sınırın dışına çıkmayın ve kayalık bölgelerde zemini dikkatle takip edin.",
      "Bir nesnenin yerde olduğunu görmek, onun sahipsiz olduğu veya alınabileceği anlamına gelmez. Küçük taş, seramik veya metal parçası bile bulunduğu konumla birlikte bilimsel bilgi taşır. Bir buluntu gördüğünüzde yerini değiştirmeyin; görevliye veya alan sorumlusuna haber verin. Bu yaklaşım mirası korurken yerel mevzuata da saygılı davranmanızı sağlar. Anı olarak fotoğraf çekin; fiziksel parça toplamayı gezi hatırasına dönüştürmeyin."
    ]
  },
  {
    id: "mevsimsel-isik", category: "travel", categoryLabel: "FOTOĞRAF VE MEVSİM",
    title: "Işık değişince mekân da değişir",
    lead: "Sabah, öğle ve akşam ışığı taşın rengini, gölün yansımasını ve bir avludaki gölge alanını farklı gösterir.",
    paragraphs: [
      "Bir fotoğraf çekmek için saat seçerken yalnızca güneşin yüksekliğine değil, ziyaretçi yoğunluğuna ve mekânın işlevine de bakın. Öğle saatinde taş cephe daha keskin gölgeler alabilir; sabah veya akşamüstü ışığı yüzey dokusunu yumuşak biçimde ortaya çıkarabilir. Bu görüntü koşulları mevsime göre değişir ve hiçbir saat, her gün aynı manzarayı garanti etmez. Fotoğraf uğruna bir geçiş yolunu kapatmak veya diğer ziyaretçileri bekletmek yerine, daha sakin bir nokta seçin.",
      "Işığın etkisini görmek için aynı ayrıntıyı farklı saatlerde karşılaştırabilirsiniz. Ancak tarihî yapıya lamba tutmak, flaş kullanmak veya ekipman kurmak her yerde izinli olmayabilir. Kurumun fotoğraf politikasını kontrol edin. Görüntüyü sonradan işlerken renkleri aşırı değiştirip yapının gerçek malzemesini yanlış tanıtmamaya çalışın. Görselin nerede ve ne zaman çekildiğini açıklamaya eklemek, izleyene de doğru bağlam sağlar."
    ]
  },
  {
    id: "yurumeye-hazirlik", category: "travel", categoryLabel: "SAHA HAZIRLIĞI",
    title: "Taş sokaklarda rahat yürümek",
    lead: "Tarihî merkezdeki düzensiz zemin ve eğimler, kısa görünen bir mesafeyi beklenenden daha yorucu hâle getirebilir.",
    paragraphs: [
      "Ayakkabıyı gezi gününden önce deneyin; kaygan taban, açık burun veya yeterli destek sunmayan model taş döşemede sorun çıkarabilir. Zemin yağmurdan sonra daha kaygan olabilir. Bir rota planlarken düz mesafe kadar basamak, eğim ve dinlenme noktalarını da değerlendirin. Telefon haritasındaki yaya rotası, kaldırımların veya erişilebilir geçişlerin tümünü göstermeyebilir; sahadaki tabelaları ve yerel yönlendirmeyi de izleyin.",
      "Gruptaki herkesin adım hızı aynı olmayabilir. Buluşma noktasını önceden belirlemek, birinin geride kaldığında kaybolma kaygısını azaltır. Günün sıcak bölümünde yürüyüşe ara verin, su molası ekleyin ve akşam dönüşünü düşünün. Yürüme desteği kullanan biri varsa, kaldırım taşı, kapı genişliği ve tuvalet erişimi hakkında kurumdan bilgi alın. Bu bilgileri deneyiminizden sonra paylaşırken tarihini ve gözlem sınırını belirtin."
    ]
  },
  {
    id: "yol-yolculuk", category: "travel", categoryLabel: "ULAŞIM",
    title: "Yolculuğun kendisini de planla",
    lead: "Mekânların arasındaki zaman, gezi deneyiminin dışında kalan boşluk değil; programın gerçek bir parçasıdır.",
    paragraphs: [
      "Şehir içi ile ilçe arası ulaşım aynı plan içinde ele alınmamalıdır. Göbeklitepe, Harran ve Halfeti için çıkış saati, araç seçeneği ve dönüş imkânı ayrı ayrı değişebilir. Bir mekânın haritada yakın görünmesi, toplu taşımayla kolay erişileceğini kanıtlamaz. Resmî kurum veya yerel ulaşım işletmesinden güncel güzergâh bilgisi alın; özel araç kullanıyorsanız park ve dönüş koşullarını öğrenin.",
      "Navigasyon uygulamasına tek başına güvenmeyin. Mobil internet çekmeyebilir, yol çalışması olabilir veya uygulama özel bir yol önerebilir. Rotanın çevrimdışı haritasını kaydetmek, yakıt ve mola planını yapmak ve grup içindeki bir kişiye planı paylaşmak yedeklik sağlar. Sürüş sırasında telefonu kullanmayın; yolculuk öncesinde durak ayarlarını yapın. Plan beklenmedik biçimde değişirse güvenlik ve yorgunluğu önceleyin."
    ]
  },
  {
    id: "kendi-tempon", category: "travel", categoryLabel: "ROTA TASARIMI",
    title: "Bir rotayı kendi tempona göre değiştir",
    lead: "Önerilen güzergâh bir zorunluluk değil, şehirdeki seçenekleri görmeye yarayan esnek bir taslaktır.",
    paragraphs: [
      "Bir gezi rehberindeki rotayı birebir uygulamak zorunda değilsiniz. İlginiz arkeolojiye ise müzeye daha çok zaman ayırın; mimariyi seviyorsanız avlu ve çarşı çevresinde yavaşlayın; öğleden sonra yoruluyorsanız açık hava durağını başka güne bırakın. Hava, kalabalık, ulaşım ve grubun ihtiyaçları planı etkiler. Bir duraktan vazgeçmek, o yeri önemsemediğiniz anlamına gelmez.",
      "Rotaya başlamadan önce günün en önemli bir veya iki durağını belirleyin ve kalanları zamanınız olursa ekleyin. Bu yöntem gecikme hâlinde paniği azaltır. Her durakta ne kadar kalacağınızı kesinleştirmek yerine dönüş saati ve dinlenme molası gibi zorunlu sınırları baştan belirleyin. Gezi sonunda gerçekten neyi sevdiğinizi ve neyin zor geldiğini not ederek bir sonraki günü daha iyi tasarlayın."
    ]
  },
  {
    id: "tek-basina", category: "travel", categoryLabel: "GÜVENLİ GEZİ",
    title: "Tek başına gezerken küçük güvenlik alışkanlıkları",
    lead: "Rahat bir gezi, dikkat ve hazırlığı bir araya getirir; bu notlar yerel güvenlik uyarılarının yerini tutmaz.",
    paragraphs: [
      "Gün içindeki ana rotanızı güvendiğiniz biriyle paylaşın, telefonunuzun şarjını koruyun ve dönüş ulaşımını önceden düşünün. Kalabalık alanlarda çanta ve değerli eşyalarınızı kontrol edin. Gece geç saatte bilmediğiniz bir güzergâha çıkmadan önce aydınlatma, ulaşım ve yerel tavsiyeyi değerlendirin. Kendinizi rahatsız veya güvensiz hissettiğinizde kalabalık ve aydınlık bir noktaya yönelin, işletme veya görevli desteği isteyin.",
      "İnternette konaklama adresi, telefon numarası veya canlı konum gibi kişisel bilgileri herkese açık biçimde paylaşmayın. Yabancıyla buluşma planlıyorsanız güvenilir bir kamusal yerde görüşün. Her şehir ve her ziyaretçinin deneyimi farklıdır; genel bir gezi notu belirli bir güvenlik durumunu garanti edemez. Yerel resmî duyuruları izleyin ve acil durumda ilgili yerel hizmetlere ulaşın."
    ]
  },
  {
    id: "canta-ve-not", category: "travel", categoryLabel: "SAHA HAZIRLIĞI",
    title: "Çantanda ne olsun?",
    lead: "Küçük ve düşünülmüş bir çanta, açık hava alanında konforu artırır ve taşıdığınız yükü azaltır.",
    paragraphs: [
      "Mevsime göre su, güneşten korunma ürünü, rahat ayakkabı, telefon şarjı ve temel ihtiyaçlarınızı düşünün. Müze girişinde büyük çanta veya kesici eşya kuralları olabilir; kurumu önceden kontrol edin. Gereksiz ekipman taşımamak, kalabalık iç mekânlarda hareketi kolaylaştırır. Fotoğraf makinesi kullanıyorsanız yedek pil ve hafıza kartı yanında izin/alan kurallarını da aklınızda tutun.",
      "Telefonunuza çevrimdışı harita ve bilet/rezervasyon belgelerini kaydedin; kişisel belge fotoğraflarını herkese açık klasörlerde tutmayın. Acil durum kişisi ve önemli numaraları erişilebilir biçimde bulundurun. Yanınızda ilaç gerekiyorsa kendi sağlık uzmanınızın önerdiği şekilde taşıyın; bu rehber tıbbi tavsiye vermez. Çöpünüzü çantanızda taşıyıp uygun atık noktasında bırakmak, ziyaret alanını temiz tutar."
    ]
  },
  {
    id: "grup-karari", category: "travel", categoryLabel: "GRUPLA GEZİ",
    title: "Grup içinde karar vermeyi kolaylaştır",
    lead: "Farklı ilgi ve hareket hızlarını baştan konuşmak, bir gezi gününü herkes için daha rahat kılar.",
    paragraphs: [
      "Yola çıkmadan önce her kişiden görmek istediği bir yeri ve gün içinde mutlaka ihtiyaç duyduğu molayı öğrenin. Bir kişi müze, diğeri çarşı görmek istiyorsa günü iki parçaya ayırmak veya küçük gruplar oluşturmak mümkün olabilir. Buluşma saati ve noktası açıkça belirlenirse telefonun çekmediği yerde bile plan daha kolay işler. Çocuk ve yaşlı katılımcıların ihtiyaçlarını sonradan değil, rota seçerken hesaba katın.",
      "Birlikte yemek seçerken alerji, vejetaryenlik ve acı tercihlerini sorun. Ortak ödeme yapılacaksa hesabın nasıl paylaşılacağını önceden konuşun. Herkes aynı fotoğrafı çekmek veya aynı sürede kalmak istemeyebilir; kısa ayrışmalara izin verin ve güvenli buluşma planı kurun. Grup liderliği, herkes adına karar vermek değil, bilgi ve seçenekleri görünür kılmaktır."
    ]
  },
  {
    id: "carsi-al_veris", category: "food", categoryLabel: "ÇARŞI",
    title: "Çarşıda alışverişin ritmi",
    lead: "Tarihî çarşı bir açık hava vitrini değil, insanların çalıştığı ve günlük alışveriş yaptığı bir yerdir.",
    paragraphs: [
      "Dükkâna girerken selam vermek, ürünü dikkatle incelemek ve fiyatı nazikçe sormak iyi bir başlangıçtır. Satıcı istemediğiniz bir ürünü almaya zorlamamalı; siz de pazarlık yaparken emeği küçümsememelisiniz. El işi ürünün nerede yapıldığını, hangi malzeme kullanıldığını ve bakımının nasıl olacağını öğrenin. Ürün için verilen hikâyeyi kesin tarih bilgisi gibi kullanmadan önce bağımsız kaynakla karşılaştırın.",
      "Fotoğraf çekmek için tezgâh, ürün veya esnafın iznini isteyin. Çalışanların yüzünü ya da müşteri bilgilerinin bulunduğu defteri kadraja almayın. Kalabalıkta yolu kapatmadan dolaşın, satın aldığınız ürünü taşımayı planlayın ve ürünün evinize taşınmasına ilişkin gümrük/taşıma kurallarını kontrol edin. Yerel üretimi desteklemek istiyorsanız satıcıya üreticiyi sorup yanıtı not edebilirsiniz."
    ]
  },
  {
    id: "yerel-ustaya-soru", category: "food", categoryLabel: "EL SANATI",
    title: "Bir ustaya sorulabilecek iyi sorular",
    lead: "Nazik bir soru, yalnızca ürünün fiyatını değil, malzemenin ve zanaat bilgisinin arkasındaki emeği de görünür kılar.",
    paragraphs: [
      "“Bu nasıl yapılıyor?”, “Hangi malzemeyi kullandınız?”, “Bakımı nasıl yapılmalı?” veya “Bu ürün burada mı üretildi?” gibi açık ve kısa sorularla başlayın. Ustanın yoğun olduğu bir anda sohbeti uzatmadan uygun zamanını sorun. Bilgisini paylaşmak istemiyorsa ısrar etmeyin; bazı teknikler aile içinde aktarılan veya ticari nitelik taşıyan bilgi olabilir. İzin almadan üretim alanına girmeyin.",
      "Fotoğraf veya video çekmeden önce ustanın ve varsa diğer çalışanların iznini alın. Görüntüyü internette paylaşacaksanız bunu baştan belirtin. Ürünü satın almıyorsanız da emeğe saygılı davranın; fiyat konuşurken malzeme ve üretim süresini anlamaya çalışın. Bu yaklaşım bir zanaat gösterisini tüketmek yerine, insanın bilgisi ve işiyle karşılaşmanızı sağlar."
    ]
  },
  {
    id: "mevsimlik-sofra", category: "food", categoryLabel: "MEVSİMSEL MUTFAK",
    title: "Mevsime göre değişen tabak",
    lead: "Pazarın ve sofranın içeriği mevsimle birlikte değişir; her yemeği yılın her döneminde aynı malzemeyle bulmak mümkün olmayabilir.",
    paragraphs: [
      "Mevsim sebzesi daha taze, daha ulaşılabilir ve üretim döngüsüyle daha uyumlu olabilir. Bostana gibi sebze ağırlıklı tabaklarda domatesin, biberin ve otların aroması mevsime göre değişir. Bir menüde ürün yoksa bunu işletmenin yerel mutfağı bilmediği şeklinde yorumlamayın; malzeme bulunurluğu ve günlük hazırlık miktarı etkili olabilir. Günlük menüde neyin taze hazırlandığını sorun.",
      "Pazar alışverişinde hangi ürünün o dönemde yetiştiğini üreticiye sormak mutfakla tarım arasındaki bağı gösterir. Ürünün yetiştiği yer ve hasat bilgisi için açık yanıt alın; mevsim iddiasını yalnızca renk veya görünüşten çıkarmayın. Evde denediğiniz tarifte bulunan sebzeleri mevsime göre değiştirebilirsiniz, ancak bunun geleneksel tescilli tarifle birebir aynı olduğunu söylemeyin."
    ]
  },
  {
    id: "sofra-sohbet", category: "food", categoryLabel: "SOFRA KÜLTÜRÜ",
    title: "Sofra sohbeti ve tarif aktarımı",
    lead: "Yemek hazırlığı çoğu evde yalnızca ölçüleri değil, aile hatıralarını ve iş bölümünü de kuşaktan kuşağa aktarır.",
    paragraphs: [
      "Bir tarifi öğrenirken malzeme listesinin yanında kimin ne yaptığını ve hangi adımın neden önemli olduğunu sorun. Bir kişi hamuru hazırlar, diğeri otları ayıklar veya sofra düzenini kurar; iş bölümü evin alışkanlığına göre değişebilir. Bu bilgiyi paylaşan kişiden anlatısının adını ve fotoğrafının yayımlanmasına izin verip vermediğini öğrenin. Tarifin aile içindeki kaynağı özel ise yayımlamak için izin almadan kişisel ayrıntıları yazmayın.",
      "Ölçülerin “göz kararı” olması tarifin eksik olduğu anlamına gelmez; deneyimli aşçı kıvam, koku ve ses gibi duyularla karar verebilir. Tarif notunu kendi sözlerinizle açıklayın ve denemelerinizde hangi ölçüyü değiştirdiğinizi kaydedin. Ev tarifini coğrafi işaret sicilindeki üretim şartlarıyla karıştırmayın. İkisi de değerlidir, ancak farklı bilgi biçimleridir."
    ]
  },
  {
    id: "aci-tercihi", category: "food", categoryLabel: "TAT VE TERCİH",
    title: "Acı seviyesini kendine göre ayarla",
    lead: "Acı eşiği kişiden kişiye değişir; yöresel yemek deneyimi herkesi aynı miktarda biber yemeye zorlamaz.",
    paragraphs: [
      "Sipariş verirken yemeğin acılı olup olmadığını, kullanılan biberin ayrı servis edilip edilemeyeceğini ve daha az acılı hazırlanıp hazırlanamayacağını sorun. Menüdeki “az acı” ifadesinin her işletmede aynı düzeye karşılık geleceğini varsaymayın. İlk lokmada küçük bir miktar tatmak, kalan porsiyonu rahat tüketmenizi sağlar. Yanında süt ürünü veya ekmek sunulması acıyı herkes için aynı biçimde azaltmayabilir.",
      "Sağlık durumu, çocuk yaşı veya kişisel tercih nedeniyle acı tüketemiyorsanız bunu baştan söyleyin. Yemeğin üzerine eklenen baharatı ayırmak her zaman mümkün olmayabilir; sipariş öncesi teyit edin. Acıyı sevmediğiniz için yemeği küçümsemek yerine, başka aromaları sormak yerel mutfakla daha açık bir ilişki kurmanıza yardımcı olur."
    ]
  },
  {
    id: "alerjen-sorusu", category: "food", categoryLabel: "GIDA BİLGİSİ",
    title: "Alerjen bilgisi istemekten çekinme",
    lead: "Yemeğin adı, içindeki her malzemeyi veya üretim yüzeyindeki çapraz bulaşma ihtimalini tek başına açıklamayabilir.",
    paragraphs: [
      "Gıda alerjiniz varsa siparişten önce işletmeye açıkça söyleyin. Süt, yumurta, susam, kuruyemiş, gluten ve baharat karışımları farklı yemeklerde bulunabilir. Ortak tezgâh, bıçak veya yağ kullanımı çapraz bulaşma riski yaratabilir; personelin bu konuda güvenilir bilgi verip veremediğini sorun. Yanıt net değilse ürünü seçmemek güvenli bir tercihtir. Bu dergi alerji yönetimi veya tıbbi öneri sunmaz.",
      "Çocuk veya grup adına sipariş veriyorsanız kişinin alerjisini açık ve doğrulanabilir biçimde iletin. Yemeği servis edildiğinde içeriği beklediğinizden farklı görünüyorsa tüketmeden önce yeniden sorun. Seyahat öncesi alerji iletişimi için gerekli çeviri veya acil planı sağlık uzmanınızla hazırlayın. Yerel yemeği denemek önemli olsa bile sağlığınızı riske atmanız gerekmez."
    ]
  },
  {
    id: "fotografta-yemek", category: "food", categoryLabel: "SOFRADA FOTOĞRAF",
    title: "Yemek fotoğrafını sofranın önüne geçirme",
    lead: "Bir tabağın fotoğrafı, yemeğin kokusunu ve paylaşım anını gösteremez; telefonun sofradaki yerini sınırlamak deneyimi korur.",
    paragraphs: [
      "Yemeğiniz geldiğinde kısa bir görüntü almak istiyorsanız diğer kişilerin iznini sorun ve masayı uzun süre bekletmeyin. Restoran çalışanlarını, mutfak alanını veya diğer müşterilerin yüzünü arka plana almamaya dikkat edin. Flaş, loş ortamda çalışanları ve diğer misafirleri rahatsız edebilir. Servis akışını engellememek için masadan kalkıp ekipman kurmayın.",
      "Fotoğrafı yayımlarken lokantanın adını doğru yazın, yemeğin içeriğinden emin değilseniz kesin malzeme iddiası kurmayın. Görselde ürünün sonradan değiştirildiğini veya bir filtreden geçtiğini belirtebilirsiniz. Bir işletme fotoğrafı kaldırmanızı isterse talebini değerlendirin. Fotoğraf çekmeden de yemeği tadıp not almak, aynı derecede anlamlı bir gezi kaydı olabilir."
    ]
  },
  {
    id: "kaynak-dogrulama", category: "heritage", categoryLabel: "ARAŞTIRMA",
    title: "Bir bilgiyi ikinci kaynaktan kontrol et",
    lead: "Kısa çevrimiçi metinlerde yer, tarih veya statü hatası kolayca tekrarlanabilir; ikinci bir kaynak kontrolü bu riski azaltır.",
    paragraphs: [
      "Bir anıtın yapım tarihi veya bir ürünün tescil numarası gibi somut bir bilgiyi kullanmadan önce birincil kaynağa gidin: kurumun resmî tanıtımı, UNESCO kaydı veya Türk Patent sicil belgesi. Kaynağın hangi soruya yanıt verdiğini de kontrol edin; bir gezi blogunun verdiği ziyaret saati tescil belgesinden çıkarılamaz. Kaynağın yayımlandığı ya da güncellendiği tarihi not edin.",
      "İki kaynak çelişiyorsa, daha güncel ve yetkili kaydı tercih edin; belirsizlik sürüyorsa iddiayı daraltın veya hiç yazmayın. Arama motoru özetleri başlangıç için yararlıdır ama tüm bağlamı göstermez. Doğrudan sayfadaki ifadeyi okuyun ve önemli alıntı yerine kendi cümlelerinizle kaynak göstererek özetleyin. Bu yöntem dergiyi kesinlik görüntüsü veren yanlış bilgilerden korur."
    ]
  },
  {
    id: "gezi-sonu-notu", category: "travel", categoryLabel: "GEZİ NOTU",
    title: "Günün sonunda kısa bir kayıt tut",
    lead: "Birkaç satır not, fotoğrafta görünmeyen sesi, kokuyu ve aklınızda kalan soruyu saklar.",
    paragraphs: [
      "Gün sonunda gördüğünüz yerleri, hangi sırayla gezdiğinizi, ne kadar mola verdiğinizi ve hangi bilginin kaynağını not edin. “Güzeldi” demek yerine sizi etkileyen belirli bir ayrıntıyı yazın: suyun ışığı, taş duvarın gölgesi, müze etiketindeki dönem aralığı veya bir ustanın kullandığı araç. Bu notlar başka ziyaretçilere tavsiye verirken kendi deneyiminizi evrensel kural gibi sunmamanızı sağlar.",
      "Fotoğrafların tarihini ve konumunu saklayın, ancak özel konutların hassas adreslerini paylaşmayın. Yerel bir kişinin sözünü yayımlamak istiyorsanız iznini alın ve anlatıyı bağlamından koparmayın. Yıllar sonra notlarınıza baktığınızda neyi kesin bildiğinizi, neyi tahmin ettiğinizi ayırt edebilmek için gözlem ve yorum başlıklarını ayrı tutun."
    ]
  },
  {
    id: "gorsel-aciklama", category: "heritage", categoryLabel: "ERİŞİLEBİLİR ANLATIM",
    title: "Görseli yalnızca başlıkla bırakma",
    lead: "Bir fotoğraf açıklaması, görüntüde ne olduğunu ve hangi bağlamda kullanıldığını kısa, somut bir dille söyler.",
    paragraphs: [
      "Ekran okuyucuyla gezen kişi, dekoratif arka plan görselinin içeriğini otomatik olarak bilemez. Alternatif metin görüntünün ana konusunu ve önemli ayrıntısını anlatmalıdır: “Göl kıyısında taş kemerli bir yapı ve ağaç gölgeleri” gibi. “Güzel Urfa fotoğrafı” yeterli değildir. Görsel dekoratif amaçlıysa boş alt metin veya CSS arka planı kullanmak, tekrar eden metni azaltır.",
      "Fotoğrafın altına eklenen altyazı, yer adı, çekim bağlamı ve gerektiğinde kaynak/atıf bilgisini içerebilir. Renk üzerinden verilen tek bir bilgiye metin eşlik etmelidir. Bilgi grafiğinde ana verileri yanındaki yazılı açıklamayla da sunun. Bu yaklaşım yalnızca erişilebilirlik için değil, görsel yüklenmediğinde veya kullanıcı küçük ekranda baktığında da içeriği anlaşılır kılar."
    ]
  },
  {
    id: "katmanli-kent", category: "heritage", categoryLabel: "KENTİ OKUMAK",
    title: "Bir sokakta birden çok dönem olabilir",
    lead: "Şehir merkezinde tarihî yapı, yeni dükkân, ibadethane ve konutlar yan yana bulunabilir; tek bir dönem bütün sokağı açıklamaz.",
    paragraphs: [
      "Bir sokakta yürürken eski duvar örgüsünü, yenilenmiş cepheyi, farklı kat yüksekliklerini ve bugünkü ticari kullanımı birlikte gözlemleyin. Bir yapının eski görünmesi, her parçasının aynı dönemde yapıldığını kanıtlamaz. Zaman içinde onarım, ekleme ve işlev değişikliği olabilir. Resmî tescil kaydı veya mimarlık çalışması yoksa yapının tarihini kesinmiş gibi yazmayın.",
      "Kentsel koruma, bir binayı dondurup hayatı durdurmak anlamına gelmez; güvenli kullanım ve tarihî dokunun sürdürülmesi arasında denge gerekir. Sakinlerin evleri turistik alan değildir. Sokakta fotoğraf çekerken özel alanlara, pencere ve kapılara saygı gösterin. Eski doku ile çağdaş yaşamın yan yana oluşu, şehri yaşayan bir yer yapan unsurlardan biridir."
    ]
  },
  {
    id: "soru-sormak", category: "travel", categoryLabel: "YEREL ETKİLEŞİM",
    title: "Soruyu doğru kişiye ve doğru anda sor",
    lead: "Bir ziyaretçi olarak merak etmek değerlidir; ancak herkesin her an rehberlik yapmaya hazır olduğunu varsaymamak gerekir.",
    paragraphs: [
      "Müze çalışanına eser etiketi, esnafına ürün, tekne işletmesine tur ve alan görevlisine erişim koşulu hakkında soru sorun. Bu alanların her birinde bilgiyi en iyi verecek kişi farklıdır. Çalışan yoğun görünüyorsa uygun zamanı sorun, özel bilgi talep etmeyin ve işini bölmemeye çalışın. Bir soruya yanıt verilemiyorsa başka resmî kaynak önerisi isteyin.",
      "Sorduğunuz bilgiyi yayımlayacaksanız, kişinin adıyla alıntı yapıp yapamayacağınızı ve sözünün hangi bağlamda kullanılacağını açıkça belirtin. Yalnızca konuştu diye otomatik yayın izni oluşmaz. Bir ziyaretçinin kişisel görüşünü kurumun resmî görüşü gibi göstermeyin. Nezaket ve doğru kaynak kullanımı, kısa bir sohbetin güvenli biçimde aktarılmasına yardımcı olur."
    ]
  },
  {
    id: "ziyaretci-yukumlulugu", category: "heritage", categoryLabel: "ZİYARETÇİ SORUMLULUĞU",
    title: "Koruma görevlileriyle iş birliği yap",
    lead: "Bariyer, yönlendirme ve kapanış duyuruları ziyaretçiyi engellemek için değil; alanı, çalışanı ve insanları korumak için vardır.",
    paragraphs: [
      "Bir alanın bir bölümü kapatılmışsa sınırı aşmaya çalışmayın. Kapalı güzergâhın arkasında devam eden kazı, kırılgan zemin veya güvenlik riski olabilir. Görevliye alanın neden kapalı olduğunu ve alternatif ziyaret rotasını sorun. Fotoğraf çekmek için bariyerin üzerinden uzanmak veya kalıntı üzerine çıkmak hem size hem mirasa zarar verebilir.",
      "Gördüğünüz bir hasarı, düşen bariyeri veya yerdeki buluntuyu kendi başınıza düzeltmeye çalışmayın; görevliye bildirin. Acil güvenlik sorunu varsa yerel acil hizmetlerin yönlendirmesine uyun. Bu davranışlar küçük görünse de çok sayıda ziyaretçinin olduğu yerde koruma yükünü azaltır ve alanın uzun süre erişilebilir kalmasına katkı verir."
    ]
  },
  {
    id: "surdurulebilir-yolculuk", category: "travel", categoryLabel: "SORUMLU TURİZM",
    title: "Yerel ekonomiye ve çevreye katkı",
    lead: "Sorumlu gezi, yalnızca iz bırakmamak değil; yerel emek ve kaynaklarla kurulan ilişkiyi de bilinçli seçmektir.",
    paragraphs: [
      "Yemeği yerel işletmeden almak, el işi ürünü doğrudan ustasından sormak veya yerel rehber hizmetini araştırmak, harcamanın bölge içinde kalmasına yardımcı olabilir. Tedarik ve sahiplik bilgisi net değilse “yerel” etiketiyle yetinmeyin. İşletme çalışanlarının koşullarını ve emeğin adil biçimde karşılanıp karşılanmadığını tek başına ziyaretçi değerlendiremez; yine de sorular sormak ve şeffaf satıcıyı tercih etmek mümkündür.",
      "Tek kullanımlık ambalajı azaltmak, kendi matarası için izinli doldurma noktalarını sormak ve atığı doğru yere bırakmak küçük ama etkili seçimlerdir. Tarihî alanların çevresinde bitki, taş veya canlıları toplamayın. Araç paylaşımını yalnızca güvenlik ve ulaşım koşulları elveriyorsa planlayın. Sürdürülebilirlik iddiası bir fotoğraf etiketi değil; ziyaret boyunca verilen kararların toplamıdır."
    ]
  },
  {
    id: "yukari-mezopotamya", category: "heritage", categoryLabel: "COĞRAFYA",
    title: "Yukarı Mezopotamya'yı bir haritada düşün",
    lead: "Urfa'nın geçmişini anlamak için yalnızca bugünkü il sınırına değil, su yollarına, ovalara ve komşu yerleşimlere de bak.",
    paragraphs: [
      "Yukarı Mezopotamya adı, tarihî ve coğrafi anlatımlarda Dicle-Fırat havzasının üst kesimlerini tanımlamak için kullanılır. Bu geniş alan bugünkü ulusal sınırlarla aynı değildir; geçmişte topluluklar, ticaret ve siyasi bağlar modern harita çizgilerinden farklı biçimde ilerlemiştir. Bir müze haritasını incelerken yerleşimin su kaynaklarına, tarım alanlarına ve geçiş yollarına göre konumunu fark edin. Harita, tek başına nüfus veya dil hakkında kesin sonuç vermez.",
      "Şanlıurfa çevresindeki arkeolojik alanların birbirine yakınlığı, farklı dönemlerdeki yerleşimlerin aynı noktada olduğu anlamına gelmez. Haritada gösterilen çizgileri dönemin araştırma verisiyle birlikte okuyun. Bir çizginin tarihî yol mu, modern ulaşım mı olduğunu lejanttan kontrol edin. Coğrafyayı anlamak, bir yerin neden önemli olduğunu sezmenize yardımcı olur; fakat tarihî iddianın kaynağını ayrıca doğrulamak gerekir."
    ]
  },
  {
    id: "su-ve-yasam", category: "heritage", categoryLabel: "COĞRAFYA VE YAŞAM",
    title: "Suyun şehirdeki izini sür",
    lead: "Göl, kuyu ve nehir; kutsal anlatıların yanı sıra yerleşim, tarım ve gündelik hayatla da ilişkili olabilir.",
    paragraphs: [
      "Balıklıgöl ve Halfeti gibi duraklarda suya bakarken yalnızca manzarayı değil, çevresindeki yapıların, yolların ve buluşma alanlarının suyla ilişkisini gözlemleyin. Suyun kıyısına konumlanan yapılar, kullanım ve erişim biçimini etkiler. Ancak bugün gördüğünüz göl veya baraj kıyısı binlerce yıl önceki çevreyle aynı olmayabilir. Baraj, iklim ve kentleşme gibi değişimler su manzarasını zaman içinde dönüştürür.",
      "Yerel anlatılarda suya kutsal veya şifalı anlamlar yüklenebilir. Bu inançlara saygı göstermek, suyu kirletmemek ve ziyaret kurallarına uymakla birlikte mümkündür. Arkeolojik yorumla dinî geleneği aynı kanıt türü gibi sunmayın. Bir su alanının çevresel durumu hakkında konuşurken güncel ölçüm ve resmî çevre kaynağı arayın; tek bir ziyaret gözlemi bütün havzayı açıklamaz."
    ]
  },
  {
    id: "ova-ve-yerlesim", category: "heritage", categoryLabel: "COĞRAFYA",
    title: "Ova, tepe ve yerleşim ilişkisi",
    lead: "Bölgedeki yükseltiler, ovalar ve geçiş yolları yerleşimlerin yerini ve tarım imkânlarını anlamak için önemli bağlam sağlar.",
    paragraphs: [
      "Tek Tek Dağları ve çevresindeki açık arazi ile Harran Ovası'nın düz görünümü, yürüyüşte farklı manzara ve iklim hissi verir. Bir alanın yükselti veya konumunu anlatırken resmî haritadan yararlanın. Uzaktan görülen sırtı, haritayla karşılaştırmak topoğrafyayı anlamayı kolaylaştırır. Bu görsel gözlem, bir yerleşimin neden orada kurulduğuna dair sorular doğurur; soruların yanıtı için arkeolojik ve coğrafi kaynak gerekir.",
      "Bir vadinin veya ovanın verimli olması, tek bir tarihte tüm toplulukların aynı tarım yöntemini kullandığı anlamına gelmez. Bitki kalıntıları, hayvan kemikleri ve aletler gibi buluntular farklı ekonomik faaliyetleri gösterebilir. Müzedeki açıklama ve araştırma yayınlarıyla sahadaki manzara arasında bağlantı kurun. Böylece doğal çevreyi bir kartpostal görüntüsü olmaktan çıkarıp tarihî yaşamın parçası olarak okuyabilirsiniz."
    ]
  },
  {
    id: "donemler-arasi-fark", category: "heritage", categoryLabel: "ZAMAN VE YAPI",
    title: "Yakın duran her yapı aynı döneme ait değildir",
    lead: "Bir alanda farklı çağların izleri yan yana bulunabilir; coğrafi yakınlık kronolojik birlik anlamına gelmez.",
    paragraphs: [
      "Şehir merkezinde Osmanlı dönemi yapısı, daha eski yerleşim izi ve yakın dönem eklemesi aynı çevrede görülebilir. Aralarındaki uzaklığın az olması, birlikte inşa edildiklerini göstermez. Her yapı için ayrı tarih, işlev ve kaynak notu tutun. Müze etiketi veya tescil kaydı farklı dönem veriyorsa, anlatınızda bu ayrımı koruyun.",
      "Bir duvarın onarım çizgisi veya farklı taş rengi, ilk bakışta dönem farkı gibi görünebilir; bu durum modern restorasyonun da sonucu olabilir. Uzman incelemesi olmadan yüzeyden yapım tarihi çıkarmayın. Ziyaret alanında açıklama yoksa kurum sayfasına bakın veya görevliye sorun. Zamanı ayrı ayrı okumak, şehrin katmanlı geçmişini daha dürüst biçimde anlatır."
    ]
  },
  {
    id: "unesco-etiketi", category: "heritage", categoryLabel: "UNESCO OKURYAZARLIĞI",
    title: "UNESCO etiketi tek başına gezi kuralı değildir",
    lead: "Dünya Mirası statüsü evrensel değeri ve koruma sorumluluğunu anlatır; bilet, saat ve ziyaret izni için resmî işletme sayfasına bakılır.",
    paragraphs: [
      "UNESCO Dünya Mirası kaydı Göbeklitepe'nin evrensel değerini, tanımlanmış sınırını ve korunma çerçevesini açıklar. Ziyaretçi açısından bu statü, alanın hassasiyetini ve gelecek kuşaklara aktarılma sorumluluğunu hatırlatır. Bilet satışı, ulaşım servisi veya günlük çalışma saatleri ise UNESCO'nun genel tanımından öğrenilmez; bu bilgiler ilgili yerel kurum ve müze işletmesi tarafından yayımlanır.",
      "Harran ve Şanlıurfa'nın Geçici Liste kaydı da önemli bir başvuru belgesidir, ancak kesin Dünya Mirası kaydıyla aynı statü değildir. İki listeyi ayırmak, tanıtım metinlerinde sık görülen yanlış ifadeleri önler. Bir haber veya afişin UNESCO simgesi kullanması, bağlantılı her iddianın doğrulandığı anlamına gelmez. Kaydın doğrudan UNESCO sayfasına gidip başlığı ve statüyü kontrol edin."
    ]
  },
  {
    id: "tarih-tarihleri", category: "heritage", categoryLabel: "TARİHİ ANLAMAK",
    title: "Bir tarihi yıl, bir yapım günü değildir",
    lead: "MÖ 9600–8200 gibi geniş bir aralık; araştırma ve katman tarihlemesinin sonucudur, kesin bir takvim günü değildir.",
    paragraphs: [
      "Arkeolojik tarihlendirme, buluntunun bulunduğu tabaka ve analiz yöntemleriyle yapılır. Bir yapı uzun süre kullanılmış veya farklı aşamalarda yenilenmiş olabilir. Bu yüzden bir sayfa tarihi “MÖ 9. binyıl” diye özetlediğinde, bütün taşların aynı gün dikildiğini düşünmeyin. Kaynak aralığı ve yöntemi açıklamıyorsa daha ayrıntılı müze veya akademik sayfaya gidin.",
      "Milat öncesi tarihlerde rakam büyüdükçe zaman daha eskiye gider; tarihler arasında yüzyıllar bulunabilir. Çevrimiçi metinlerde “yaklaşık” kelimesi bazen düşürülür ve anlatı gereğinden kesinleşir. Kendi derginizde tarih aralığını kaynakta verildiği biçimde yazın, farklı ölçümlerin olabileceğini gerektiğinde belirtin. Tarihlendirme güncellenirse yazıyı da gözden geçirin."
    ]
  },
  {
    id: "sozlu-tarih-etik", category: "heritage", categoryLabel: "SÖZLÜ TARİH",
    title: "Sözlü tarih kaydında izin ve bağlam",
    lead: "Bir kişinin hatırası, toplumsal hafızaya katkı sağlar; anlatıyı kaydetmek için onay, açıklık ve özen gerekir.",
    paragraphs: [
      "Sohbeti kayda almadan önce ne amaçla kullanacağınızı, nerede yayımlanacağını ve kaydın ne kadar süre saklanacağını anlatın. Kişinin adının görünüp görünmeyeceğini sorun. “Evet” yanıtı, fotoğraf ve ses için ayrı izin gerekmeyeceği anlamına gelmez. Kişi kaydı durdurmak veya paylaşım iznini geri çekmek isterse bunu nasıl yapabileceğini açıklayın.",
      "Sözlü tarih alıntısını cümle içinden kesip anlamını değiştirmeyin. Konuşanın sözünü imla için düzenlerseniz anlamı koruyun ve bunu not edin. Özel bir acı, göç veya kayıp deneyimini sansasyonel başlığa dönüştürmeyin. Kişisel anlatı resmî tarih kaydının yerine geçmez; ancak o dönemin insanlar tarafından nasıl yaşandığına dair benzersiz bir perspektif sağlayabilir."
    ]
  },
  {
    id: "inanc-ve-mekan", category: "heritage", categoryLabel: "İNANÇ VE MEKÂN",
    title: "İnanç mekânlarını ziyaretçi gözüyle düşün",
    lead: "Bir kutsal mekânı gezerken yapının tarihiyle bugünkü ibadet işlevini birlikte gözetmek gerekir.",
    paragraphs: [
      "Balıklıgöl platosundaki cami ve çevre yapılar, tarihî mimari olmanın yanında ibadet ve ziyaret alanıdır. Girişteki yönlendirmeyi okuyun, ibadet eden kişilerin önünden geçmeyin ve fotoğraf kurallarını sorun. Giyim, ayakkabı, telefon ve ziyaret saatlerine ilişkin uygulamalar değişebilir. Ziyaretçi olarak uygun bulmadığınız bir uygulamayla karşılaşırsanız tartışmak yerine görevliye veya ilgili kuruma danışın.",
      "İnanç anlatısını aktarırken “rivayet edilir”, “ziyaretçiler bu mekânı şu anlatıyla ilişkilendirir” gibi bağlam veren ifadeler kullanın. Dinî gelenekler, toplulukların kimliği ve günlük yaşamıyla bağlantılıdır; alaycı, egzotikleştirici veya tüm insanları aynı inançta gösteren dilden kaçının. Arkeolojik tarihleme ve dinî hikâyeyi ayrı başlıklarda ele almak, her iki anlatıya da saygılı yaklaşmanızı sağlar."
    ]
  },
  {
    id: "farkli-topluluklar", category: "heritage", categoryLabel: "KÜLTÜREL ÇEŞİTLİLİK",
    title: "Şehri tek bir sesle anlatma",
    lead: "Şanlıurfa'nın kültürel geçmişi ve bugünü farklı toplulukların izlerini taşır; tek bir anlatı bütün şehri temsil etmez.",
    paragraphs: [
      "Bir kentte dil, inanç, müzik, yemek ve mahalle gelenekleri farklı aileler ve topluluklar arasında çeşitlenebilir. Bir kişiden öğrendiğiniz uygulamayı bütün kentte herkes yapıyormuş gibi yazmayın. “Bazı evlerde”, “görüştüğümüz kişi”, “bu işletmenin yorumu” gibi sınır belirten ifadeler anlatıyı daha güvenilir kılar.",
      "Bir topluluk hakkında yazarken kişinin kendi tercih ettiği adları kullanın, hassas kimlik bilgisini izinsiz yayımlamayın ve farklılıkları turistik süs gibi göstermeyin. Dilde hata yaptıysanız düzeltme talebini açıkça karşılayın. Kentin çoğulluğunu anlatmak için farklı kaynak ve seslere yer verin; tek bir fotoğrafın veya yemeğin bütün kültürü temsil ettiğini ileri sürmeyin."
    ]
  },
  {
    id: "lehce-ve-adlar", category: "heritage", categoryLabel: "DİL VE YER ADLARI",
    title: "Yerel adları dikkatle kaydet",
    lead: "Aynı mekân veya yemeğin farklı yazımı ve telaffuzu olabilir; resmî ad ile yerel söyleyişi birbirinden ayır.",
    paragraphs: [
      "Bir tabeladaki resmî ad, yerel halkın günlük konuşmada kullandığı biçimden farklı olabilir. İsimleri yazarken kurum kaydına bakın ve yerel söyleyişi aktaracaksanız bunu kimin kullandığını belirtin. Bir kelimeyi doğru telaffuz etmek için izinle tekrar sorun; kişiyi düzeltme veya gösteri amacıyla zorlamayın.",
      "Türkçe karakterlerin arama motorlarında veya harita bağlantılarında farklı kodlanması, bağlantının bozulmasına yol açabilir. Sayfa başlığında doğru yazımı kullanıp URL'de kodlanmış biçimi tercih edebilirsiniz. Bir yer adının tarihî kökeni hakkında kesin iddia kurmadan önce akademik veya resmî kaynağı bulun. Halk etimolojisini değerli bir anlatı olarak aktarın, fakat kanıtlanmış köken gibi sunmayın."
    ]
  },
  {
    id: "pazar-ve-mevsim", category: "food", categoryLabel: "PAZAR VE ÜRÜN",
    title: "Pazarın mevsimini takip et",
    lead: "Tezgahtaki ürün çeşitliliği, tarım takvimi ve günlük tedarikle birlikte değişir; her ürünü her mevsim aramak gerekmez.",
    paragraphs: [
      "Pazarda üreticiye ürünün hangi bölgede yetiştiğini, o mevsimde nasıl kullanıldığını ve nasıl saklanacağını sorun. Bir ürünün yerel çeşit olduğunu iddia ediyorsanız adını ve üretici bilgisini not edin. Mevsim dışı görünen ürünler farklı yetiştirme ve tedarik yöntemleriyle gelmiş olabilir; görünüşten yetişme yeri çıkarmayın. Etiket ve paket bilgilerini kontrol edin.",
      "Pazar alışverişinde ihtiyacınız kadar ürün almak, hem bütçeyi hem gıda israfını gözetir. Taze ürünleri günün sıcak saatlerinde uzun süre araçta bırakmayın. Yiyeceği taşımak için uygun kap kullanın ve gıda güvenliği uyarılarına uyun. Ürünün hazırlanışı hakkında yeni bir tarif öğrendiyseniz, kaynağını yazın ve tekrar yayımlamak için izin gerekip gerekmediğini sorun."
    ]
  },
  {
    id: "firin-ve-ates", category: "food", categoryLabel: "FIRIN KÜLTÜRÜ",
    title: "Fırın, yemeğin görünmeyen malzemesi",
    lead: "Taş fırının ısısı, yakıtı ve iş yoğunluğu; hamur işlerinin dokusunu en az malzeme kadar etkiler.",
    paragraphs: [
      "Bir ekmek veya lahmacun farklı fırınlarda aynı hamurla bile başka sonuç verebilir. Isının dağılımı, fırın yüzeyinin hazırlanması, pişme süresi ve ustanın ürünü çevirme becerisi dokuyu belirler. Bu nedenle tarifi yalnızca gramlara indirgemek, fırıncının yıllar içinde geliştirdiği duyusal bilgiyi görünmez kılar. İzin olduğunda hangi işaretin ürünün hazır olduğunu gösterdiğini sorun.",
      "Fırının çalışma alanı sıcak ve hareketli olabilir. Çalışanların güvenliğini ve iş akışını gözetmeden içeri yaklaşmayın; çocukları fırın ağzından uzak tutun. Fotoğraf veya video çekmeden izin alın. Yakıt ve pişirme tekniği hakkında duyduğunuz bilgiyi genelleştirmeden, konuştuğunuz işletmeye atfedin."
    ]
  },
  {
    id: "ortak-urun-tescil", category: "food", categoryLabel: "COĞRAFİ İŞARET",
    title: "Tescilli ürün ile ev tarifi arasındaki fark",
    lead: "Coğrafi işaret sicili, belirli adın üretim şartlarını tanımlar; aile tarifi ise yerel mutfak belleğinin farklı bir katmanıdır.",
    paragraphs: [
      "Türk Patent sicil belgesi tescilli ürünün coğrafi sınırını, malzemelerini, üretim yöntemini ve denetim şartlarını açıklar. Tescil logosu kullanılacaksa sicilde belirtilen kurallara uyulması gerekir. Evde aynı yemeği farklı baharatla hazırlamak o aile tarifini değersiz kılmaz; yalnızca tescilli üretimle aynı hukuki çerçeveyi taşımayabilir.",
      "Bir menü veya etikette coğrafi işaret adı gördüğünüzde ürünün hangi tescille ilişkilendirildiğini kontrol edin. Tescilli sayfada başvuru sahibi ve tarih gibi kayıtlar bulunur. Bu bilgileri paylaşırken sicili doğrudan kaynak gösterin. Bir yemeğin tek bir doğru tarifi olduğunu söylemek yerine, tescil belgesinin hangi standartları tanımladığını ve ev/işletme yorumlarının nasıl değiştiğini açıklayın."
    ]
  },
  {
    id: "tarif-yazma", category: "food", categoryLabel: "TARİF DEFTERİ",
    title: "Bir yemeği tarif defterine yaz",
    lead: "İyi bir tarif notu, ölçü kadar kıvam, ısı, bekleme süresi ve malzeme değişiminin etkisini de kaydeder.",
    paragraphs: [
      "Tarifin kaynağını, deneme tarihini ve kaç kişiye hazırlandığını yazın. “Biraz”, “yeterince” veya “göz kararı” gibi ölçüler kullanılıyorsa bunu olduğu gibi not edin ve kendi denemenizde yaklaşık miktarı ayrıca belirtin. Malzemenin türü, tazeliği ve öğütülme biçimi sonucu değiştirir. Bir ölçüyü değiştirdiyseniz sonucu ilk tarifin kesin kuralı gibi göstermeyin.",
      "Hazırlama aşamalarında hangi işaretin önemli olduğunu ekleyin: hamurun yumuşaklığı, yağın kokusu, tencerenin sesi veya fırının yüzey rengi gibi. Bu işaretler tecrübeli aşçının kararını anlatır ve tarifi daha anlaşılır kılar. Başkasının aile tarifini yayımlamadan önce izin alın. Gıda güvenliği için saklama sıcaklığı ve kalan ürünün tüketim süresi gibi konularda güvenilir resmî kaynakları kullanın."
    ]
  },
  {
    id: "cay-molasi", category: "food", categoryLabel: "MOLA",
    title: "Çay molasında sohbeti dinle",
    lead: "Bir han veya çarşıdaki kısa mola, ziyaretçinin gözünden kaçan gündelik ritmi fark etmeye yardımcı olabilir.",
    paragraphs: [
      "Çay siparişi verirken işletmenin servis biçimini ve masa düzenini izleyin; başka şehirlerde gördüğünüz uygulamayı burada beklemeyin. Bir masada uzun süre oturuyorsanız işletmenin yoğunluğunu gözetin. Sohbet etmek istiyorsanız karşı tarafın uygun zamanını sorun; esnafın mola anı veya işi olabilir. Bir kişinin bütün şehir adına konuşmasını beklemeyin.",
      "Çay içilen avlu veya kahvehane, yerel topluluğun özel alanı gibi de işleyebilir. İnsanları gizlice kaydetmeyin, siyasi/dinî görüşlerini paylaşmaya zorlamayın ve sosyal medyada konuşmayı izin almadan yayımlamayın. Mola, gezi programındaki zorunlu bir durak değil; dinlenme ve çevreyi dikkatle gözlemleme fırsatıdır."
    ]
  },
  {
    id: "gorsel-kaynagi", category: "heritage", categoryLabel: "GÖRSEL KAYNAK",
    title: "Fotoğrafın lisansını ve kredisini kontrol et",
    lead: "İnternette görünür olması bir fotoğrafın serbestçe yeniden yayımlanabileceği anlamına gelmez.",
    paragraphs: [
      "Bir görseli kullanmadan önce sahibini, yayımlandığı kaynağı ve lisans koşullarını öğrenin. Creative Commons lisansları atıf, aynı lisansla paylaşım veya ticari olmayan kullanım gibi ayrı şartlar taşıyabilir. CC0 ve kamu malı ile CC BY lisansını birbirine karıştırmayın. Fotoğrafı kırptıysanız, renk değiştirdiyseniz veya üstüne yazı eklediyseniz değişikliği belirtin.",
      "Kredi bilgisini yalnızca sayfa kaynakçasına gömmek yerine görsele yakın bir altyazı veya açık kaynak bölümü ekleyin. Yazar adı, orijinal dosya sayfası ve lisans bağlantısını birlikte verin. Fotoğrafın bulunduğu Wikimedia Commons veya stok sitesi sayfasındaki lisans bilgisini yayımlamadan önce yeniden kontrol edin; URL yönlendirmesi tek başına lisans doğrulaması değildir."
    ]
  },
  {
    id: "gorsel-baskisi", category: "travel", categoryLabel: "FOTOĞRAF",
    title: "Fotoğraf çekmek yerine bazen bak",
    lead: "Her güzel manzarayı kaydetme isteği, anı yaşama ve diğer ziyaretçilere alan bırakma fırsatını gölgeleyebilir.",
    paragraphs: [
      "Bir yerde durup birkaç dakika fotoğraf çekmeden bakmayı deneyin. Işık, ses, serinlik veya kalabalık gibi ayrıntıları fark edin. Fotoğraf sonradan hatırlamayı destekler, fakat bütün deneyimin yerini tutmaz. Kadrajı kurarken diğer ziyaretçilerin geçişini engellemeyin ve hassas yapılara yaklaşmayın. İzin verilen alanla yetinmek, görüntüyü biraz daha sınırlı kılsa da koruma açısından daha doğrudur.",
      "Fotoğraf paylaşırken konum etiketinin özel alanı veya hassas arkeolojik noktayı ifşa edip etmediğini düşünün. Kişinin mahremiyeti, özellikle çocuklarda, takipçi kazanma isteğinden daha önemlidir. Bir fotoğrafı kişiden izin alarak çektiyseniz, çevrimiçi paylaşım için ayrıca izin istemek gerekebilir. Görseli paylaşmamak da geçerli ve saygılı bir tercihtir."
    ]
  },
  {
    id: "ziyaretci-olarak-ogrenci", category: "travel", categoryLabel: "ÖĞRENME",
    title: "Geziyi küçük bir araştırmaya çevir",
    lead: "Tek bir soru seçmek, şehirde gördüğünüz nesne ve mekânları daha bağlantılı biçimde hatırlamanızı sağlar.",
    paragraphs: [
      "Örneğin “su, kentteki ziyaret ve ibadet alanlarını nasıl etkiliyor?” veya “taş yapıların avlu düzeni nasıl çalışıyor?” gibi açık bir soru belirleyin. Müze etiketi, alan panosu ve yerel anlatıdan farklı yanıtlar toplayın. Her yanıtın kaynağını not edin. Bir sonuç, yalnızca bir kişiden veya tek bir fotoğraftan çıkarılmamalıdır.",
      "Gezi sonunda sorunuzun hangi yanıtının desteklendiğini, hangisinin belirsiz kaldığını ve hangi yeni sorunun ortaya çıktığını yazın. Bu yaklaşım okul çalışması veya sunum hazırlarken araştırmayı daha sağlam kılar. Alıntı kullanıyorsanız kaynağı belirtin; kaynak metni kopyalamak yerine kendi cümlelerinizle özetleyin ve tarih bilgilerini resmi kayıttan doğrulayın."
    ]
  },
  {
    id: "ovadan-kente", category: "heritage", categoryLabel: "YERLEŞİM TARİHİ",
    title: "Kent ile ovayı birlikte oku",
    lead: "Harran Ovası'nın geniş görünümü, tarihî yerleşimin çevresindeki tarım ve ulaşım ilişkilerini düşünmek için başlangıç sağlar.",
    paragraphs: [
      "Harran Ören Yeri'nin konumunu haritada açıp çevresindeki ova, yollar ve su izleriyle birlikte inceleyin. Geniş düzlük, bir yerleşimin çevresini görmeyi kolaylaştırır; fakat bugünkü manzara geçmişteki bitki örtüsü veya su koşullarını aynen göstermez. Arkeoloji ve çevre araştırmaları farklı yöntemlerle geçmiş peyzajı yeniden kurar. Bir gezi sırasında gördüğünüz manzarayı “gözlem” olarak kaydedin, eski dönem hakkında çıkarımı kaynakla destekleyin.",
      "Ovada yürürken yerleşim kalıntısı ile tarım alanının sınırını gözleyin. Günümüz sakinlerinin üretim alanına girmeden, özel mülke saygı gösterin. Tarihî toprak üzerinde araç sürmek veya izinsiz kazı yapmak geri döndürülemez zarar verebilir. Ziyaret güzergâhı bulunuyorsa onu izleyin; alanın dışında doğa yürüyüşü planlıyorsanız yerel yol ve güvenlik bilgisi alın."
    ]
  },
  {
    id: "yazili-kayitlar", category: "heritage", categoryLabel: "TARİHÎ KAYNAK",
    title: "Bir adın eski metinde geçmesi ne gösterir?",
    lead: "Yazılı kayıtlardaki yer adları geçmişe pencere açar, ancak tek başına bugünkü kentin kesintisiz biçimde aynı kaldığını kanıtlamaz.",
    paragraphs: [
      "Harran adının eski tabletlerde geçtiğine dair bilgiyi Kültür Portalı'nın ören yeri kaydı aktarır. Böyle bir kayıt, adın belirli dönemlerde kullanıldığını anlamaya yardımcı olur. Ancak bugünkü idari sınır, nüfus, dil veya yapı düzeninin aynı şekilde devam ettiğini göstermez. Yer adları zaman içinde farklı dillerde yazılabilir, başka yerleri işaret edebilir veya yeni anlam kazanabilir.",
      "Bir tarihî isimle karşılaştığınızda kaynağın metin türünü, bulunduğu yeri ve tarihlendirme yöntemini inceleyin. Tablet, kronik, harita veya modern araştırma aynı türden belge değildir. Kaynakta yalnızca yer adının geçtiği bilgisi varsa, o kayıttan daha geniş siyasi tarih çıkarmayın. Bu yöntem şehir geçmişini zayıflatmaz; iddianın gerçekten kanıtladığı şeyi görünür kılar."
    ]
  },
  {
    id: "kaya-yaziti", category: "heritage", categoryLabel: "ARKEOLOJİ",
    title: "Kaya yazıtını kendi başına çözmeye çalışma",
    lead: "Yüzeyde görülen çizgiler yazı, işaret, doğal çatlak veya daha geç dönem müdahalesi olabilir; uzman kaydı olmadan tanım koyma.",
    paragraphs: [
      "Soğmatar ve çevresindeki kaya yüzeylerinde kabartma ve yazıtlar bulunduğu Kültür Portalı'nda belirtilir. Ziyaretçi olarak bunlara yaklaşırken yüzeye dokunmayın, tebeşir veya suyla çizgileri belirginleştirmeye çalışmayın. Yüzey ıslatmak veya ovmak koruma uzmanlarının kullanmadığı bir yöntemle zarar verebilir. Yazıtın yönünü ve bulunduğu noktayı not edip resmî açıklamaya bakın.",
      "Bir yazının hangi dilde olduğu, kim tarafından ve hangi dönemde yapıldığı; uzman epigrafi çalışması gerektirebilir. Harf benzeri şekillerden hareketle kendi çevirinizi kesin bilgi gibi sunmayın. Alan panosunda bir okuma yer alıyorsa bunu kaynağıyla birlikte aktarın. Bilinmeyen işaretleri sosyal medya paylaşımında çözülmüş gizem gibi göstermemek, arkeolojik bilgiye olan güveni korur."
    ]
  },
  {
    id: "mimari-detay", category: "heritage", categoryLabel: "MİMARİ GÖZLEM",
    title: "Avlu, eşik ve geçişleri fark et",
    lead: "Bir yapının işlevi çoğu zaman yalnızca büyük cephesinde değil; avluya geçişinde, kapı eşiğinde ve gölgeli ara mekânlarında görünür.",
    paragraphs: [
      "Gümrük Hanı gibi avlulu yapılarda girişten içeri girince ışık, gölge ve ses nasıl değişiyor, gözlemleyin. Avluya açılan kapıların sayısı, dükkânların yerleşimi ve üst kata ulaşım, binanın gündelik kullanımını anlamaya yardımcı olabilir. Fakat bugünkü işlev, yapının ilk inşa amacının aynısı olmayabilir. Dönem ve işlev hakkında konuşurken resmî envanter veya mimarlık kaynağına bakın.",
      "Tarihî mekânlarda eşikler, dar geçitler ve seviye farkları erişilebilirliği etkiler. Fotoğraf açıklamasında merdiven veya rampayı görünür kılmak, başka ziyaretçilerin plan yapmasına yardım edebilir. Geçişi kapatmadan gözlem yapın ve özel alanları kadraja almayın. Yapının kullanımına ilişkin öneri sunarken erişim bilgisinin güncel olup olmadığını ve kimin deneyimine dayandığını belirtin."
    ]
  },
  {
    id: "restore-ve-orijinal", category: "heritage", categoryLabel: "KORUMA VE ONARIM",
    title: "Onarılmış taş da tarihî hikâyenin parçası",
    lead: "Restorasyon izleri, yapının geçmişten bugüne nasıl korunduğunu ve yeniden kullanıldığını gösterir.",
    paragraphs: [
      "Bir yapıda yeni taş, dolgu harcı veya farklı renkli yüzey görmek otomatik olarak hatalı onarım anlamına gelmez. Koruma uygulamalarında yeni malzemenin eskiden ayırt edilebilir olması, ileride yapılacak araştırmaya yardımcı olabilir. Yine de bir müdahalenin uygunluğunu ziyaretçi gözlemiyle yargılamak mümkün değildir. Uygulama hakkında bilgi için koruma kurulu veya proje raporuna başvurun.",
      "Onarımdan önceki ve sonraki fotoğrafları karşılaştırırken çekim tarihi, açı ve ışık farkını hesaba katın. Bir binanın “orijinal hâli” tek ve değişmez bir görüntü olmayabilir; yapı farklı dönemlerde onarılmış veya eklemeler almış olabilir. Dergideki bir görüntüyü tarihî kanıt gibi sunacaksanız kaynak ve çekim tarihini ekleyin."
    ]
  },
  {
    id: "muzede-ritim", category: "travel", categoryLabel: "MÜZE ZİYARETİ",
    title: "Müze gezisinde tempoyu koru",
    lead: "Müzedeki her vitrini görmek zorunda değilsin; seçtiğin birkaç esere dikkat vermek daha kalıcı bir deneyim yaratabilir.",
    paragraphs: [
      "Girişte salon planını alın ve ilginizi çeken bölümleri sıraya koyun. İlk salonda her yazıyı uzun uzun okuyup enerjinizi tüketmek yerine, genel kurguyu anlayın; sonra seçtiğiniz temaya geri dönün. Oturma alanlarını ve tuvaletleri girişte not etmek uzun ziyaretlerde rahatlık sağlar. Müze yoğunluğu değişebilir; başkalarının vitrini görmesine yer bırakın.",
      "Bir eser önünde üç soru sorabilirsiniz: hangi malzemeden yapılmış, nerede bulunmuş ve müze onu hangi dönemle ilişkilendiriyor? Bu sorular nesneyi bir dekor olmaktan çıkarır. Emin olmadığınız yorumları not edin, daha sonra araştırın. Okul grubu veya aileyle geziyorsanız herkesin bir eser seçip neden ilgi çektiğini paylaşması sohbet başlatabilir."
    ]
  },
  {
    id: "eser-kopya", category: "heritage", categoryLabel: "MÜZE OKURYAZARLIĞI",
    title: "Özgün eser, replik ve canlandırmayı ayırt et",
    lead: "Müzede sergilenen nesne, özgün buluntu, kopya ya da eğitim amaçlı canlandırma olabilir; etiket bunun için önemlidir.",
    paragraphs: [
      "Sergi etiketinde “replika”, “kopya”, “canlandırma” veya “yeniden yapım” gibi ibareleri arayın. Bu terimler nesnenin öğretici veya koruyucu amaçla sunulduğunu gösterir. Fotoğrafı paylaşırken kopyayı özgün arkeolojik buluntu diye adlandırmayın. Eserin yanında açıklama yoksa görevliye sorun; yanıt alamazsanız iddiada bulunmayın.",
      "Özgün eserin müze dışına çıkarılmaması, koruma, güvenlik ve ziyaretçi erişimiyle ilgilidir. Kopya kullanılması kültürel mirasın değerini azaltmaz; nesneye güvenli biçimde bakmaya ve ölçeğini anlamaya yardımcı olabilir. Önemli olan, sergilenen nesnenin ne olduğuna ilişkin şeffaflıktır. Müze etiketi eksik veya anlaşılmazsa düzeltme önerisini kurumla paylaşabilirsiniz."
    ]
  },
  {
    id: "sokak-sesi", category: "travel", categoryLabel: "KENTİ GÖZLEMLEME",
    title: "Sokağın sesini kaydederken çevreyi gözet",
    lead: "Çarşı ve mahalle sesleri şehri tanıtır; kayıt almak için kişilerin özel konuşmalarını izinsiz kaydetmek gerekmez.",
    paragraphs: [
      "Kısa bir ambiyans kaydı almak istiyorsanız önce bulunduğunuz alanın kurallarını kontrol edin ve çevredeki kişilerin rızasını düşünün. Bir esnafla konuşmayı kaydetmek için açık izin alın. Kalabalığın ortasında mikrofon tutmak insanları rahatsız edebilir; kaydı zorlamayın. İbadet sırasında veya özel bir toplantıda ses kaydı yapmayın.",
      "Ses dosyasına yer, tarih ve kayıt koşullarını ekleyin; bireylerin adını veya yüzünü izinsiz ifşa etmeyin. Kaydı düzenlerken konuşmanın anlamını değiştirecek biçimde kesmeyin. Derginin görsel hikâyesi için ses kullanacaksanız altyazı veya kısa metin açıklaması sağlayın; işitme erişimi olmayan ziyaretçiler de içeriği takip edebilsin."
    ]
  },
  {
    id: "harita-ve-yuruyus", category: "travel", categoryLabel: "ŞEHİR MERKEZİ",
    title: "Harita ile sahadaki yolu birlikte kullan",
    lead: "Telefon haritası yön bulmayı kolaylaştırır, ancak dar sokak, kapalı geçiş veya erişilebilir kaldırım bilgisi eksik olabilir.",
    paragraphs: [
      "Yola çıkmadan çevrimdışı haritayı kaydedin, ana hedefinizi ve dönüş noktanızı belirleyin. Harita üzerindeki çizgiyi körü körüne takip etmek yerine yön levhası, saha görevlisi ve yerel öneriyi de dikkate alın. Sokak kapalı veya kalabalıksa alternatif yoldan geçin; özel alanlara kestirme diye girmeyin. Telefon şarjını korumak için ekranı sürekli açık tutmayın.",
      "Bir rota önerisini başkasına aktarırken mesafeyi ve zemini kendi deneyiminize göre açıklayın. “Kolay yürüyüş” ifadesi herkes için aynı anlamı taşımaz. Merdiven, yokuş, taş döşeme ve dinlenme noktası gibi ayrıntıları yazın. İlgili bilgi değişebileceği için ölçüm tarihini ve kullandığınız harita kaynağını belirtin."
    ]
  },
  {
    id: "aile-ve-mahremiyet", category: "travel", categoryLabel: "MAHREMİYET",
    title: "Çocukları ve aileleri görüntülemeden önce izin al",
    lead: "Kamusal alanda bulunmak, fotoğrafın çevrimiçi paylaşılmasına otomatik rıza anlamına gelmez.",
    paragraphs: [
      "Bir çocuk görünüyorsa ebeveyn veya yasal sorumlusundan açık izin alın; çocuğun kendisi rahatsızsa çekim yapmayın. Fotoğrafı hangi platformda ve ne amaçla paylaşacağınızı söyleyin. Yüzün görünmesini istemeyen biri varsa görüntüyü çekmeyin veya güvenli biçimde kadraj dışı bırakın. İbadet veya aile etkinliği gibi hassas anlarda çekim isteğini özellikle dikkatli değerlendirin.",
      "Kamuya açık alanda fotoğraf çekimi için yerel kurallar değişebilir. Müze, okul, ibadethane veya özel işletme kendi politikalarını uygulayabilir. İzin belirsizse görevliye danışın. Kişi fotoğrafı sonradan kaldırmanızı isterse talebini hızlıca değerlendirin; internette yayımlamak, kişisel mahremiyet sorumluluğunu ortadan kaldırmaz."
    ]
  },
  {
    id: "gezi-icindekiler", category: "travel", categoryLabel: "GÜNLÜK PLAN",
    title: "Günün planına boşluk bırak",
    lead: "Bir yolculukta beklenmedik mola, kalabalık veya saat değişikliği için bırakılan boşluk bütün günü kurtarabilir.",
    paragraphs: [
      "Bir programa başlangıç ve bitiş saatlerini, ulaşım payını ve yemek molasını ekleyin; ardından toplam sürenin bir bölümünü serbest bırakın. Her durağı peş peşe bağlamak küçük bir gecikmede tüm planı bozabilir. Alternatif bir kapalı mekân veya kısa rota belirlemek hava değişikliğinde yardımcı olur. Akşam dönüşünü son ana bırakmayın.",
      "Gruptaki kişi sayısı arttıkça tuvalet, bilet ve yemek molaları daha uzun sürebilir. Ziyaret sürelerini bir kişi için ölçüp bütün gruba uygulamayın. Telefon takvimine adresleri ve buluşma noktasını ekleyin. Planı paylaşırken herkesin değişiklik önerisine açık olun; en iyi rota, herkesin kendini güvende ve dahil hissettiği rotadır."
    ]
  },
  {
    id: "konaklama-secimi", category: "travel", categoryLabel: "KONAKLAMA",
    title: "Konaklama seçerken tarihi doku ve rahatlığı dengele",
    lead: "Tarihî bir binada konaklamak özel bir deneyim olabilir; odanın erişimi, ısıtma, ses ve güvenlik ayrıntılarını önceden öğren.",
    paragraphs: [
      "Rezervasyon öncesi odanın merdiven durumunu, asansörü, klima/ısıtma sistemini, banyo erişimini ve iptal koşulunu sorun. Tarihî evlerin planı modern otelden farklı olabilir; fotoğraflar bütün ayrıntıları göstermeyebilir. Gece geç giriş, bagaj bırakma ve ulaşım seçeneklerini işletmeyle doğrulayın. Erişilebilir bir oda gerekiyorsa bunu yazılı teyit edin.",
      "Tarihî yapıda konaklarken özgün taş veya ahşap yüzeylere müdahale etmeyin, avlu ve komşu evlerde gürültüyü azaltın. İşletmenin yapının tarihine dair anlattığı bilgiyi paylaşacaksanız kaynağını veya sözlü açıklama olduğunu belirtin. Bir binanın “yüzlerce yıllık” olduğu iddiasını yalnızca reklam metnine dayanarak kesin bilgi gibi kullanmayın."
    ]
  },
  {
    id: "yerel-ulasim-soru", category: "travel", categoryLabel: "ULAŞIM BİLGİSİ",
    title: "Yerel ulaşım bilgisi toplarken",
    lead: "Bir minibüsün veya servis aracının hareket saati çevrimiçi listede görünmese bile güncel sefer için işletmeden teyit alın.",
    paragraphs: [
      "Durak, yön ve sefer saatini resmî belediye veya işletme kanalından kontrol edin. Eski blog yazısı, eski harita kaydı veya başka bir yolcunun geçen yılki deneyimi bugün geçerli olmayabilir. Dönüş seferini de sormadan yola çıkmayın. Özel araç çağırıyorsanız buluşma yerini, tahmini ücreti ve ödeme yöntemini önceden netleştirin.",
      "Ulaşım tercihi bütçe, erişilebilirlik, grup büyüklüğü ve güvenlik koşullarına göre değişir. Bir seçeneği herkes için tek doğru yöntem gibi sunmayın. Servis ya da toplu taşıma kullanımıyla ilgili kendi deneyiminizi paylaşırken tarih, güzergâh ve bekleme süresini belirtin. Fiyat bilgisi veriyorsanız tarihini ekleyin; güncelliği kontrol edilemiyorsa rakamı kaldırın."
    ]
  },
  {
    id: "yerel-yemek-adi", category: "food", categoryLabel: "YEMEK ADI",
    title: "Yemek adının yöresel söyleyişini sor",
    lead: "Bir yemeğin menüdeki yazımı, evlerde duyulan söyleyiş ve sicildeki tam ad arasında küçük farklar olabilir.",
    paragraphs: [
      "Yemek adını doğru öğrenmek için işletmenin menüsünü, yerel kullanımı ve coğrafi işaret sicilini karşılaştırın. Farklı ağız ve söyleyişleri “yanlış” diye düzeltmeyin; bunlar dilin ve aile belleğinin parçasıdır. Menüdeki yazımı bir fotoğrafla yayımlarken kişisel veri veya özel notların görünmediğini kontrol edin.",
      "Sicildeki tam ürün adını tanıtım metninde kullanın; benzer bir yemeği tescilli ürün gibi göstermeyin. Bir kelimenin kökenine dair iddia kurmadan önce dilbilim veya tarih kaynağı arayın. Sözlü açıklamayı kimin verdiğini ve hangi bölgede duyduğunuzu not etmek, yerel ifadenin bağlamını korur."
    ]
  },
  {
    id: "yemek-siparisi", category: "food", categoryLabel: "RESTORAN",
    title: "Sipariş vermeden önce porsiyon ve içeriği öğren",
    lead: "Yemeğin adı porsiyon büyüklüğünü, acı düzeyini veya tabakta bulunan bütün malzemeleri göstermeyebilir.",
    paragraphs: [
      "Sipariş sırasında kişi sayısını belirtip porsiyonun paylaşmaya uygun olup olmadığını sorun. Yemek fazla gelirse paketleme seçeneği, saklama koşulu ve taşıma süresi hakkında bilgi alın. Menüde yazmayan sos, yağ veya garnitürler bulunabilir. Alerji veya beslenme tercihini siparişin başında söylemek, mutfağa hazırlık için zaman tanır.",
      "İşletme çalışanlarının yoğun olduğu saatlerde kısa ve net soru sorun. Sipariş değişikliğinin mümkün olup olmadığını teyit edin; hazırlanmaya başlanmış ürünü son anda iptal etmek zor olabilir. Hesapta servis ücreti, kişi başı ürün veya paylaşım bedeli olup olmadığını önceden öğrenin. Bu bilgiler işletmeden işletmeye değişir, bu yüzden dergide sabit fiyat verilmiyor."
    ]
  },
  {
    id: "israf-ve-porsiyon", category: "food", categoryLabel: "SÜRDÜRÜLEBİLİR SOFRA",
    title: "Porsiyonu ihtiyaca göre seç",
    lead: "Büyük sofra kültürünü deneyimlemek için gereğinden fazla yemek söylemek gerekmez; paylaşım ve ölçülü sipariş birlikte yürüyebilir.",
    paragraphs: [
      "Grubun kaç kişilik olduğunu ve kimlerin hangi yemeği tadacağını belirleyin. Birkaç yöresel lezzeti keşfetmek istiyorsanız küçük porsiyon veya ortak tabak seçeneğini işletmeye sorun. Artan yemeği taşımak için uygun kap olup olmadığını önceden öğrenin; özellikle et ve süt ürünlerinde güvenli saklama süresi önemlidir.",
      "Yemek israfının önlenmesi, yalnızca ziyaretçiye değil işletmenin maliyet ve hazırlık planına da bağlıdır. Gıda atığını azaltan işletmeleri fark edip saygıyla destekleyin. Kalan yemeği güvenli biçimde muhafaza edemeyecekseniz sırf denemek için fazla sipariş vermeyin. Bu pratik yaklaşım, yerel mutfağı daha bilinçli deneyimlemenizi sağlar."
    ]
  },
  {
    id: "yoresel-urun-ambalaj", category: "food", categoryLabel: "ÜRÜN ETİKETİ",
    title: "Ambalajlı üründe etiketi oku",
    lead: "Ürün adı, içerik, üretici ve saklama koşulu; eve götürdüğünüz yöresel yiyeceğin nasıl korunacağını anlatır.",
    paragraphs: [
      "Etikette üretici bilgisi, içerik listesi, alerjen uyarısı, parti numarası ve son tüketim tarihi bulunup bulunmadığına bakın. Açıkta satılan üründe bu bilgilerin tamamı olmayabilir; satıcıya sorup kendi kararınızı verin. Ürünü uzun süre sıcak araçta taşımak bozulmaya yol açabilir. Soğuk zincir gerekip gerekmediğini öğrenin.",
      "Bir coğrafi işaret adı veya logosu görürseniz TÜRKPATENT kaydını açıp tam ürün adı ve şartlarıyla karşılaştırın. Ürünün ambalajında yer almayan sertifika bilgisini kendi sözünüzle eklemeyin. Yiyeceği eve götürmeden önce hava yolu veya şehirler arası taşıma kurallarını kontrol edin; bazı ürünlerin taşınmasında kısıt bulunabilir."
    ]
  },
  {
    id: "not-defterini-paylas", category: "travel", categoryLabel: "DENEYİM PAYLAŞIMI",
    title: "Deneyimini başkasına yarayacak biçimde yaz",
    lead: "İyi bir gezi notu yalnızca ne kadar beğendiğini değil, ne zaman gittiğini ve bilginin nereden geldiğini de söyler.",
    paragraphs: [
      "Tavsiye yazarken tarih, hava, ziyaretçi yoğunluğu, hangi girişten geçtiğiniz ve hangi ulaşım aracını kullandığınızı belirtin. Bunlar değişebilecek bilgilerdir; okurun kendi güncel kontrolünü yapmasını sağlayın. “Herkes için kolay” yerine basamak, yol yüzeyi ve yürüme süresi gibi gözlem yazın. Bir işletmeyi tavsiye ediyorsanız ücretli iş birliği olup olmadığını açıklayın.",
      "Bir kişinin sözünü aktarıyorsanız izin isteyin ve sözün bağlamını koruyun. Kendi yorumunuzu resmî kurum bilgisi gibi sunmayın. Yanlış bilgi fark ederseniz yazıyı düzeltin ve değişikliği not edin. Böylece gezi rehberi yalnızca reklama değil, tarihli ve denetlenebilir deneyim paylaşımına dönüşür."
    ]
  },
  {
    id: "gobeklitepe-katmanlari", category: "heritage", categoryLabel: "GÖBEKLİTEPE",
    title: "Göbeklitepe'yi tek bir anıt gibi değil, katmanlar halinde oku",
    lead: "Alanda görülen yapılar uzun bir geçmişin tek görüntüsü değildir; farklı evreleri, araştırma kararlarını ve bugünkü koruma biçimini birlikte düşün.",
    paragraphs: [
      "Göbeklitepe'ye yaklaşırken önce alanın genişliğini ve topografyasını fark et. Ziyaret düzeni, yapıları koruyup insanların güvenli dolaşmasını sağlamak için oluşturulmuştur; her ziyaretçinin görebildiği bölüm, arkeolojik alanın tamamı demek değildir. UNESCO kaydı, burada MÖ 10. ve 9. binyıllara tarihlenen anıtsal yapıların bulunduğunu aktarır. Bu kadar uzun zaman aralığını zihinde canlandırmak için bugünkü patikanın kenarındaki yapı kalıntılarına, çevredeki yükseltiye ve açık araziye sırayla bak.",
      "Yapıların benzer görünmesi, aynı zamanda ya da aynı topluluk tarafından yapıldıklarını kanıtlamaz. Kazı ve belgeleme süreci, farklı yapı evrelerini bilimsel yöntemlerle ayırt etmeye çalışır. Bilgilendirme panolarındaki tarih aralıklarını okurken “yaklaşık” ifadesine dikkat et; tarihöncesi dönem için kesin gün ve yıl verilmez. Fotoğraftaki tek bir dikilitaşı tüm alanın özeti olarak görme; yerleşim düzeni ve çevresi de araştırma sorularının parçasıdır.",
      "Ziyaret sonrasında bir not yazacaksan gördüğün şeyi, kaynaktan öğrendiğini ve kendi sorunu ayrı tut. “Taşları gördüm” gözlemdir; “yapıların nasıl kullanıldığını merak ettim” sorudur; “UNESCO kaydı anıtsal yapıları ritüellerle ilişkili olarak değerlendirir” ise kaynağa dayalı bilgidir. Bu üç cümle türünü ayırmak, merakı korurken kesin olmayan yorumların gerçek gibi dolaşmasını önler."
    ]
  },
  {
    id: "t-dikilitas-gozlemi", category: "heritage", categoryLabel: "GÖBEKLİTEPE",
    title: "T biçimli dikilitaşlara ölçü ve bağlamla bak",
    lead: "Bir taşın biçimi dikkat çeker; fakat çevresindeki yerleşimi, kabartmaları ve yapının düzenini birlikte okumak daha öğreticidir.",
    paragraphs: [
      "UNESCO'nun Göbeklitepe tanımında dairesel ve dikdörtgen planlı yapılar ile T biçimli kireçtaşı dikilitaşlar öne çıkar. Alanı gezerken taşların yalnızca yüksekliğine değil, birbirlerine göre nasıl konumlandığına bak. Görüntüdeki ölçü hissi, kamera açısı ve yakınlıkla değişebilir; bu nedenle fotoğrafları gerçek boyutun kanıtı gibi kullanma. Bir yapıyı anlamak için çevresini dolaşmak, onu tek başına kadraja almaktan daha çok ipucu verir.",
      "Taş yüzeyindeki hayvan kabartmaları araştırmacıların dikkatle belgelediği buluntulardır. Hangi hayvanın betimlendiği ya da betimin hangi anlamı taşıdığı konusunda farklı yorumlar bulunabilir. Ziyaretçi olarak bir şekli tanımlarken bilgi panosunun kullandığı terimi tercih et; kendi tahminini kesin tanımla karıştırma. Kabartmanın üzerine dokunmak, iz bırakmak veya taşın önüne geçerek uzun süre kalmak hem korumaya hem diğer ziyaretçilerin görüşüne zarar verebilir.",
      "Fotoğraf çekerken farklı uzaklıklardan birkaç görüntü al: birinde taşın ayrıntısı, diğerinde yapının bütünü, bir başkasında çevreyle ilişkisi görülsün. Sonra alt yazıda hangi yapıyı nerede çektiğini, tarih bilgisini hangi kaynaktan aldığını yaz. Alan görevlilerinin belirlediği güzergâhta kal ve kısıtlı bölümlere girmeye çalışma. Arkeolojik miras, yalnızca etkileyici bir görüntü değil, yerinde korunması gereken bir araştırma alanıdır."
    ]
  },
  {
    id: "gobeklitepe-muze-eslesmesi", category: "heritage", categoryLabel: "MÜZE OKUMASI",
    title: "Alan gezisini müze ziyaretiyle tamamla",
    lead: "Açık alanda görülen yapılar ile müze içindeki buluntuları karşılaştırmak, tek bir mekânda edinilen izlenimi genişletir.",
    paragraphs: [
      "Göbeklitepe'de açık hava, arazi ve yapı düzeni öne çıkar; müzede ise nesnelerin ölçüsü, yüzeyi, korunması ve açıklaması daha yakından incelenebilir. İki deneyim birbirinin yerine geçmez. Geziyi planlarken önce alanın ve müzenin resmî ziyaret bilgilerini kontrol et; saatler, kapalı alanlar ve ulaşım seçenekleri değişebilir. Aynı gün iki noktayı görmek istiyorsan aradaki yol süresini ve mola ihtiyacını da hesaba kat.",
      "Müze etiketini okurken nesnenin bulunduğu yer, tarihlendirme yöntemi ve açıklamadaki belirsizlik ifadelerine dikkat et. “Bulunmuştur”, “tarihlenmektedir” ve “yorumlanmaktadır” aynı kesinlik düzeyini anlatmaz. Fotoğraf çekimine izin verilip verilmediğini salon görevlisine sor; flaş veya tripod kullanımı kısıtlanabilir. Bir vitrinin önünde uzun süre kalacaksan arkandaki ziyaretçilerin geçişini açık bırak.",
      "Alan ve müze arasında kendi küçük soru zincirini kur: Taşın yüzeyindeki işçilik nasıl belgelenmiş? Bir buluntunun konumu neden önem taşıyor? Koruma kararı ziyaretçinin gördüğünü nasıl etkiliyor? Bu sorulara yanıt aramak, müze ziyaretini yalnızca etiket okumaktan çıkarıp gözlem pratiğine dönüştürür. Dönüşte notlarını tarih ve kaynakla sakla; daha sonra değişen sergi düzeniyle kendi deneyimini karşılaştırabilirsin."
    ]
  },
  {
    id: "harran-evleri-yasayan-miras", category: "heritage", categoryLabel: "HARRAN",
    title: "Harran evlerini yaşayan çevresiyle birlikte anla",
    lead: "Koni biçimli kubbeler etkileyici bir siluet oluşturur; bu yapılar aynı zamanda mahalle, iklim ve gündelik yaşamla ilişkili bir mimari mirastır.",
    paragraphs: [
      "Harran'ın kümbet evlerini gezerken yalnızca dış çizgilerini fotoğraflama. Yapıların birbirine, avluya, sokağa ve çevredeki yerleşime nasıl bağlandığını gözlemle. Günümüzde ayakta duran örneklerin her biri farklı bakım, kullanım ve tanıtım koşullarına sahip olabilir; bir yapının içinin ziyarete açık olduğunu varsayma. Özel mülk veya yaşayan ev niteliğindeki bir alana girmek için mutlaka izin iste.",
      "Kültür Portalı, Harran evlerinin yaklaşık 250 yıl önce inşa edilen örneklerinden ve eski ören yerinden getirilen tuğlalardan söz eder. Bu bilgi, her evin aynı yaşta olduğunu veya bütün yapıların aynı malzemeyle yapıldığını kanıtlamaz. Alan tanıtımını okuduktan sonra ayrıntıları yerinde görmeye çalış; kubbelerin biçimi, duvarların bakımı ve restorasyon izleri hakkında uzman değilsen kesin mimari hüküm verme.",
      "Yerel halkın fotoğrafına veya evinin görüntüsüne izin almadan yer verme. Bir aile, yapı hakkında kişisel bir hikâye paylaşırsa sözlerini doğru aktarmak için neyi yayımlayabileceğini sor. Böylece mimariyi yalnızca turistik bir fon gibi kullanmaz, yaşayan çevrenin parçası olarak ele alırsın. Ziyaretçi kalabalığını, sıcaklığı ve ulaşımı da gezi gününe göre değişebilecek bilgiler olarak not et."
    ]
  },
  {
    id: "harran-gecici-liste", category: "heritage", categoryLabel: "MİRAS STATÜSÜ",
    title: "UNESCO Geçici Liste kaydını doğru ifade et",
    lead: "Geçici Liste, adaylık sürecinin parçasıdır; bir alanın Dünya Mirası Listesi'ne alındığı anlamına gelmez.",
    paragraphs: [
      "Harran ve Şanlıurfa, UNESCO Dünya Mirası Geçici Listesi'nde yer alır. Bu statüyü yazarken sayfanın başlığını ve kaydın türünü dikkatle oku. “UNESCO Dünya Mirası Listesi'nde” ile “UNESCO Dünya Mirası Geçici Listesi'nde” ifadeleri arasında önemli bir fark vardır. Başlığı kısaltmak için “UNESCO korumasında” gibi başka bir anlama gelebilecek sözler kullanma.",
      "Geçici Liste kaydı, devletin Dünya Mirası Listesi adaylığı için değerlendirmeyi düşündüğü alanları gösterir. Adaylık, değerlendirme ve listeye kabul ayrı aşamalardır; alanın değeri yalnızca listedeki statüyle ölçülmez. UNESCO kaydındaki tarih, kapsam ve gerekçeyi doğrudan kontrol et. Turistik bir broşür veya sosyal medya paylaşımı daha kısa bilgi verebilir, fakat statü hakkında son söz olarak kullanılmamalıdır.",
      "Bir gezi yazısında bu ayrımı açıklamak için kısa bir dipnot yeterlidir: “Harran ve Şanlıurfa, UNESCO Dünya Mirası Geçici Listesi'nde yer alır; bu kayıt Dünya Mirası Listesi'ne kabul anlamına gelmez.” Böylece hem alanın önemini tanıtır hem okurun yanlış bir sonuç çıkarmasını önlersin. Kaynak bağlantısını sayfa sonunda erişilebilir biçimde bırak ve bağlantı değişirse güncelle."
    ]
  },
  {
    id: "sogmatar-tanitim-ve-kazi", category: "heritage", categoryLabel: "SOĞMATAR",
    title: "Soğmatar anlatısını tanıtım metniyle sınırlama",
    lead: "Antik alanın kültürel ve dinsel geçmişi hakkında bilgi ararken resmî tanıtımı, arkeolojik çalışmayı ve kendi gözlemini ayır.",
    paragraphs: [
      "Soğmatar Antik Kenti'nin Kültür Portalı sayfası, alanın tanıtımı için başlangıç noktasıdır. Ziyaret öncesinde bu tür sayfaları okuyup isimleri ve temel bağlamı not al; sahada gördüğün yazıt, kaya yüzeyi veya yapı izini anlamlandırmak için bilginin nereden geldiğini kontrol et. Tanıtım metninde geçen terimleri bağlamından koparma ve birden fazla döneme ait izleri tek bir döneme mal etme.",
      "Bir kaya yazıtı ya da kabartma gördüğünde kendin çözmeye çalışmak yerine, varsa bilgi panosundaki açıklamayı kullan. Metin okunaklı görünse bile dil, tarih ve çeviri uzmanlık gerektirir. Görseli yakınlaştırıp kendi çevirini üretme; bunu paylaşmak yanlış bilgiyi çoğaltabilir. Resmî kaynakta yanıt bulamadığın soruyu açıkça soru olarak yaz ve akademik yayınlarda aramayı sürdür.",
      "Saha notuna tam ziyaret tarihini, hava koşulunu ve hangi bölümü gördüğünü ekle. Alanın tamamına erişemediysen bunu gizleme; bir bölümün kapalı olması, fotoğrafta görünmeyen başka izler bulunmadığı anlamına gelmez. Ziyaret güzergâhı ve koruma önlemleri değişebileceğinden güncel duyuruyu kontrol et. Kültürel miras alanında taşlara dokunmamak, yüzeye yazı kazımamak ve belirlenmiş patikadan ayrılmamak temel sorumluluktur."
    ]
  },
  {
    id: "suayb-sehri-isim", category: "heritage", categoryLabel: "ŞUAYB ANTİK KENTİ",
    title: "Şuayb Antik Kenti adını dikkatle kullan",
    lead: "Bir yerin güncel adı, arkeolojik tarihlendirmesi ve halk anlatısındaki yeri farklı bilgi katmanlarıdır.",
    paragraphs: [
      "Kültür Portalı'nda “Şuayb Antik Kenti” ve “Şuayip Şehri” biçimlerinde karşılaşabileceğin ad, alanı bulmak ve tanıtım kaydını okumak için başlangıç sağlar. Adın kullanımı tek başına belirli bir tarihî kişilikle ilgili arkeolojik kanıt oluşturmaz. Gezi notunda kaynağın kullandığı yer adını aktar; etimoloji veya tarihsel kimlik hakkında iddia kuracaksan konuya doğrudan bakan uzman yayını bul.",
      "Antik kentte yapıları gezerken taş duvar, açıklık, kapı eşiği ve sokak izlerini uzaktan ve yakından gözlemle. Bir kalıntının günlük yaşamda hangi işleve sahip olduğunu, yalnızca biçimine bakarak kesinleştirmek mümkün olmayabilir. Alanın resmî bilgi panosundaki açıklamayı oku; gördüğün unsurla yorumunu farklı cümlelerde kaydet. Bu yöntem, hem yerinde fark ettiğin ayrıntıları korur hem de bilgiye kendi varsayımını eklemeni engeller.",
      "Ziyaret alanı yaşayan çevreyle iç içeyse, özel mülk sınırlarını ve yerel kullanım biçimlerini gözet. Kişileri, evleri ya da çalışma alanlarını fotoğraflamadan önce izin iste. Yola çıkmadan güzergâhın ve erişim koşullarının güncel olup olmadığını kontrol et. Dergideki bir rota önerisi, yerel ulaşım veya profesyonel rehberlik hizmeti değildir; kendi planını resmî duyurular ve mevcut koşullara göre oluştur."
    ]
  },
  {
    id: "karahantepe-kaynak", category: "heritage", categoryLabel: "ARKEOLOJİK ALAN",
    title: "Yeni keşif haberini kalıcı bilgi gibi aktarma",
    lead: "Arkeolojik kazılarda yeni buluntu ve yorumlar duyurulabilir; haber tarihi, kazı ekibi ve bilimsel yayın bilgisi önemlidir.",
    paragraphs: [
      "Şanlıurfa çevresindeki arkeolojik alanlar hakkında yeni bir keşif haberi gördüğünde önce duyurunun tarihine bak. Kazı başkanlığı, müze, üniversite veya ilgili bakanlık gibi kaynağın kim olduğunu belirle. Bir basın açıklaması, bilimsel makalenin yerini tutmayabilir; haberlerde başlık ilgiyi artırmak için buluntunun önemini geniş yorumlayabilir. Duyurunun dayandığı makale, rapor ya da kurum açıklamasına ulaşmaya çalış.",
      "Bir buluntuya “dünyanın en eski örneği” gibi niteleme eklenmişse karşılaştırmanın nasıl yapıldığını ve hangi ölçüte dayandığını araştır. Tarihlendirme, bağlam ve benzer örneklerin durumu birlikte değerlendirilir. Buluntunun ilk duyurusu ile sonraki bilimsel değerlendirme farklılaşabilir. Bu nedenle yazına yayın yılı ve erişim tarihi ekle; daha yeni çalışma ortaya çıktığında metni düzeltmeye açık ol.",
      "Kazı alanlarının her zaman ziyarete açık veya her bölümünün görülebilir olduğunu varsayma. Alana erişim izni, güzergâh ve koruma çalışmaları kurallara bağlıdır. Ziyaretçi olarak arkeolojik buluntuya dokunma, yerinden oynatma ya da koordinatını hassasiyet gözetmeden yayma. Araştırma ve koruma ekiplerinin çalışmalarına saygılı davran; merakını resmî bilgilendirme ve yayımlanmış araştırmalar üzerinden besle."
    ]
  },
  {
    id: "balikligol-yasam-alani", category: "travel", categoryLabel: "ŞEHİR MERKEZİ",
    title: "Balıklıgöl'ü yaşayan bir ortak alan olarak ziyaret et",
    lead: "Tarihî çevre, ziyaret rotasının yanı sıra ibadet, dinlenme ve günlük kent yaşamının da parçasıdır.",
    paragraphs: [
      "Balıklıgöl çevresinde yürürken alanın farklı ziyaretçi grupları için taşıdığı anlamı fark etmeye çalış. Bazı kişiler burada ibadet eder, bazıları ailesiyle vakit geçirir, bazıları tarihî yapıları inceler. Bu deneyimlerin hiçbiri diğerini geçersiz kılmaz. Fotoğraf için uygun bir açı ararken insanların ibadetini, yüzünü ya da özel anını izinsiz kadraja alma. İzin istemek veya insan görünmeyen bir açı seçmek hem nazik hem güvenli bir yaklaşımdır.",
      "Çevredeki cami ve diğer yapıları ziyaret ediyorsan giriş kurallarını yerinde kontrol et. İbadet saatlerinde ziyaretçi alanı veya fotoğraf kullanımı değişebilir. Görevlinin yönlendirmesine uy, sessizliğe dikkat et ve ibadet eden kişilerin önünden geçmemeye çalış. Tarihî yapının özellikleri hakkında bilgi ararken Kültür Portalı ya da ilgili kurumun sayfasından yararlan; kişisel izlenimini tarihî kanıt gibi sunma.",
      "Kalabalık saatlerde yürüyüş rotasını yavaşlatmak, aile ve çocuklarla daha rahat dolaşmayı sağlar. Oturma alanlarını, gölgeyi ve su ihtiyacını önceden düşün. Atık bırakma, hayvanları rahatsız etme veya suya yabancı madde atma gibi davranışlardan kaçın. Buranın korunması yalnızca resmî kurumların değil, her ziyaretçinin özenine bağlıdır; görsel paylaşırken konum ve kuralları da açıklamak, bu özeni başkalarına aktarabilir."
    ]
  },
  {
    id: "urfa-carsi-esnaf", category: "travel", categoryLabel: "ÇARŞI KÜLTÜRÜ",
    title: "Çarşıda fotoğraf makinesi kadar iletişimi de kullan",
    lead: "Tarihî çarşı, ticaretin sürdüğü bir çalışma alanıdır; fotoğraf ve sohbet için esnafın izni belirleyicidir.",
    paragraphs: [
      "Bir dükkâna veya atölyeye girdiğinde önce alışveriş yapma niyetini ve fotoğraf çekme isteğini açıkça söyle. Esnafın yoğun olduğu saatte uzun çekim yapmak, ürünleri izinsiz düzenlemek ya da çalışanı kadraja almak uygun değildir. İzin verilmezse kararına saygı göster; çarşıyı fotoğrafsız da deneyimleyebilirsin. Bir ürünün yapımını görüntülemek istiyorsan, hangi aşamaların kayda alınabileceğini ayrıca sor.",
      "Usta bir işi anlatırken hangi bilgilerin yayımlanmasını istediğini ve adını kullanıp kullanamayacağını teyit et. Kısa bir sohbeti röportaj gibi yayımlamadan önce alıntıyı kontrol etmesi için kişiye göster. Ürün fiyatı veya çalışma saati gibi çabuk değişen bilgileri tarihli yaz; başka bir ziyaretçiye sürekli geçerli tavsiye gibi sunma. İşletme tavsiyesi veya ücretli tanıtım varsa bunu açıkça belirt.",
      "Çarşıda dolaşırken kapı eşiğini, yük taşıyan çalışanları ve diğer müşterilerin geçişini açık bırak. Fiyat konuşması, pazarlık ve alışveriş geleneği kişiden kişiye farklılaşabilir; bunu bir yöre halkının tamamına mal etme. Küçük bir alışveriş yapmadan önce ürünün malzemesini, üretim yerini ve bakımını öğren. El emeğini takdir etmek, yalnızca görüntü almak değil, emeğin sahibini tanımakla başlar."
    ]
  },
  {
    id: "yaratici-cerceve", category: "heritage", categoryLabel: "MİMARİ GÖZLEM",
    title: "Fotoğraf çerçevesiyle yapının ölçeğini anlat",
    lead: "Görsel kompozisyon, taşın dokusunu gösterebilir; fakat tarihi ve boyutu doğru aktarmak için alt yazı ve bağlam da gerekir.",
    paragraphs: [
      "Bir tarihî yapıyı fotoğraflarken geniş açıyla çevresi, orta ölçekte cephe düzeni, yakın planda malzeme ayrıntısı gibi farklı kadrajlar dene. Görüntünün neresinde durduğunu not et; perspektif ve lens, yapıyı olduğundan büyük ya da küçük gösterebilir. Kişi ölçeği vermek için kadraja insan eklemek istiyorsan rızasını al ve ziyaretçi akışını engelleme. Tripod, flaş veya drone kullanımını serbest kabul etme; alan kurallarını kontrol et.",
      "Fotoğrafı düzenlerken renk ve kontrastı aşırı değiştirmek, taşın gerçek tonuna ilişkin yanlış izlenim yaratabilir. Görselin altına hangi yapıyı, hangi yönden ve ne zaman çektiğini yaz. Telif durumunu ve fotoğrafçının adını koru; başkasına ait görseli kaynak göstermeden kullanma. İnternetten bulduğun bir fotoğrafın tekrar yayımlanabilir olduğunu varsayma; lisansını ve kullanım koşullarını kontrol et.",
      "Bir fotoğrafı bilgilendirici kılmak için görüntü açıklaması ekle: “Taş duvarda farklı boyutlu bloklar ve kemerli bir açıklık görülüyor” gibi gözlemlenebilir ayrıntılar yaz. “Bu yapı kesin şu döneme aittir” türü tarih yorumu için ayrı, güvenilir kaynak gerekir. Ekran okuyucu kullananlar için alternatif metin de aynı temel bilgiyi kısa ve tarafsız biçimde aktarabilir. Böylece fotoğraf hem erişilebilir hem de bağlamı korunmuş olur."
    ]
  },
  {
    id: "tarihi-yapida-restorasyon", category: "heritage", categoryLabel: "KORUMA",
    title: "Restorasyon izini hasar sanmadan önce bilgi al",
    lead: "Eski ve yeni malzeme aynı yapıda yan yana bulunabilir; tek bir görselden onarımın tarihi veya niteliği çıkarılamaz.",
    paragraphs: [
      "Tarihî bir yapıda farklı renk, doku veya taş ölçüsü gördüğünde önce bunu gözlem olarak kaydet. Bu fark, restorasyon, önceki onarım, malzemenin doğal değişimi veya ışık koşulundan kaynaklanabilir. Yapının bakımını yapan ekip ya da resmî bilgi panosu açıklama sunuyorsa ona başvur. Uzman değilsen restorasyonun başarılı ya da hatalı olduğuna dair kesin hüküm vermek yerine, hangi ayrıntının soru doğurduğunu tarif et.",
      "Restorasyon çalışması yürütülen bölümlere girmek, iskeleye yaklaşmak veya bariyeri aşmak tehlikelidir ve koruma kurallarını ihlal edebilir. Ziyaretçi güzergâhına bağlı kal, işçileri çalışırken izinsiz görüntüleme ve güvenlik levhalarına uy. Bir çalışma nedeniyle alanın bir bölümü kapalıysa bu bilgiyi güncel tarih ve resmî duyuruyla birlikte paylaş; eski fotoğrafın bugünkü durumu temsil etmediğini belirt.",
      "Bir onarım hakkında yazı hazırlıyorsan proje belgesi, koruma kurulu kararı, kurum duyurusu ve uzman değerlendirmesi gibi kaynaklar ara. Her belge farklı bir soruya yanıt verir; bir haber başlığı tüm süreci açıklamayabilir. Yapının önceki fotoğraflarıyla bugünkü hâlini karşılaştırmak faydalı olabilir, ancak görüntü açısı ve mevsimin farklılığını hesaba kat. Dikkatli anlatım, mirasa duyulan ilgiyi kanıtı olmayan suçlamalardan ayırır."
    ]
  },
  {
    id: "yoresel-urun-sorgulama", category: "food", categoryLabel: "COĞRAFİ İŞARET",
    title: "Coğrafi işaret adını etikette doğrula",
    lead: "Yöresel bir ürünün tanınmış olmasıyla resmî tescile sahip olması farklıdır; ad ve ürün kapsamı sicilden kontrol edilir.",
    paragraphs: [
      "Coğrafi işaret bilgisini araştırırken Türk Patent ve Marka Kurumu'nun sicilinde ürünün tam adını bul. Tescil belgesinde ürünün türü, ayırt edici özellikleri, coğrafi sınırı ve üretim koşulları bulunabilir. Bir işletmenin tabelasında yöresel bir ad yazması, orada satılan her ürünün otomatik olarak tescil şartlarını karşıladığını kanıtlamaz. Sicil belgesinin kapsamını okuyup pazarlama ifadesiyle resmî kaydı ayır.",
      "Bir ürünü tanıtırken tescil numarasını veya belgeyi paylaşıyorsan, bağlantının güncel ve doğru ürüne ait olduğunu kontrol et. Benzer adları birbirine karıştırma; şehrin mutfak geleneği, tek bir tescilli üründen çok daha geniştir. Tescil kaydı, ürünün kalitesini her porsiyonda garanti eden restoran puanı da değildir. Bu ayrımı nazikçe anlatmak, hem üreticiyi hem okuru yanlış beklentiden korur.",
      "Ürün satın alırken satıcıya üretim yeri, kullanılan malzeme ve saklama koşullarını sor. Ambalajlı üründe üretici, içerik ve alerjen bilgisini oku. Tescil logosu görünüyorsa ürün ve işletme için kullanım hakkı koşullarının nasıl uygulandığını araştır. Bir fotoğraf paylaşırken etiket ve işletme adını izinsiz ya da yanıltıcı biçimde değiştirme. Yerel ürünün hikâyesi, doğru isim ve izlenebilir bilgiyle daha güçlü anlatılır."
    ]
  },
  {
    id: "isot-aroma-notu", category: "food", categoryLabel: "İSOT",
    title: "İsotu yalnızca acılık derecesiyle tarif etme",
    lead: "Renk, koku, yağlılık hissi ve yemeğe eklenme biçimi, isot deneyiminin acı kadar önemli parçalarıdır.",
    paragraphs: [
      "İsot hakkında not tutarken “çok acı” ya da “az acı” demenin ötesine geç. Ürünün rengi, kokusu, taneli ya da ince oluşu, hangi yemekte kullanıldığı ve sofraya nasıl getirildiği hakkında gözlem yaz. Satıcıdan ürünün nasıl saklandığını ve hangi yemeklerle eşleştirildiğini öğrenebilirsin. Bu bilgiler işletmeden ve üreticiden üreticiye değişebilir; tek bir deneyimi bütün şehir için geçerli tarif gibi sunma.",
      "Acıya hassasiyet, kişisel sağlık ve alışkanlıkla ilgilidir. Birine acı miktarını sormak veya siparişte daha hafif seçenek istemek doğaldır; bunu yerel mutfağa saygısızlık gibi göstermemek gerekir. Alerji veya özel beslenme gereksinimi olan kişiler içeriği doğrudan işletmeye teyit etmelidir. Dergide verilen genel tarif notu, kişisel alerjen kontrolünün yerini tutmaz.",
      "Bir isot ürününü eve götürüyorsan ambalaj, içerik, üretici ve saklama bilgisini kontrol et. Güneş ve nem, ürünün niteliğini etkileyebilir; taşıma süresi uzunsa satıcıdan öneri al. Açıkta satılan üründe etiket yoksa alerjen ve üretim koşullarını öğrenmek daha zor olabilir. Ürünün görüntüsünü fotoğraflarken üreticinin iznini al, markayı doğru yaz ve başkasının ürün fotoğrafını kaynak göstermeden kullanma."
    ]
  },
  {
    id: "mangal-ustaligi", category: "food", categoryLabel: "IZGARA KÜLTÜRÜ",
    title: "Kebap anlatısında ustalığı görünür kıl",
    lead: "Kebap yalnızca malzeme listesi değildir; hazırlama, ateş yönetimi, servis ve ustanın deneyimi de sofranın parçasıdır.",
    paragraphs: [
      "Bir kebabı tanıtırken kullanılan et türü, sebze, baharat veya pişirme tekniğini ancak güvenilir kaynak ya da işletme açıklamasıyla yaz. Her lokantanın reçetesi ve porsiyonu aynı olmayabilir. Mutfakta hazırlık görüntüsü çekmeden önce izin iste; iş akışını kesmek, hijyen alanına girmek veya çalışanı izinsiz kaydetmek uygun değildir. Ustanın verdiği bilgiyi yayımlarken adını ve işletmesini doğru yazıp alıntının bağlamını koru.",
      "Ateşin ve pişirme süresinin yemeğin dokusuna etkisini gözlemleyebilirsin; fakat tek bir tabaktan yola çıkarak yöresel tarifin değişmez kuralını ilan etme. Menüde kullanılan ad ile tescil sicilindeki adı karşılaştır. Eğer ürün coğrafi işaretli olarak tanıtılıyorsa ilgili belgenin hangi özellikleri tarif ettiğini okuyup tescil kapsamını açıkça belirt. Bu, bütün işletmelerin aynı malzeme ve tekniği kullandığı iddiasını önler.",
      "Yemek fotoğrafında tabağın ışığını ve malzeme ayrıntısını gösterirken işletme çalışanlarının yüzünü veya diğer müşterilerin özel anını kadraja alma. Yemeğin yanında ekmek, salata ya da sos sunuluyorsa bunu fotoğraf alt yazısında tanımla; ürüne dahil olmayan bir şeyi ana tarifin parçası gibi göstermemeye dikkat et. Fiyat belirteceksen tarih ekle ve bilginin kısa sürede değişebileceğini yaz."
    ]
  },
  {
    id: "sofra-sozlugu", category: "food", categoryLabel: "YÖRESEL SÖZLÜK",
    title: "Mutfak terimlerini duyduğun bağlamda kaydet",
    lead: "Yemek adları, yerel söyleyiş ve aile alışkanlıkları arasında değişebilir; terimi düzeltmek yerine kimden ve nerede duyduğunu not et.",
    paragraphs: [
      "Bir ürün veya yemek adını duyduğunda önce konuşanın kullandığı biçimi sor. Sözcüğün farklı ilçede, ailede veya işletmede başka karşılığı olabilir. Yerel ağızları tek bir “doğru yazıma” indirgemek, dildeki çeşitliliği görünmez kılar. Dergide standart yazımı kullanırken, gerekirse yerel söyleyişi açıklama içinde belirt ve bunu kimin aktardığını izin alarak kaydet.",
      "Bir yemeğin adının kökeni hakkında ilginç bir hikâye duyarsan, bu anlatıyı sözlü tarih olarak işaretle. Etimoloji iddiası için dilbilimsel kaynak gerekir; aileden aktarılan açıklama değerli olsa da tek başına sözcüğün tarihini kanıtlamayabilir. Röportaj kaydı alacaksan kişiye kayıt ve yayın amacı hakkında önceden bilgi ver, rızasını al ve alıntıyı yayımlamadan önce teyit ettir.",
      "Bir tarifte ölçüler “bir tutam”, “göz kararı” veya belirli bir kap adıyla verilebilir. Bu ifadeyi otomatik olarak grama çevirmek, ustanın tarifini doğru aktarmayabilir. İki versiyon varsa hangisinin kimden geldiğini ayrı yaz. Tarifi evde denemek isteyenler için yaklaşık miktar sunuyorsan bunun kendi denemen olduğunu belirt. Böylece kaynak, deneyim ve uyarlama aynı paragrafta birbirine karışmaz."
    ]
  },
  {
    id: "aile-tarifi-kaydi", category: "food", categoryLabel: "SÖZLÜ TARİH",
    title: "Aile tarifini kaydederken izni ve ayrıntıyı unutma",
    lead: "Ev mutfağından aktarılan bilgi, ölçüden çok gözlem ve deneyim içerebilir; kaydın sahibi ve kullanımı açık olmalı.",
    paragraphs: [
      "Bir aile büyüğünden tarif öğrenirken yemeğin hangi günlerde veya hangi toplulukta hazırlandığını sor. Tarifin kişisel mi, aile geleneği mi, yoksa daha geniş bir yöre pratiği olarak mı anlatıldığını netleştir. “Bütün Urfa'da böyle yapılır” gibi kapsamlı bir sonuca tek bir görüşmeden varma. Konuşanın izniyle adı ve anlatım biçimini kaydet; anonim kalmak istiyorsa bu tercihe uy.",
      "Tarifin yapımını kayda alırken malzeme miktarı, hazırlık süresi, ateşin gücü ve kıvam gibi ayrıntıları sor; her şey sayısal olmayabilir. Evde denediğin uyarlamayı orijinal anlatıdan ayrı tut. Bir malzemeyi değiştirdiysen bunu not et; sonuç farklı çıktığında tarifi veren kişiyi hatalı göstermemek için bu ayrım önemlidir. Alerjen ve çiğ gıda güvenliği bilgisini de ayrıca ekle.",
      "Fotoğraf veya ses kaydını çevrimiçi paylaşmadan önce kullanım iznini yeniden teyit et. Aile içi bir anı, halka açık yayıma otomatik olarak onay verilmiş sayılmaz. Kayıt dosyasını güvenli biçimde sakla, kaynak sahibini metinde belirt ve düzeltme talebine açık ol. Böylece sözlü mutfak mirası yalnızca içerik üretmek için kullanılmaz; anlatan kişinin emeği ve mahremiyeti de korunur."
    ]
  },
  {
    id: "yemek-alerjen-sorusu", category: "food", categoryLabel: "GÜVENLİ SOFRA",
    title: "Alerjen sorusunu siparişten önce açıkça sor",
    lead: "Yemeğin adı, içindeki bütün malzemeleri göstermeyebilir; çapraz temas olasılığını da işletmeyle konuş.",
    paragraphs: [
      "Alerjisi veya ciddi gıda hassasiyeti olan kişiler menü tanımını yeterli kabul etmemeli. İşletmeye hangi bileşenlerden kaçınılması gerektiğini net biçimde söyle ve yemeğin içeriğini sor. Hazırlık yüzeyi, yağ, baharat karışımı ve ortak mutfak ekipmanı nedeniyle çapraz temas riski olabilir. İşletme bu konuda kesin bilgi veremiyorsa kendi güvenliğin için sipariş vermemeyi tercih edebilirsin.",
      "Dergideki tarif anlatıları genel kültür içindir; klinik tavsiye veya kişiye özel alerjen garantisi sunmaz. Bir yemek için “alerjensiz” ya da “herkes yiyebilir” ifadesini kullanma; malzeme ve hazırlama koşulları değişebilir. Ürün ambalajı varsa içerik ve uyarı etiketini oku. Şüphe durumunda sağlık uzmanının önerisini izle ve acil durum planını yanında bulundur.",
      "Sipariş verirken çalışanı suçlayıcı değil, kısa ve anlaşılır bir dille bilgilendir. İçerik konusunda yanıt alamazsan başka bir seçenek istemek doğaldır. Grupta bir kişinin alerjisi varsa ortak tabak, aynı servis kaşığı ve masa paylaşımının oluşturabileceği riskleri düşün. Bu özen, yerel mutfağı daha rahat deneyimlemeye ve birlikte sofraya oturan herkesin ihtiyacını gözetmeye yardımcı olur."
    ]
  },
  {
    id: "vejetaryen-yerel-sofra", category: "food", categoryLabel: "BESLENME TERCİHİ",
    title: "Vejetaryen seçenekleri varsaymak yerine teyit et",
    lead: "Yemeğin adı veya görünüşü, et suyu, hayvansal yağ ve sos içeriğini her zaman açıklamaz.",
    paragraphs: [
      "Vejetaryen veya vegan besleniyorsan sipariş öncesinde yemeğin hazırlanışını sor. Sebze ağırlıklı görünen bir yemekte et suyu, hayvansal yağ, yoğurt veya tereyağı bulunabilir. Sos ve garnitürler de içeriği değiştirebilir. İşletmeye hangi malzemeleri tüketmediğini net biçimde söyle ve aynı ekipman kullanımı konusunda endişen varsa ayrıca teyit al.",
      "Bir yemeği “vejetaryen” diye tanıtmak için yalnızca menüdeki adına bakma. Ürünün tescil belgesindeki içerik, belirli bir işletmenin o günkü hazırlama biçimiyle aynı olmayabilir. Genel mutfak kültürünü anlatırken varyasyonlara yer ver. Her işletmenin değişiklik yapabileceğini ve istenen uyarlamanın mümkün olmayabileceğini açıkça yaz.",
      "Grup halinde yemek yerken farklı beslenme tercihlerine saygılı ortak sipariş kur. Paylaşılan tabakta ayrı servis kaşığı istemek, içeriği karıştırmadan tadımlık paylaşmayı kolaylaştırabilir. İşletmenin hazırlık kapasitesi sınırlıysa bunu kişisel saygısızlık gibi yorumlama; uygun seçenek bulunmaması mümkündür. Ziyaret öncesinde menüye göz atmak ve alternatif plan hazırlamak, masada acele karar vermeyi önler."
    ]
  },
  {
    id: "tatli-ve-ikram", category: "food", categoryLabel: "SOFRA ADABI",
    title: "İkramı ve sofra adabını evrensel kural gibi anlatma",
    lead: "Misafirlik, kahve ve tatlı etrafındaki alışkanlıklar aileye, kişiye ve ortama göre değişebilir.",
    paragraphs: [
      "Bir ev veya işletmede ikramla karşılaştığında ev sahibinin yönlendirmesini izle. İkramı kabul etmek ya da nazikçe reddetmek kişisel tercihtir; herkesin aynı davranması gerektiğini söyleme. Bir geleneği anlatırken nerede, kimden ve hangi tarihte duyduğunu belirt. Tek bir aile deneyimini bütün şehrin değişmez sofra kuralı gibi sunmak, kültürel çeşitliliği daraltır.",
      "Tatlı veya kahvenin sunuluşunu fotoğraflamak istiyorsan, özellikle ev ortamında önce izin al. Masadaki kişiler, özel konuşmalar veya kişisel eşyalar görüntüye girebilir. Bir kişinin kültürel pratiğini ilginç bir gösteri gibi kadraja almak yerine, neyin paylaşılmasını istediğini sor. Röportajı yazıya dökeceksen alıntının anlamını koru ve kişiye adının yayımlanıp yayımlanmayacağını teyit et.",
      "Menüde yer alan ürünlerin içeriği işletmeye göre değişebilir. Süt, kuruyemiş, şerbet veya başka alerjenleri sipariş öncesinde öğren; geleneksel tarifin tek bir standart porsiyonu olduğunu varsayma. Fiyat ve servis bilgileri de zamanla değişir. Bir deneyimi öneri olarak paylaşırken ziyaret tarihini ekle ve okurun güncel menüyü yerinde kontrol etmesi gerektiğini hatırlat."
    ]
  },
  {
    id: "yaratici-pazar-alisverisi", category: "travel", categoryLabel: "YEREL ALIŞVERİŞ",
    title: "Pazarda alışveriş yaparken emeğe ve ölçüye dikkat et",
    lead: "Pazar, günlük ticaretin ve üretici emeğinin sürdüğü bir alandır; ziyaretçi olarak alışverişi ve fotoğrafı özenle yap.",
    paragraphs: [
      "Bir ürünü satın almadan önce miktar, fiyat ve ürünün nereden geldiğini sor. Mevsim dışı görünen bir ürünün üretim yeri farklı olabilir; yerel olduğu varsayımına dayanma. Pazarlık usulü satıcıya ve ürüne göre değişir. Ürünü eline almadan, tezgâhı dağıtmadan ve diğer müşterilerin yolunu kapatmadan incele. Küçük üreticiyi tanıtmak istiyorsan, adı ve işletme bilgisiyle birlikte paylaşım izni al.",
      "Pazarda çalışanların ve müşterilerin yüzleri kolayca fotoğrafa girebilir. Yakın çekim yapmadan önce kişiye sor; rıza vermemesi halinde kamerayı indir. Çocukların görüntüsünü veli izni olmadan yayımlama. Ses kaydı veya röportaj için de ne amaçla kaydedileceğini ve nerede paylaşılacağını açıkla. Bir konuşmayı gizlice kayda almak, güven ilişkisini zedeler.",
      "Satın aldığın gıdanın taşınma ve saklama koşulunu öğren. Sıcak havada uzun süre araçta kalacak ürünleri planına göre seç. Tek kullanımlık ambalajı azaltmak için kendi çantanı taşıyabilirsin; ancak gıda temasına uygun olmayan bir kap kullanma. Pazarı yalnızca renkli bir fotoğraf fonu değil, çalışma ve geçim alanı olarak görmek ziyaret deneyimini daha saygılı kılar."
    ]
  },
  {
    id: "yerel-ulasim-soru", category: "travel", categoryLabel: "ULAŞIM",
    title: "Ulaşım planını güncel bilgi ve yedekle kur",
    lead: "Sefer saati, durak ve yol koşulları değişebilir; internet arama sonucundaki eski bir paylaşımı tek kaynak kabul etme.",
    paragraphs: [
      "Bir ören yerine veya ilçe merkezine gitmeden önce resmî ulaşım duyurusunu ve harita üzerindeki güncel yolu kontrol et. Toplu taşıma seferleri, tur hizmeti ve özel araçla erişim farklı koşullara bağlı olabilir. Çevrimiçi haritadaki tahmini süre; durak, trafik, mevsim ve yaya temposunu her zaman hesaba katmaz. Araç kiralama, taksi ya da grup taşıması seçeneklerini planlarken yetkili işletme ve güncel ücret bilgisi için doğrudan teyit al.",
      "Gidiş kadar dönüşü de düşün. Son sefer saatini, telefon şarjını, buluşma noktasını ve acil iletişim yöntemini önceden belirle. Kırsal veya arkeolojik alanlarda mobil kapsama, gölge ve su olanağı kent merkezinden farklı olabilir. Hava şartları beklenmedik biçimde değişirse rota kısaltmaya hazır ol; daha fazla durak görmek uğruna güvenliği riske atma.",
      "Bir ulaşım deneyimini başkalarına aktarırken tarih, kalkış noktası, taşıma türü ve gördüğün değişkenleri belirt. “Her gün bu saat var” gibi zamansız bir iddia yerine “ziyaret günümde şu duyuruyu gördüm” diye yaz. Ücret, çalışma saati veya sürücü iletişim bilgisini ilgili kişinin izni olmadan yayımlama. Rehber niteliğindeki bu dergi resmî sefer çizelgesi değildir; yolculuk öncesi teyit gerekir."
    ]
  },
  {
    id: "sicak-havada-gezi", category: "travel", categoryLabel: "MEVSİMSEL PLAN",
    title: "Sıcak günlerde gezi temposunu düşür",
    lead: "Açık alanda güneş, gölge ve suya erişim; ziyaret deneyimini ve günlük planın gerçekçiliğini etkiler.",
    paragraphs: [
      "Şanlıurfa çevresindeki açık alanlarda mevsim ve günün saati geziyi etkileyebilir. Ziyaret gününün hava tahminini kontrol et, güneşten korunma ve su planı yap. Gölge azsa öğle saatlerine çok uzun yürüyüş yerleştirmemek rahatlık sağlayabilir. Her yaştan ziyaretçinin ihtiyacı farklıdır; sıcaklık veya yorgunluk hissedildiğinde mola verip güzergâhı kısaltmak normaldir.",
      "Şapka, rahat ayakkabı, su ve güneşten korunma ürünü gibi temel eşyalar yardımcı olabilir; ancak bunlar sağlık tavsiyesi değildir. Kişisel sağlık durumu veya ilaç kullanımı olanlar kendi uzmanlarının önerisini izlemelidir. Alan içinde su, tuvalet, oturma yeri veya gölge bulunduğunu varsayma; resmî ziyaret bilgisinden önceden kontrol et. Görevli uyarısı ve kapatma kararı varsa ona uy.",
      "Gezi notunu paylaşırken hava koşulunu ve ziyaret saatini ekle. “Rahat gezilir” gibi tek cümlelik tavsiye, sıcaklığa hassas bir ziyaretçi için yeterli bilgi olmayabilir. Gözlemlediğin basamak, eğim ve dinlenme fırsatlarını tarif et; herkes için erişilebilirlik hakkında genelleme yapma. Böylece bir sonraki ziyaretçi kendi koşullarına uygun karar verebilir."
    ]
  },
  {
    id: "erisilebilirlik-saha-notu", category: "travel", categoryLabel: "ERİŞİLEBİLİR GEZİ",
    title: "Erişilebilirlik bilgisini gözlenebilir ayrıntıyla yaz",
    lead: "“Engelsiz” gibi genel bir sıfat yerine yüzey, basamak, eğim ve dinlenme alanı gibi somut koşulları anlat.",
    paragraphs: [
      "Bir gezi alanını erişilebilirlik açısından tanıtırken kişisel izlenim yerine gözlenebilir ayrıntı ver. Girişte basamak olup olmadığını, yol yüzeyinin sert mi gevşek mi olduğunu, eğimin nerede başladığını ve oturma yeri görüp görmediğini belirt. Bu gözlem belirli bir ziyaret gününe aittir; geçici çalışma, hava ve kalabalık koşulları erişimi değiştirebilir. Bir alanı hiç deneyimlemediysen “erişilebilir” diye ilan etme.",
      "Tekerlekli sandalye, baston, bebek arabası veya işitme/görme desteği kullanan kişilerin gereksinimleri farklıdır. Tek bir ölçü herkes için uygunluk göstermez. Resmî erişim bilgisini kontrol et, mümkünse alan yönetimine doğrudan soru sor ve doğrulanmamış yanıtı kesin bilgi gibi sunma. Ziyaret sırasında ihtiyacın olursa görevli desteğini istemek için iletişim bilgisini önceden bulundur.",
      "Bir kişi sana erişim deneyimini anlatıyorsa, deneyimini kendi adına paylaşması için açık izin al. Sağlık veya engellilik bilgisi hassas kişisel veridir; adını, fotoğrafını veya tanısını izinsiz yayımlama. Gezi yazısında erişim koşullarının değişebileceğini belirt ve güncel teyit kaynağı ver. Somut, tarihli ve saygılı bilgi, süslü ama yanıltıcı bir “herkes için uygun” etiketinden çok daha yararlıdır."
    ]
  },
  {
    id: "cocuklarla-muze", category: "travel", categoryLabel: "AİLEYLE GEZİ",
    title: "Müzede çocuklarla merakı canlı tut",
    lead: "Çocuğun hızına ve ilgisine göre seçilen birkaç eser, bütün salonları aceleyle dolaşmaktan daha kalıcı olabilir.",
    paragraphs: [
      "Müze ziyaretinden önce açılış saati, bilet, yaşa ilişkin uygulama ve fotoğraf kurallarını kurumun güncel sayfasından kontrol et. Çocuğun yaşına göre kısa bir gezi hedefi belirle; örneğin bir salonda belirli bir şekli aramak ya da sevdiği bir hayvanı tasvirde bulmak ilgiyi artırabilir. Uzun açıklamaları olduğu gibi okumak yerine, gördüğünüz nesne hakkında açık uçlu soru sor.",
      "Vitrinlere dokunmamak, koşmamak ve yüksek sesle konuşmamak gibi kuralları girişte anlaşılır biçimde anlat. Kalabalıkta buluşma noktasını belirle ve çocuğun yanında sorumlu bir yetişkin bulundur. Fotoğraf iznini ve flaş kullanımını kontrol et; başka ziyaretçilerin çocuklarını kadraja almamaya dikkat et. Yorulma işaretleri gördüğünde ara ver veya ziyareti erken bitir.",
      "Müze sonrasında çocuğun kendi cümleleriyle ne hatırladığını sormak, bilgiyi sınava dönüştürmeden merakı sürdürür. Çizim veya kısa notla deneyimi kaydedebilirsin; ancak eserlerin dokusuna ya da alana zarar verecek malzeme kullanma. Yaşa uygun açıklama yaparken bilimsel belirsizlikleri saklamadan, “araştırmacılar bunun üzerine çalışıyor” demek de iyi bir öğrenme örneğidir."
    ]
  },
  {
    id: "gezi-notu-duzeltme", category: "travel", categoryLabel: "EDİTORYAL GÜVEN",
    title: "Yanlış bilgi fark edince düzeltme kaydı bırak",
    lead: "Güvenilir rehber, hiç hata yapmadığını iddia eden değil; hatayı görünür biçimde düzelten ve kaynağını yenileyendir.",
    paragraphs: [
      "Bir sayfada tarih, ziyaret saati, ürün adı veya yer bilgisi hatalı görünüyorsa önce kaynağı karşılaştır. Resmî kurum sayfasındaki değişiklik, önceki gezi deneyimini geçersiz kılmayabilir; fakat güncel önerinin yenilenmesini gerektirir. Metinde eski bilgiyi sessizce silmek yerine gerekiyorsa güncelleme tarihini ve neyin değiştiğini kısa biçimde belirt. Okur böylece hangi bilginin hangi zamanda doğru olduğunu anlar.",
      "Düzeltme talebi alırsan yanıt veren kişiye teşekkür et ve kanıt istemekten çekinme. Bir yerel anlatının farklı versiyonları varsa tek birini mutlaklaştırmadan ikisini de bağlamıyla aktar. Görsel telif veya mahremiyet konusunda sorun bildirildiyse ilgili içeriği inceleyip gerekli düzeltmeyi yap. Talep sahibinin kişisel bilgilerini, izni olmadan yayımlama.",
      "Kaynak bağlantıları zamanla taşınabilir veya kaldırılabilir. Sayfa sonundaki kaynak listesini aralıklarla açıp çalışıp çalışmadığını kontrol et; gerekirse kurumun yeni adresine bağla. Bir sayfanın arşiv kopyasını kullanıyorsan bunun arşiv olduğunu açıkça yaz. Düzenli düzeltme, statik bir web dergisinin de yaşayan ve sorumluluk alan bir yayın gibi davranmasına yardımcı olur."
    ]
  }
];

function renderPlaceCards(filter = "all", query = "") {
  const grid = document.querySelector("#placeGrid");
  if (!grid) return;
  const normalizedQuery = query.trim().toLocaleLowerCase("tr");
  const results = placeStories.filter((place) => {
    const matchesType = filter === "all" || place.type === filter;
    const searchable = `${place.title} ${place.district} ${place.category} ${place.lead}`.toLocaleLowerCase("tr");
    return matchesType && searchable.includes(normalizedQuery);
  });
  grid.innerHTML = results.map((place, index) => `
    <article class="atlas-card" style="--card-order:${index}">
      <button class="atlas-card-image" type="button" data-place-id="${place.id}" aria-label="${place.title} ayrıntılarını aç">
        <img src="${place.image}" alt="${place.imageAlt}" loading="lazy">
        <span>${place.district}</span>
      </button>
      <div class="atlas-card-copy">
        <span class="atlas-category">${place.category}</span>
        <h3><button type="button" data-place-id="${place.id}">${place.title}</button></h3>
        <p>${place.lead}</p>
        <button class="text-link" type="button" data-place-id="${place.id}">Hikâyeyi oku <span aria-hidden="true">↗</span></button>
      </div>
    </article>`).join("");
  const resultStatus = document.querySelector("#placeResults");
  resultStatus.textContent = `${results.length} durak ${normalizedQuery ? "eşleşti" : "listeleniyor"}`;
  resultStatus.setAttribute("aria-live", "polite");
}

function renderFoodCards(filter = "all") {
  const grid = document.querySelector("#foodGrid");
  if (!grid) return;
  const results = foodStories.filter((food) => filter === "all" || food.kind === filter);
  grid.innerHTML = results.map((food, index) => `
    <article class="food-journal-card" style="--card-order:${index}">
      <div class="food-index"><span>${String(index + 1).padStart(2, "0")}</span><span>${food.form}</span></div>
      <h3>${food.title}</h3>
      <p>${food.lead}</p>
      <button class="text-link" type="button" data-food-id="${food.id}">Defter notunu aç <span aria-hidden="true">↗</span></button>
    </article>`).join("");
  document.querySelector("#foodResults").textContent = `${results.length} tarif notu`;
}

let activeFieldFilter = "all";

function renderFieldCards(filter = activeFieldFilter, query = "") {
  const grid = document.querySelector("#fieldGrid");
  if (!grid) return;
  activeFieldFilter = filter;
  const search = query.trim().toLocaleLowerCase("tr");
  const results = fieldStories.filter((story) => {
    const matchesFilter = filter === "all" || story.category === filter;
    const text = `${story.title} ${story.categoryLabel} ${story.lead} ${story.paragraphs.join(" ")}`.toLocaleLowerCase("tr");
    return matchesFilter && text.includes(search);
  });
  grid.innerHTML = results.map((story, index) => `
    <article class="field-note-card" style="--card-order:${index}">
      <div class="field-note-meta"><span>${String(index + 1).padStart(2, "0")}</span><span>${story.categoryLabel}</span></div>
      <h3>${story.title}</h3>
      <p>${story.lead}</p>
      <button class="text-link" type="button" data-field-id="${story.id}">Notu aç <span aria-hidden="true">↗</span></button>
    </article>`).join("");
  document.querySelector("#fieldResults").textContent = `${results.length} saha notu${search ? " eşleşti" : ""}`;
}

function openEditorialDetail(kind, id, trigger) {
  const collection = kind === "place" ? placeStories : kind === "food" ? foodStories : fieldStories;
  const item = collection.find((entry) => entry.id === id);
  if (!item) return;
  const detail = document.querySelector("#detailContent");
  const sections = item.sections
    ? item.sections.map(([heading, text], index) => `<section class="detail-chapter"><span class="detail-chapter-index">${String(index + 1).padStart(2, "0")}</span><div><h3>${heading}</h3><p>${text}</p></div></section>`).join("")
    : item.paragraphs.map((text, index) => `<section class="detail-chapter"><span class="detail-chapter-index">${String(index + 1).padStart(2, "0")}</span><div><h3>${item.chapterHeadings?.[index] || ["Ürünün hikâyesi", "Hazırlama ve ustalık", "Sofrada", "Yerel çeşitlilik"][index] || "Not defterinden"}</h3><p>${text}</p></div></section>`).join("");
  detail.innerHTML = `
    <p class="eyebrow">${kind === "place" ? item.category : kind === "food" ? item.form : item.categoryLabel}</p>
    <h2 id="detailTitle">${item.title}</h2>
    <p class="detail-lead">${item.lead}</p>
    ${kind === "place" ? `<p class="detail-location">${item.district}</p>` : ""}
    ${kind === "place" ? `<figure class="detail-image"><img src="${item.image}" alt="${item.imageAlt}"><figcaption>${item.title} · görsel ve açıklama</figcaption></figure>` : ""}
    <div class="detail-sections">${sections}</div>
    ${item.source ? `<a class="detail-source" href="${item.source}" target="_blank" rel="noreferrer">Kaynağı incele · ${item.sourceLabel} <span aria-hidden="true">↗</span></a>` : ""}`;
  const dialog = document.querySelector("#detailDialog");
  dialog.returnValue = "";
  dialog._returnFocus = trigger;
  dialog.showModal();
  document.querySelector("#detailClose").focus();
}

function renderRoute(id) {
  const route = routePlans[id];
  if (!route) return;
  const panel = document.querySelector("#routePanel");
  const selectedTab = document.querySelector(`[data-route="${id}"]`);
  panel.setAttribute("aria-labelledby", selectedTab.id);
  panel.innerHTML = `
    <div class="route-heading"><span class="eyebrow">${route.label}</span><p>${route.intro}</p></div>
    <div class="route-stops">${route.blocks.map((block, index) => `
      <article class="route-stop">
        <span class="route-stop-index">${String(index + 1).padStart(2, "0")}</span>
        <div><span class="route-time">${block.time}</span><h3>${block.title}</h3><p>${block.text}</p></div>
      </article>`).join("")}</div>`;
}

const quizQuestions = [
  {
    question: "Göbeklitepe, UNESCO Dünya Mirası Listesi'ne hangi yıl yazıldı?",
    options: ["2000", "2010", "2018", "2022"],
    answer: 2,
    explanation: "UNESCO, Göbeklitepe'yi 2018'de Dünya Mirası Listesi'ne aldı. Bu tarihten önce alan, 2011'de Geçici Liste'ye kaydedilmişti.",
    source: "https://whc.unesco.org/en/list/1572/"
  },
  {
    question: "Harran ve Şanlıurfa, UNESCO Dünya Mirası Geçici Listesi'ne hangi yıl eklendi?",
    options: ["1985", "1995", "2000", "2018"],
    answer: 2,
    explanation: "Harran ve Şanlıurfa, 2000'de UNESCO Geçici Listesi'ne eklendi. Geçici Liste kaydı, Dünya Mirası Listesi'ne alınmakla aynı statü değildir.",
    source: "https://whc.unesco.org/en/tentativelists/1400/"
  },
  {
    question: "Harran'ın geleneksel kümbet evlerini en iyi hangi biçim tanımlar?",
    options: ["Düz çatılı ahşap kulübeler", "Konik kubbeli kerpiç yapılar", "Yeraltı kaya odaları", "Yüksek taş kuleler"],
    answer: 1,
    explanation: "Harran evleri, konik kubbeleriyle tanınır. Kültür Portalı, yöredeki örneklerin eski Harran yerleşiminden getirilen tuğlalarla inşa edildiğini aktarır.",
    source: "https://www.kulturportali.gov.tr/turkiye/sanliurfa/gezilecekyer/harran-kumbet-evleri"
  },
  {
    question: "Göbeklitepe'de öne çıkan anıtsal dikilitaşların yaygın biçimi hangisidir?",
    options: ["T biçimli", "Yıldız biçimli", "Üçgen kesitli", "Spiral biçimli"],
    answer: 0,
    explanation: "UNESCO'nun alan tanımında, dairesel ve dikdörtgen planlı yapıların içindeki T biçimli kireçtaşı dikilitaşlar özellikle vurgulanır.",
    source: "https://whc.unesco.org/en/list/1572/"
  },
  {
    question: "Göbeklitepe'deki yapılar, hangi geniş tarihöncesi döneme tarihlenir?",
    options: ["Tunç Çağı", "Roma dönemi", "Çanak Çömleksiz Neolitik dönem", "Orta Çağ"],
    answer: 2,
    explanation: "UNESCO, Göbeklitepe'yi Çanak Çömleksiz Neolitik döneme tarihler. Alanın önemi, tarım ve yerleşik yaşamın başlangıçlarına ilişkin tartışmalara katkı sunmasındadır.",
    source: "https://whc.unesco.org/en/list/1572/"
  },
  {
    question: "Aşağıdakilerden hangisi Harran evleriyle ilgili Kültür Portalı bilgisidir?",
    options: ["Yaklaşık 250 yıl önce inşa edilen örnekleri vardır", "Tümü 21. yüzyılda yapılmıştır", "Yalnızca ahşaptan yapılır", "Bütün evler aynı tarihte tamamlanmıştır"],
    answer: 0,
    explanation: "Kültür Portalı, Harran'daki konik kubbeli evlerin yaklaşık 250 yıl önce inşa edildiğini belirtir. Bu bilgi, her yapının aynı tarihte yapıldığı anlamına gelmez.",
    source: "https://www.kulturportali.gov.tr/turkiye/sanliurfa/gezilecekyer/harran-kumbet-evleri"
  },
  {
    question: "Şanlıurfa Çiğ Köftesi'nin resmî coğrafi işaret kaydı hangi kurumun veri tabanında bulunur?",
    options: ["UNESCO", "Türk Patent ve Marka Kurumu", "Dünya Sağlık Örgütü", "Avrupa Konseyi"],
    answer: 1,
    explanation: "Coğrafi işaret başvuruları ve tescil kayıtları Türk Patent ve Marka Kurumu'nun veri tabanında yayımlanır. Tescil, belirli ürün ve üretim koşullarına ilişkindir.",
    source: "https://ci.turkpatent.gov.tr/cografi-isaretler/37973"
  },
  {
    question: "Urfa Patlıcanlı Kebabı'nın tescil belgesini nerede inceleyebilirsin?",
    options: ["Türk Patent ve Marka Kurumu'nda", "UNESCO Geçici Listesi'nde", "MüzeKart uygulamasında", "Belediye otobüs tarifesinde"],
    answer: 0,
    explanation: "Ürünün coğrafi işaret sicil kaydı Türk Patent ve Marka Kurumu tarafından yayımlanır. Belgedeki tanım ve ayırt edici özellikler, yöresel adın nasıl kullanıldığını anlamaya yardımcı olur.",
    source: "https://ci.turkpatent.gov.tr/cografi-isaretler/38096"
  },
  {
    question: "Harran Ören Yeri hakkında resmî tanıtım ve alan bilgisini hangi kaynakta bulabilirsin?",
    options: ["Kültür Portalı", "Bir yemek sipariş uygulaması", "Bir kişisel gezi günlüğü", "Bir hava durumu sayfası"],
    answer: 0,
    explanation: "Kültür Portalı, Kültür ve Turizm Bakanlığı'nın kültür varlıkları ve gezi duraklarına ilişkin tanıtım içeriklerini sunar. Ziyaret saati gibi değişebilen konuları ayrıca güncel duyurudan kontrol et.",
    source: "https://www.kulturportali.gov.tr/turkiye/sanliurfa/gezilecekyer/harran-oren-yeri"
  },
  {
    question: "Soğmatar Antik Kenti'nin Şanlıurfa'daki yeri ve tanıtımı için hangi kaynağa başvurulabilir?",
    options: ["Kültür Portalı'nın Şanlıurfa sayfasına", "UNESCO'nun yemek tariflerine", "Bir özel tur şirketinin fiyat listesine", "Sosyal medya yorumlarına"],
    answer: 0,
    explanation: "Kültür Portalı'nın Soğmatar sayfası, alanın tarihî tanıtımı için başlangıç kaynağıdır. Arkeolojik yorumları okurken resmî tanıtım ile bilimsel yayınların farklı amaçlarını göz önünde bulundur.",
    source: "https://www.kulturportali.gov.tr/turkiye/sanliurfa/gezilecekyer/sogmatar-antik-kenti"
  },
  {
    question: "Rızvaniye Camii'ni şehir atlasında hangi yerle ilişkilendirerek aramak anlamlıdır?",
    options: ["Balıklıgöl çevresi", "Halfeti baraj gölü kıyısı", "Harran Ovası'nın merkezi", "Göbeklitepe kazı alanı"],
    answer: 0,
    explanation: "Rızvaniye Camii, Balıklıgöl çevresindeki tarihî yapılar arasında anılır. Kültür Portalı'nın yapı tanıtımını inceleyebilir; ibadet alanlarında ziyaret adabına ve güncel kullanım durumuna dikkat edebilirsin.",
    source: "https://www.kulturportali.gov.tr/turkiye/sanliurfa/gezilecekyer/rizvaniye-camii"
  },
  {
    question: "Bir ören yerine gitmeden önce hangisini yeniden kontrol etmek özellikle önemlidir?",
    options: ["Güncel ziyaret ve ulaşım bilgilerini", "Antik yapının geçmişteki rengini", "Tarihî dönemin adını", "Coğrafi işaret başvuru numarasını"],
    answer: 0,
    explanation: "Açılış saatleri, bilet uygulamaları, yol ve erişim koşulları değişebilir. Gezi gününe yakın tarihte resmî kurum duyurularını kontrol etmek, eski bir rehbere güvenmekten daha sağlıklıdır.",
    source: "https://muze.gov.tr/Language/Index/TR?url=%2Fmuze-detay%3FDistId%3DSUM%26SectionId%3DSUM02"
  }
];

let quizIndex = 0;
let quizCorrect = 0;
let quizAnswered = false;

function renderQuiz() {
  const content = document.querySelector("#quizContent");
  if (!content) return;
  const progress = document.querySelector("#quizProgress");
  const counter = document.querySelector("#quizCounter");
  const score = document.querySelector("#quizScore");
  const question = quizQuestions[quizIndex];
  if (!question) {
    counter.textContent = "TUR TAMAMLANDI";
    score.textContent = `${quizCorrect} / ${quizQuestions.length} doğru`;
    progress.style.width = "100%";
    content.innerHTML = `
      <div class="quiz-result">
        <span class="quiz-result-mark" aria-hidden="true">${quizCorrect === quizQuestions.length ? "✦" : "✓"}</span>
        <p class="eyebrow">KEŞİF TAMAMLANDI</p>
        <h3>${quizCorrect} <span>/ ${quizQuestions.length}</span></h3>
        <p>${quizCorrect === quizQuestions.length ? "Şehrin izlerini dikkatle takip etmişsin. Kaynak defterindeki bağlantılarla keşfe devam et." : "Her doğru cevap yeni bir iz. Açıklamaları ve kaynakları inceleyip turu yeniden deneyebilirsin."}</p>
        <button class="quiz-restart" type="button" data-quiz-restart>Yeniden başla <span aria-hidden="true">↗</span></button>
      </div>`;
    return;
  }
  quizAnswered = false;
  counter.textContent = `${String(quizIndex + 1).padStart(2, "0")} / ${String(quizQuestions.length).padStart(2, "0")}`;
  score.textContent = `${quizCorrect} doğru`;
  progress.style.width = `${(quizIndex / quizQuestions.length) * 100}%`;
  content.innerHTML = `
    <p class="quiz-prompt">SORU ${String(quizIndex + 1).padStart(2, "0")}</p>
    <h3 class="quiz-question">${question.question}</h3>
    <div class="quiz-options">${question.options.map((option, index) => `
      <button class="quiz-option" type="button" data-quiz-answer="${index}">
        <span class="quiz-option-letter">${String.fromCharCode(65 + index)}</span><span>${option}</span>
      </button>`).join("")}</div>
    <div class="quiz-feedback" id="quizFeedback" role="status" aria-live="polite" hidden></div>
    <div class="quiz-actions"><a class="quiz-source" href="${question.source}" target="_blank" rel="noreferrer">Kaynağı incele ↗</a><button class="quiz-next" type="button" data-quiz-next disabled>${quizIndex === quizQuestions.length - 1 ? "Sonucu gör" : "Sonraki soru"} <span aria-hidden="true">→</span></button></div>`;
}

document.querySelector("#quizContent")?.addEventListener("click", (event) => {
  const answerButton = event.target.closest("[data-quiz-answer]");
  if (answerButton && !quizAnswered) {
    quizAnswered = true;
    const question = quizQuestions[quizIndex];
    const selected = Number(answerButton.dataset.quizAnswer);
    const correct = selected === question.answer;
    if (correct) quizCorrect += 1;
    document.querySelectorAll(".quiz-option").forEach((option) => {
      const optionIndex = Number(option.dataset.quizAnswer);
      option.disabled = true;
      if (optionIndex === question.answer) option.classList.add("is-correct");
      else if (optionIndex === selected) option.classList.add("is-incorrect");
    });
    const feedback = document.querySelector("#quizFeedback");
    feedback.hidden = false;
    feedback.innerHTML = `<strong>${correct ? "Doğru cevap." : `Yanıt: ${question.options[question.answer]}.`}</strong><p>${question.explanation}</p>`;
    const next = document.querySelector("[data-quiz-next]");
    next.disabled = false;
    next.focus();
    document.querySelector("#quizScore").textContent = `${quizCorrect} doğru`;
    return;
  }
  if (event.target.closest("[data-quiz-next]") && quizAnswered) {
    quizIndex += 1;
    renderQuiz();
    document.querySelector(".quiz-option")?.focus();
  }
  if (event.target.closest("[data-quiz-restart]")) {
    quizIndex = 0;
    quizCorrect = 0;
    renderQuiz();
    document.querySelector(".quiz-option")?.focus();
  }
});

document.querySelector("#placeGrid")?.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-place-id]");
  if (trigger) openEditorialDetail("place", trigger.dataset.placeId, trigger);
});
document.querySelector("#foodGrid")?.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-food-id]");
  if (trigger) openEditorialDetail("food", trigger.dataset.foodId, trigger);
});
document.querySelector("#placeSearch")?.addEventListener("input", (event) => {
  const selectedFilter = document.querySelector("#placeFilters .is-selected")?.dataset.placeFilter || "all";
  renderPlaceCards(selectedFilter, event.target.value);
});
document.querySelector("#placeFilters")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-place-filter]");
  if (!button) return;
  document.querySelectorAll("#placeFilters [data-place-filter]").forEach((chip) => {
    const selected = chip === button;
    chip.classList.toggle("is-selected", selected);
    chip.setAttribute("aria-pressed", String(selected));
  });
  renderPlaceCards(button.dataset.placeFilter, document.querySelector("#placeSearch").value);
});
document.querySelector("#foodFilters")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-food-filter]");
  if (!button) return;
  document.querySelectorAll("#foodFilters [data-food-filter]").forEach((chip) => {
    const selected = chip === button;
    chip.classList.toggle("is-selected", selected);
    chip.setAttribute("aria-pressed", String(selected));
  });
  renderFoodCards(button.dataset.foodFilter);
});
document.querySelector("#fieldGrid")?.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-field-id]");
  if (trigger) openEditorialDetail("field", trigger.dataset.fieldId, trigger);
});
document.querySelector("#fieldFilters")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-field-filter]");
  if (!button) return;
  document.querySelectorAll("#fieldFilters [data-field-filter]").forEach((chip) => {
    const selected = chip === button;
    chip.classList.toggle("is-selected", selected);
    chip.setAttribute("aria-pressed", String(selected));
  });
  renderFieldCards(button.dataset.fieldFilter, document.querySelector("#fieldSearch").value);
});
document.querySelector("#fieldSearch")?.addEventListener("input", (event) => {
  renderFieldCards(activeFieldFilter, event.target.value);
});
document.querySelector(".route-tabs")?.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-route]");
  if (!tab) return;
  document.querySelectorAll(".route-tabs [role='tab']").forEach((item) => {
    const selected = item === tab;
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  renderRoute(tab.dataset.route);
});
document.querySelector(".route-tabs")?.addEventListener("keydown", (event) => {
  const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
  if (!keys.includes(event.key)) return;
  const tabs = [...document.querySelectorAll(".route-tabs [role='tab']")];
  const index = tabs.indexOf(document.activeElement);
  const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
  event.preventDefault();
  tabs[next].focus();
  tabs[next].click();
});
document.querySelector("#detailClose")?.addEventListener("click", () => document.querySelector("#detailDialog").close());
document.querySelector("#detailDialog")?.addEventListener("close", (event) => {
  const trigger = event.currentTarget._returnFocus;
  if (trigger?.isConnected) trigger.focus();
});

renderPlaceCards();
renderFoodCards();
renderFieldCards();
renderRoute("one-day");
renderQuiz();

const readingProgress = document.createElement("div");
readingProgress.className = "reading-progress";
readingProgress.setAttribute("aria-hidden", "true");
readingProgress.innerHTML = "<span></span>";
document.body.append(readingProgress);
const progressFill = readingProgress.firstElementChild;
let progressFrame = 0;
window.addEventListener("scroll", () => {
  if (progressFrame) return;
  progressFrame = window.requestAnimationFrame(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
    progressFill.style.transform = `scaleX(${progress})`;
    progressFrame = 0;
  });
}, { passive: true });

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-revealed");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" })
  : null;
document.querySelectorAll(".section-heading, .feature-row, .food-card, .atlas-card, .food-journal-card, .timeline-item, .route-stop, .team-card").forEach((element) => {
  element.classList.add("reveal-on-scroll");
  revealObserver?.observe(element);
  if (!revealObserver) element.classList.add("is-revealed");
});

const activeSectionObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting || !entry.target.id) return;
      document.querySelectorAll(".primary-nav a").forEach((link) => {
        link.classList.toggle("is-current", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" })
  : null;
document.querySelectorAll("main section[id]").forEach((section) => activeSectionObserver?.observe(section));

document.querySelector("#timelineList").innerHTML = timelineEntries.map((entry, index) => `
  <article class="timeline-item">
    <span class="timeline-marker" aria-hidden="true"></span>
    <div class="timeline-card">
      <p class="timeline-date">${entry.date}</p>
      <h3>${entry.title}</h3>
      <p>${entry.text}</p>
      <a href="${entry.source}" target="_blank" rel="noreferrer">Kaynağa git <span aria-hidden="true">↗</span></a>
    </div>
  </article>`).join("");

document.querySelectorAll(".atlas-card, .food-journal-card, .field-note-card, .timeline-item").forEach((element) => {
  element.classList.add("reveal-on-scroll");
  revealObserver?.observe(element);
  if (!revealObserver) element.classList.add("is-revealed");
});
