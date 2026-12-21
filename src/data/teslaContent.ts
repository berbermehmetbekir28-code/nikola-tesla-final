export interface ArchivalAsset {
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export interface InventionItem {
  title: string;
  description: string;
  accentVar: '--boho-blue' | '--old-olive' | '--lost-lagoon';
}

export interface TimelineEntry {
  displayYear: string;
  dateLabel: string;
  description: string;
}

export interface SourceItem {
  publisher: string;
  title: string;
  description: string;
  linkLabel: string;
  url: string;
}

export const ASSETS = {
  portrait: {
    src: '/assets/tesla/tesla-portrait.png',
    alt: 'Nikola Tesla portresi',
    caption: 'Nikola Tesla (1856–1943)',
    objectPosition: '58% 20%',
  },
  teslaCoil: {
    src: '/assets/tesla/tesla-coil.png',
    alt: 'Yüksek gerilim elektrik deşarjları üreten Tesla Bobini',
    caption: 'Tesla Bobini',
    objectPosition: 'center center',
  },
  electricArc: {
    src: '/assets/tesla/electric-arc.png',
    alt: 'Alternatif akımı simgeleyen mavi elektrik arkı',
    caption: 'Alternatif Akım (AC) ve yüksek gerilim deşarjı',
    objectPosition: 'center center',
  },
  teslaEdison: {
    src: '/assets/tesla/tesla-edison.png',
    alt: 'Nikola Tesla ve Thomas Edison laboratuvarda karşılıklı',
    caption: 'Nikola Tesla ve Thomas Edison',
    objectPosition: 'center 25%',
  },
  fullCollage: {
    src: '/assets/aistudio/Tesla_n_n_Elektrik__a___Kolaj___1__80dc16c6.png',
    alt: "Nikola Tesla'nın Elektrik Çağı dörtlü kolajı",
    caption: 'Nikola Tesla görsel kolajı',
    objectPosition: 'center center',
  },
} satisfies Record<string, ArchivalAsset>;

export const HERO_CONTENT = {
  eyebrow: '1856–1943 · Mucit · Elektrik Mühendisi',
  titlePrefix: 'Geleceği Aydınlatan Dahi:',
  titleEmphasis: 'Nikola Tesla',
  subtitle:
    'Modern elektrik dünyasının mimarlarından, alternatif akım sisteminin öncülerinden ve sınırları aşan bir vizyoner.',
  introHeading: 'Tesla Kimdir?',
  introBody:
    'Nikola Tesla (1856–1943), Sırp asıllı Amerikalı bir mucit, elektrik mühendisi, makine mühendisi ve fütüristtir. Günümüzde kullanılan elektrik sistemlerinin, radyo teknolojilerinin, uzaktan kumanda sistemlerinin ve kablosuz teknolojilerin gelişimine önemli katkılarda bulunmuştur. Karmaşık matematiksel hesapları zihninde yapabildiği ve icatlarını kağıda dökmeden önce zihninde tasarlayıp test edebildiği anlatılan Tesla, bilimi insanlığın ortak faydası için kullanmayı hedeflemiştir.',
};

export const LIFE_CONTENT = {
  heading: 'Bir Çağın Dönüşümü ve Tesla’nın Hayatı',
  paragraphs: [
    'Nikola Tesla, 19. yüzyılın ikinci yarısında, dünyanın buhar gücünden elektrik gücüne geçiş yaptığı en heyecan verici dönemlerden birinde yaşadı. 1856 yılında, o dönem Avusturya İmparatorluğu sınırları içinde olan Smiljan köyünde (bugünkü Hırvatistan) doğdu.',
    'Fizik ve matematiğe olan olağanüstü yeteneği genç yaşta fark edildi. Avrupa\'da (Graz ve Prag\'da) eğitim aldıktan sonra, 1884 yılında hayallerini gerçekleştirmek için Amerika Birleşik Devletleri\'ne göç etti. ABD\'ye geldikten sonra Thomas Edison\'ın yanında çalıştı. Ancak elektrik enerjisinin üretimi ve iletimi konusunda farklı görüşlere sahip olmaları nedeniyle yolları ayrıldı. Alternatif akım ve doğru akım arasındaki bu rekabet, tarihe "Akımlar Savaşı" olarak geçti.',
    'Paradan ve şöhretten çok bilimsel keşiflere odaklanan Tesla, ömrünün son yıllarını maddi zorluklar içinde, ancak hâlâ geleceğin teknolojilerini tasarlayarak geçirdi ve 1943 yılında New York\'ta hayatını kaybetti.',
  ],
};

export const INVENTIONS_CONTENT = {
  heading: 'Dünyayı Değiştiren İcatlar',
  items: [
    {
      title: 'Alternatif Akım (AC) Sistemi',
      description:
        "Tesla'nın geliştirdiği çok fazlı alternatif akım sistemi, elektrik enerjisinin yüksek gerilim kullanılarak uzun mesafelere daha ekonomik ve düşük enerji kaybıyla taşınmasını sağladı. Günümüzde dünya genelinde kullanılan elektrik sistemlerinin temelini oluşturan teknolojilerden biridir.",
      accentVar: '--boho-blue',
    },
    {
      title: 'Asenkron (İndüksiyon) Motor',
      description:
        "Tesla'nın geliştirdiği önemli elektrik motorlarından biridir. Alternatif akımla çalışan ve fırça kullanmayan bu motorlar, sanayi makinelerinden bazı elektrikli otomobillere kadar pek çok alanda kullanılmaktadır.",
      accentVar: '--old-olive',
    },
    {
      title: 'Tesla Bobini',
      description:
        "Yüksek frekanslı ve yüksek gerilimli alternatif akım üreten bir transformatördür. Tesla'nın kablosuz enerji iletimi deneylerinde kullandığı bu buluş, radyo teknolojisinin gelişiminde de etkili olan çalışmaları arasında yer alır.",
      accentVar: '--lost-lagoon',
    },
    {
      title: 'Radyo Teknolojisinin Temelleri',
      description:
        "Tesla, kablosuz iletişim teknolojisinin gelişimine önemli katkılarda bulunmuş ve bu alanda çeşitli patentler almıştır. 1943 yılında ABD Yüksek Mahkemesi, Guglielmo Marconi'nin radyo patentleriyle ilgili bazı iddialarını daha önceki teknik çalışmalar nedeniyle geçersiz sayan bir karar vermiştir. Bu kararda Tesla'nın çalışmaları da değerlendirilmiştir; ancak mahkeme Tesla'yı radyonun tek mucidi ilan etmemiştir.",
      accentVar: '--boho-blue',
    },
    {
      title: 'Uzaktan Kumanda (Teleotomasyon)',
      description:
        '1898 yılında bir sergide, radyo dalgalarıyla kontrol edilebilen küçük bir tekneyi tanıttı. Bu gösteri, uzaktan kumanda teknolojisinin tarihindeki ilk önemli örneklerden biri olarak kabul edilmektedir.',
      accentVar: '--old-olive',
    },
  ] satisfies InventionItem[],
};

export const TIMELINE_CONTENT = {
  heading: 'Tesla’nın Hayatındaki Dönüm Noktaları',
  entries: [
    {
      displayYear: '1856',
      dateLabel: '10 Temmuz 1856',
      description:
        "Avusturya İmparatorluğu'na bağlı Smiljan köyünde (bugünkü Hırvatistan) dünyaya geldi.",
    },
    {
      displayYear: '1882',
      dateLabel: '1882',
      description:
        'Budapeşte\'de yürüyüş yaparken aklına "dönen manyetik alan" fikri geldi ve alternatif akım motorunun temelini zihninde tasarladı.',
    },
    {
      displayYear: '1884',
      dateLabel: '1884',
      description:
        "Avrupa'dan Amerika Birleşik Devletleri'ne (New York) göç etti ve kısa bir süre Thomas Edison ile çalıştı.",
    },
    {
      displayYear: '1893',
      dateLabel: '1893',
      description:
        'Chicago\'daki Dünya Fuarı\'nı (Columbian Exposition), kendi geliştirdiği çok fazlı alternatif akım sistemiyle aydınlatarak "Akımlar Savaşı"nda önemli bir başarı kazandı.',
    },
    {
      displayYear: '1895',
      dateLabel: '1895–1896',
      description:
        "Niagara Şelalesi'nde Tesla'nın çok fazlı alternatif akım sisteminden yararlanan hidroelektrik santralin kurulması ve devreye alınması süreci gerçekleşti. 1896 yılında Buffalo şehrine elektrik iletimi başladı.",
    },
    {
      displayYear: '1901',
      dateLabel: '1901',
      description:
        "Long Island'da, dünya çapında kablosuz iletişim ve elektrik iletimi yapmayı hedeflediği Wardenclyffe Kulesi'nin inşasına başladı.",
    },
    {
      displayYear: '1943',
      dateLabel: '7 Ocak 1943',
      description:
        "86 yaşında New York'ta yaşamını yitirdi. Aynı yıl ABD Yüksek Mahkemesi, Marconi'nin radyo patentleriyle ilgili önemli bir karar verdi.",
    },
  ] satisfies TimelineEntry[],
};

export const QUOTE_CONTENT = {
  text: 'Şimdiki zaman onlarındır; ama benim için gerçekten çalıştığım gelecek, benimdir.',
  author: 'Nikola Tesla',
};

export const SOURCES_CONTENT = {
  heading: 'Kaynakça',
  items: [
    {
      publisher: 'Encyclopaedia Britannica',
      title: 'Nikola Tesla | Biography, Facts, & Inventions',
      description:
        'Doğum ve ölüm tarihleri, eğitim geçmişi, alternatif akım sistemi, Tesla bobini ve uzaktan kumandalı tekne gösterimi için',
      linkLabel: 'britannica.com',
      url: 'https://www.britannica.com/biography/Nikola-Tesla',
    },
    {
      publisher: 'Britannica Kids',
      title: 'Nikola Tesla',
      description: 'Öğrenci seviyesine uygun sade biyografi ve kronoloji kontrolü için',
      linkLabel: 'kids.britannica.com',
      url: 'https://kids.britannica.com/kids/article/Nikola-Tesla/608482',
    },
    {
      publisher: 'PBS',
      title: 'Tesla: Master of Lightning (Timeline of Electricity)',
      description: 'Elektrik tarihi ve çok fazlı AC sistemlerin tarihsel bağlamı için',
      linkLabel: 'pbs.org',
      url: 'https://www.pbs.org/tesla/res/res_electime.html',
    },
    {
      publisher: 'American Physical Society (APS)',
      title: 'Wardenclyffe Historic Site',
      description:
        'Wardenclyffe tesisi ve Niagara Şelalesi hidroelektrik süreciyle ilgili fizik tarihi notları için',
      linkLabel: 'aps.org',
      url: 'https://www.aps.org/funding-recognition/historic-sites/wardenclyffe',
    },
    {
      publisher: 'Justia U.S. Supreme Court Center',
      title: 'Marconi Wireless Tel. Co. v. United States, 320 U.S. 1 (1943)',
      description: '1943 radyo patent kararının hukuki metni için',
      linkLabel: 'supreme.justia.com',
      url: 'https://supreme.justia.com/cases/federal/us/320/1/',
    },
  ] satisfies SourceItem[],
};
