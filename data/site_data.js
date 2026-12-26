// HASBAHCE PARK — Mimari Sunum & 360° Sanal Tur Veri Dosyası (%100 Offline)
// 90° Vaziyet Planı Ortografik Harita Sınırları (Blender ORTHO kamera: merkez (5,6), scale 445m, 3600x4250):
// X in [-183.47, +193.47] (span 376.94m) | Y in [-216.5, +228.5] (span 445.0m)

window.HASBAHCE_DATA = (function () {
  function worldToMap(x, y) {
    const u = ((x - (-183.47)) / 376.94) * 100;
    const v = ((228.5 - y) / 445.0) * 100;
    return { u: +u.toFixed(2), v: +v.toFixed(2) };
  }

  const projectInfo = {
    title: "HASBAHÇE PARK",
    subtitle: "Kentsel Peyzaj, Kültür & Sosyal Yaşam Merkezi",
    tagline:
      "Çukurda konumlanan yansıtıcı göl havzası (-0.80 m), traverten bordürlü yürüyüş aksları (+12 cm), avlu odaklı Hasbahçe Kütüphanesi ve dört simetrik tematik bahçe kurgusuyla günün her saatinde yaşayan çağdaş kent parkı.",
    stats: [
      { value: "85.800 m²", label: "Toplam Proje Alanı" },
      { value: "-0.80 m", label: "Çukur Göl Su Kotu" },
      { value: "+12 cm", label: "Bordürlü Yaya Aksları" },
      { value: "10 Durak", label: "4K 360° Cycles Sanal Tur" },
      { value: "30 Kare", label: "4K UHD Akşam Render" },
      { value: "12 Pavyon", label: "Merkez & Kıyı Yapıları" }
    ],
    concepts: [
      {
        num: "01",
        title: "Kot Kurgusu & Suyla Bütünleşme",
        text: "Batı aksı boyunca uzanan göl havzası -0.80 m kotuna indirilerek su kenarında doğal bir derinlik ve seyir terası etkisi oluşturulmuştur. Yaya yolları çim dokudan +12 cm yükseltilmiş pahlı traverten bordürlerle ayrılarak yağmur suyu drenajı ve net mekânsal sınırlar sağlanmıştır."
      },
      {
        num: "02",
        title: "Avlu Odaklı Hasbahçe Kütüphanesi",
        text: "Güney aksının ana odak yapısı olan U-formlu kütüphane, geniş cam cepheleri, sıcak ceviz ahşap tavan kaplamaları ve iç avlusundaki 3'lü turkuaz su havuzuyla okuma deneyimini doğrudan doğayla buluşturur. Gece sıcak iç mekân aydınlatmasıyla parkın kültürel fenerine dönüşür."
      },
      {
        num: "03",
        title: "Dört Simetrik Bahçe & Sosyal Odaklar",
        text: "Parkın kalbinde yer alan merkez fıskiye meydanından dağılan dört simetrik dairesel bahçe, 12 kavisli pavyon ve 4 yarım daire kafe ile çevrelenmiştir. Kuzey-güney ve doğu-batı ana bulvarları tüm sosyal tesisleri kesintisiz biçimde birbirine bağlar."
      },
      {
        num: "04",
        title: "Altın Saat & Akşam Aydınlatma Senaryosu",
        text: "2700K sıcak tonlu sokak lambaları, göl kıyısı bollard fenerleri, ışıklı köprü korkulukları, dairesel meydan peri ışıkları ve kenet çatılı lüks kamelya içi sarkıt lambalar; gün batımı sonrası parkı güvenli, davetkâr ve şiirsel bir gece peyzajına dönüştürür."
      }
    ],
    materials: [
      { name: "Honlu Traverten", role: "Kütüphane cephesi, bordürler & meydanlar", swatch: "#d8ccb8" },
      { name: "Koyu Ceviz Ahşap", role: "İskeleler, kamelyalar, köprü & pergolalar", swatch: "#4a2c18" },
      { name: "Antrasit Kenet Çatı", role: "Kütüphane, kafeler & kamelya çatıları", swatch: "#24272c" },
      { name: "Eloksal Bronz", role: "Doğrama kayıtları, korkuluk & fenerler", swatch: "#362e26" },
      { name: "Yansıtıcı Göl Suyu", role: "Batı göl havzası & turkuaz fıskiyeler", swatch: "#134e6f" },
      { name: "Çok Katmanlı Peyzaj", role: "Çim halı, 5 ağaç türü & çiçekli çalılar", swatch: "#295420" }
    ]
  };

  // 10 Connected 4K Cycles 360° Virtual Tour Stops (Exact World Coords!)
  const panoStops = [
    {
      id: "pano_01_kutuphane_avlu",
      num: "01",
      title: "Hasbahçe Kütüphanesi İç Avlu",
      zone: "Kültür & Okuma Odağı",
      x: -14.0, y: -104.5, z: 1.95,
      initYaw: 176, // Looking south toward glowing HASBAHÇE KÜTÜPHANESİ sign & U-courtyard!
      desc: "U-formlu kütüphanenin iç avlusunda adım taşları, 3'lü turkuaz su havuzu ve geniş cam cepheden görünen sıcak aydınlatmalı kitaplık galerisi.",
      links: ["pano_02_dairesel_meydan", "pano_03_guney_iskele", "pano_09_tenis_ve_oyun"]
    },
    {
      id: "pano_02_dairesel_meydan",
      num: "02",
      title: "Dairesel Amfi-Pergola Meydanı",
      zone: "Etkinlik & Dinlenme Meydanı",
      x: -12.5, y: -76.5, z: 2.25,
      initYaw: 165,
      desc: "Peri ışıklarıyla sarmalanmış dairesel pergola meydanı, çevresindeki kenet çatılı lüks altıgen çardaklar ve kütüphaneye açılan yaya aksı.",
      links: ["pano_01_kutuphane_avlu", "pano_06_ana_bulvar", "pano_09_tenis_ve_oyun", "pano_04_yarimada_golevi"]
    },
    {
      id: "pano_03_guney_iskele",
      num: "03",
      title: "Güney Göl İskelesi & Kuğular",
      zone: "Göl Kıyısı & Su Yaşamı",
      x: -100.8, y: -130.5, z: 2.15,
      initYaw: 10,
      desc: "-0.80 m kotundaki yansıtıcı göl havzasına uzanan ahşap iskele; kuğular, nilüferler, bağlı sandallar ve karşı kıyıdaki Yarımada Gölevi.",
      links: ["pano_04_yarimada_golevi", "pano_01_kutuphane_avlu", "pano_05_guney_kopru"]
    },
    {
      id: "pano_04_yarimada_golevi",
      num: "04",
      title: "Yarımada Gölevi & Halatlı İskele",
      zone: "Su Kıyısı Sosyal Tesis",
      x: -76.0, y: -76.0, z: 2.40,
      initYaw: -55,
      desc: "Gölün güney koyuna hakim yarımada ucundaki ahşap-cam gölevi, halatlı seyir iskelesi ve gün batımı yansımaları.",
      links: ["pano_03_guney_iskele", "pano_08_gol_kafe", "pano_02_dairesel_meydan", "pano_05_guney_kopru"]
    },
    {
      id: "pano_05_guney_kopru",
      num: "05",
      title: "Işıklı Göl Köprüsü (Köprü Üstü)",
      zone: "Göl Kanalı Geçişi",
      x: -124.5, y: 1.8, z: 2.55,
      initYaw: 15,
      desc: "Göl kanalını iki kıyı arasında bağlayan ışıklı ahşap-bronz yaya köprüsü; kuzeyde ikinci köprü, doğuda göl kenarı kavisli kafe terası.",
      links: ["pano_04_yarimada_golevi", "pano_08_gol_kafe", "pano_07_merkez_fiskiye"]
    },
    {
      id: "pano_06_ana_bulvar",
      num: "06",
      title: "Ana Bulvar & Güney Yarım Daire Kafeler",
      zone: "Ana Yaya Omurgası",
      x: -4.0, y: -18.0, z: 2.15,
      initYaw: 0,
      desc: "Parkın ana kuzey-güney omurgası; iki yanda sıcak aydınlatmalı yarım daire kafeler, fıskiyeler ve ufukta Merkez Fıskiye Meydanı.",
      links: ["pano_02_dairesel_meydan", "pano_07_merkez_fiskiye", "pano_08_gol_kafe", "pano_09_tenis_ve_oyun"]
    },
    {
      id: "pano_07_merkez_fiskiye",
      num: "07",
      title: "Merkez Fıskiye & 4 Simetrik Bahçe",
      zone: "Parkın Kalbi",
      x: -4.0, y: 56.0, z: 2.25,
      initYaw: 15,
      desc: "Hasbahçe'nin geometrik kalbi: ışıklı merkez fıskiye meydanı, çevresinde 4 simetrik dairesel bahçe ve 12 kavisli mimari pavyon.",
      links: ["pano_06_ana_bulvar", "pano_05_guney_kopru", "pano_10_havadan_panorama"]
    },
    {
      id: "pano_08_gol_kafe",
      num: "08",
      title: "Göl Kenarı Kavisli Kafe & Teras",
      zone: "Gastronomi & Kıyı Terası",
      x: -82.0, y: -24.0, z: 2.35,
      initYaw: 45,
      desc: "Göl manzarasına açılan kavisli kafe yapısı, şemsiyeli dış oturma terası, sıcak bistro ışıkları ve göl yürüyüş bandı.",
      links: ["pano_04_yarimada_golevi", "pano_05_guney_kopru", "pano_06_ana_bulvar"]
    },
    {
      id: "pano_09_tenis_ve_oyun",
      num: "09",
      title: "Çocuk Oyun Parkı & Tenis Kortu Aksı",
      zone: "Spor & Rekreasyon",
      x: 8.0, y: -56.0, z: 2.40,
      initYaw: 135,
      desc: "Projektörlü akşam tenis kortu, renkli EPDM zeminli çocuk oyun parkı ve sosyal aktivite alanlarını bağlayan doğu gezinti yolu.",
      links: ["pano_02_dairesel_meydan", "pano_06_ana_bulvar", "pano_01_kutuphane_avlu", "pano_10_havadan_panorama"]
    },
    {
      id: "pano_10_havadan_panorama",
      num: "10",
      title: "360° Kuş Bakışı Drone Noktası",
      zone: "Tüm Park Panoraması (+68 m)",
      x: -12.0, y: -15.0, z: 68.0,
      initYaw: -25,
      desc: "Parkın 68 metre üzerinden kesintisiz 360° kuş bakışı deneyimi: göl, iki köprü, kütüphane, 4 simetrik bahçe ve günbatımı ufku tek kürede.",
      links: ["pano_01_kutuphane_avlu", "pano_07_merkez_fiskiye", "pano_04_yarimada_golevi", "pano_02_dairesel_meydan"]
    }
  ].map(s => ({ ...s, map: worldToMap(s.x, s.y) }));

  // Interactive 90° Site Plan Pins
  const mapPins = [
    {
      id: 1,
      title: "Hasbahçe Kütüphanesi & 3'lü Avlu Havuzu",
      tag: "Kültürel Odak",
      x: -12.5, y: -122.0,
      panoId: "pano_01_kutuphane_avlu",
      desc: "U-planlı, şeffaf cam cepheli ve sıcak ceviz tavanlı park kütüphanesi. Adım taşlarıyla geçilen 3'lü yansıtıcı su havuzu ve dış okuma avlusuyla projenin simge yapısıdır.",
      specs: ["2 Katlı Cam + Traverten", "İç Avlu 3'lü Havuz", "Işıklı Pirinç Tabela"],
      renders: ["11_Kutuphane_Ic_Avlu_Tabela_ve_Kitapliklar", "12_Kutuphane_Adim_Taslari_ve_3lu_Havuz", "13_Kutuphane_Dis_Cephe_ve_Giris_Meydani"]
    },
    {
      id: 2,
      title: "Dairesel Amfi-Pergola Meydanı & Çardaklar",
      tag: "Sosyal Meydan",
      x: -8.0, y: -79.0,
      panoId: "pano_02_dairesel_meydan",
      desc: "Kütüphane ile ana bulvarı bağlayan dairesel etkinlik meydanı. Çevresinde kenet çatılı, yastıklı ve sarkıt fenerli lüks ahşap kamelyalar ile peri ışığı ağı yer alır.",
      specs: ["Dairesel Pergola Çemberi", "Kenet Çatılı Kamelyalar", "2700K Peri Işıkları"],
      renders: ["16_Dairesel_Meydan_Peri_Isiklari_ve_Cardaklar", "17_Dairesel_Meydan_Kutuphaneden_Bakis", "18_Dairesel_Meydan_Kus_Bakisi_Yakin"]
    },
    {
      id: 3,
      title: "Güney Göl Koyu, Yarımada Gölevi & İskeleler",
      tag: "Su Peyzajı (-0.80 m)",
      x: -95.0, y: -88.0,
      panoId: "pano_04_yarimada_golevi",
      desc: "Çukur göl havzasının güney koyunda yer alan Yarımada Gölevi, halatlı ahşap seyir iskelesi, bağlı sandallar, nilüfer grupları ve beyaz kuğularla yaşayan su ekosistemi.",
      specs: ["-0.80 m Su Kotu", "Ahşap Seyir İskeleleri", "Kuğular & Sandallar"],
      renders: ["05_Gol_Kugular_Niluferler_ve_Golevi", "06_Guney_Iskele_Uzerinden_Gole_Bakis", "07_Yarimada_Golevi_ve_Halatli_Iskele"]
    },
    {
      id: 4,
      title: "İki Işıklı Göl Köprüsü & Kıyı Kafesi",
      tag: "Kıyı Geçişi & Kafe",
      x: -115.0, y: 12.0,
      panoId: "pano_05_guney_kopru",
      desc: "Batı gezinti bandını parkın merkezine bağlayan iki adet ışıklı yaya köprüsü ve köprü ağzında suya bakan kavisli göl kenarı kafe terası.",
      specs: ["2 Adet Işıklı Köprü", "Göl Kenarı Kavisli Kafe", "Kıyı Bollard Bandı"],
      renders: ["08_Iki_Isikli_Kopru_ve_Gol_Kanali", "09_Guney_Kopru_Uzerinden_Kafe_Manzarasi", "26_Gol_Kenari_Kavisli_Kafe_ve_Teras"]
    },
    {
      id: 5,
      title: "Merkez Fıskiye & 4 Simetrik Dairesel Bahçe",
      tag: "Ana Kompozisyon",
      x: -4.0, y: 62.0,
      panoId: "pano_07_merkez_fiskiye",
      desc: "Parkın merkez aksında 4 simetrik dairesel peyzaj bahçesi, 12 kavisli pavyon, 4 yarım daire sosyal kafe ve ortada ışıklı merkez fıskiye meydanı.",
      specs: ["4 Simetrik Bahçe", "12 Kavisli Pavyon", "4 Yarım Daire Kafe"],
      renders: ["20_Merkez_4_Simetrik_Bahce_Drone", "21_Ana_Bulvar_Goz_Hizasi_Merkez_Fiskiye", "22_Merkez_Fiskiye_Meydani_Yakin_Cekim"]
    },
    {
      id: 6,
      title: "Tenis Kortu, Çocuk Oyun Parkı & Otopark",
      tag: "Spor & Ulaşım",
      x: 34.0, y: -62.0,
      panoId: "pano_09_tenis_ve_oyun",
      desc: "Akşam projektörleriyle aydınlatılan sert zemin tenis kortu, güvenli kauçuk zeminli çocuk oyun parkı ve doğu sınırında ağaçlandırılmış ziyaretçi otoparkı.",
      specs: ["Projektörlü Tenis Kortu", "EPDM Çocuk Oyun Alanı", "Doğu Giriş Otoparkı"],
      renders: ["27_Cocuk_Oyun_Parki_ve_Salincaklar_Aksam", "28_Tenis_Kortu_Projektorlu_Aksam", "29_Otopark_Giris_Bulvari_ve_Dogu_Cephe"]
    }
  ].map(p => ({ ...p, map: worldToMap(p.x, p.y) }));

  // All 30 4K Evening Final Renders + Official 2D AutoCAD Plan
  const renders = [
    { file: "Hasbahce_2D_CAD_Vaziyet_Plan", title: "Orijinal 2D AutoCAD Vaziyet Planı (Renkli)", cat: "genel", desc: "Projenin tüm yollar, su yüzeyi, peyzaj taramaları ve yapı kütlelerini gösteren orijinal 2D AutoCAD vaziyet çizimi." },
    { file: "01_TumPark_Guneyden_Genel_Panorama", title: "Tüm Park — Güneyden Genel Panorama", cat: "genel", desc: "Hasbahçe Parkı'nın güney yönünden günbatımı ışığında tam kuş bakışı panoraması." },
    { file: "02_TumPark_Kuzeyden_Genel_Panorama", title: "Tüm Park — Kuzeyden Genel Panorama", cat: "genel", desc: "Kuzey bahçeleri, 4 simetrik dairesel kurgu ve batı göl aksının bütüncül görünümü." },
    { file: "03_TumPark_Batidan_Gol_Manzarali", title: "Batıdan Göl Manzaralı Genel Bakış", cat: "genel", desc: "Yansıtıcı göl şeridi, iki köprü ve geride yükselen kütüphane ile sosyal tesis silueti." },
    { file: "04_Vaziyet_90Derece_Aksam_Isikli", title: "90° Kuş Bakışı Akşam Vaziyet Planı", cat: "genel", desc: "Tüm yol aksları, yapı kütleleri, göl ve aydınlatma noktalarını gösteren tam ortografik plan." },
    { file: "05_Gol_Kugular_Niluferler_ve_Golevi", title: "Göl, Kuğular, Nilüferler & Gölevi", cat: "gol", desc: "Güney göl koyunda yüzen kuğular, nilüfer adacıkları ve sıcak ışıklı Yarımada Gölevi." },
    { file: "06_Guney_Iskele_Uzerinden_Gole_Bakis", title: "Güney İskeleden Göle Bakış", cat: "gol", desc: "İnsan göz hizasında ahşap iskeleden göl yüzeyindeki günbatımı yansımaları." },
    { file: "07_Yarimada_Golevi_ve_Halatli_Iskele", title: "Yarımada Gölevi & Halatlı İskele", cat: "gol", desc: "Halat korkuluklu ahşap rıhtım, bağlı sandallar ve yarımada ucundaki cam gölevi." },
    { file: "08_Iki_Isikli_Kopru_ve_Gol_Kanali", title: "İki Işıklı Köprü & Göl Kanalı", cat: "gol", desc: "Kuzey-güney yönlü göl kanalını bağlayan iki ışıklı yaya köprüsü ve kıyı yürüyüş bandı." },
    { file: "09_Guney_Kopru_Uzerinden_Kafe_Manzarasi", title: "Güney Köprüden Kafe Manzarası", cat: "gol", desc: "Köprü üzerinden suya yansıyan kavisli göl kafesi ve sıcak akşam aydınlatmaları." },
    { file: "10_Kuzey_Gol_Koyu_ve_Kuzey_Iskele", title: "Kuzey Göl Koyu & Kuzey İskele", cat: "gol", desc: "Gölün sakin kuzey koyu, seyir iskelesi ve ormanlık kıyı peyzajı." },
    { file: "11_Kutuphane_Ic_Avlu_Tabela_ve_Kitapliklar", title: "Kütüphane İç Avlu, Tabela & Kitaplıklar", cat: "kutuphane", desc: "Hasbahçe Kütüphanesi pirinç tabelası, geniş cam cephe ve sıcak aydınlatmalı kitaplık galerisi." },
    { file: "12_Kutuphane_Adim_Taslari_ve_3lu_Havuz", title: "Kütüphane Adım Taşları & 3'lü Havuz", cat: "kutuphane", desc: "Su yüzeyinin üstünden geçen traverten adım taşları ve avludaki üçlü turkuaz havuz." },
    { file: "13_Kutuphane_Dis_Cephe_ve_Giris_Meydani", title: "Kütüphane Dış Cephe & Giriş Meydanı", cat: "kutuphane", desc: "Anıtsal traverten kolonlar, ahşap saçaklar ve davetkâr güney giriş meydanı." },
    { file: "14_Kutuphane_ve_Gol_Kiyisi_Aksam", title: "Kütüphane & Göl Kıyısı Akşam Silueti", cat: "kutuphane", desc: "Göl suyuyla bütünleşen kütüphane kütlesi ve güneybatı gezinti yolu." },
    { file: "15_Kutuphane_Guneybati_Cardaklar", title: "Kütüphane Güneybatı Çardak Bahçesi", cat: "kutuphane", desc: "Kütüphane çevresindeki kenet çatılı ahşap çardaklar ve dinlenme cepleri." },
    { file: "16_Dairesel_Meydan_Peri_Isiklari_ve_Cardaklar", title: "Dairesel Meydan — Peri Işıkları & Çardaklar", cat: "meydan", desc: "Akşam ışıklarıyla parlayan dairesel pergola çemberi ve çevresindeki lüks çardaklar." },
    { file: "17_Dairesel_Meydan_Kutuphaneden_Bakis", title: "Dairesel Meydana Kütüphaneden Bakış", cat: "meydan", desc: "Kütüphane üst kotundan dairesel meydan ve kuzey bulvarına uzanan perspektif." },
    { file: "18_Dairesel_Meydan_Kus_Bakisi_Yakin", title: "Dairesel Meydan Yakın Kuş Bakışı", cat: "meydan", desc: "Radyal taş döşeme, peyzaj halkaları ve dairesel oturma düzeninin yakın hava çekimi." },
    { file: "19_Bati_Gol_Kiyisi_Cardak_Yuruyus_Yolu", title: "Batı Göl Kıyısı Çardaklı Yürüyüş Yolu", cat: "meydan", desc: "Göl boyunca sıralanan ağaçlı gezinti yolu, sokak lambaları ve kenet çatılı çardaklar." },
    { file: "20_Merkez_4_Simetrik_Bahce_Drone", title: "Merkez 4 Simetrik Bahçe — Drone Çekimi", cat: "bahceler", desc: "Dört simetrik dairesel bahçe, 12 kavisli pavyon ve ana kesişim meydanının hava görünümü." },
    { file: "21_Ana_Bulvar_Goz_Hizasi_Merkez_Fiskiye", title: "Ana Bulvardan Merkez Fıskiyeye Bakış", cat: "bahceler", desc: "Göz hizasında simetrik ana yaya bulvarı, aydınlatma direkleri ve ışıklı merkez fıskiye." },
    { file: "22_Merkez_Fiskiye_Meydani_Yakin_Cekim", title: "Merkez Fıskiye Meydanı Yakın Çekim", cat: "bahceler", desc: "Turkuaz ışıklı merkez fıskiye havuzu ve çevresindeki oturma odakları." },
    { file: "23_Guney_Yarim_Daire_Kafeler_ve_Fiskiyeler", title: "Güney Yarım Daire Kafeler & Fıskiyeler", cat: "bahceler", desc: "Ana aksı çerçeveleyen simetrik yarım daire sosyal kafeler ve ön bahçe fıskiyeleri." },
    { file: "24_Kuzey_Yarim_Daire_Kafeler_ve_Bahceler", title: "Kuzey Yarım Daire Kafeler & Bahçeler", cat: "bahceler", desc: "Kuzey sosyal tesisleri, kavisli pavyonlar ve peyzaj dokusu." },
    { file: "25_Dogu_Bati_Ana_Aks_Bulvar_Aksam", title: "Doğu-Batı Ana Aks Bulvarı Akşam", cat: "bahceler", desc: "Doğudan batıya göl yönüne açılan aydınlatılmış yaya bulvarı." },
    { file: "26_Gol_Kenari_Kavisli_Kafe_ve_Teras", title: "Göl Kenarı Kavisli Kafe & Teras", cat: "sosyal", desc: "Kıyı şeridinde şemsiyeli dış terası ve geniş cam cephesiyle göl kafesi." },
    { file: "27_Cocuk_Oyun_Parki_ve_Salincaklar_Aksam", title: "Çocuk Oyun Parkı & Salıncaklar", cat: "sosyal", desc: "Renkli güvenli EPDM zeminli oyun kuleleri, kaydıraklar ve aile dinlenme alanı." },
    { file: "28_Tenis_Kortu_Projektorlu_Aksam", title: "Projektörlü Akşam Tenis Kortu", cat: "sosyal", desc: "Akşam kullanımına uygun projektörlü profesyonel sert zemin tenis kortu." },
    { file: "29_Otopark_Giris_Bulvari_ve_Dogu_Cephe", title: "Doğu Giriş Bulvarı & Otopark", cat: "sosyal", desc: "Ağaçlandırılmış ziyaretçi otoparkı ve parkın doğu karşılama cephesi." },
    { file: "30_Guney_Bolgesi_Kutuphane_Gol_Final_Kare", title: "Güney Bölgesi — Kütüphane & Göl Final Kare", cat: "genel", desc: "Kütüphane, dairesel meydan ve güney göl koyunu tek karede buluşturan final çekim." }
  ];

  return { projectInfo, panoStops, mapPins, renders };
})();
