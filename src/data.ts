import { Product } from './types';

export const CATEGORIES = [
  'Bütün Məhsullar',
  'Noutbuklar və Kompüterlər',
  'Smartfonlar və Planşetlər',
  'Audio və Qulaqlıqlar',
  'Ağıllı Cihazlar',
  'Oyun və Aksesuarlar'
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'QuantumX Pro ANC Simsiz Qulaqlıq',
    category: 'Audio və Qulaqlıqlar',
    price: 299.99,
    originalPrice: 349.99,
    description: 'Hibrid aktiv küyboğma (ANC), fəza audiosu və 50 saatlıq batareya ömrü ilə tamamilə səsin dərinliyinə qərq olun. Kristal təmizlikdə akustika üçün xüsusi drayverlərlə təchiz edilmişdir.',
    rating: 4.8,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=600&q=80'
    ],
    features: [
      'Hibrid Aktiv Küyboğma (42dB-ə qədər yüksək küyboğma)',
      'Dinamik Baş İzləmə Texnologiyalı Fəza Audiosu',
      'Yüksək Çözünürlüklü Akustik Drayverlər (40 mm)',
      'Sürətli doldurma ilə 50 saatlıq simsiz oxutma ömrü',
      'Erqonomik karbon lifli çərçivə və yaddaş köpüklü qulaqlıq yastıqları'
    ],
    specs: [
      { label: 'Drayver Ölçüsü', value: '40 mm Xüsusi Dinamik' },
      { label: 'Tezlik Həssaslığı', value: '4Hz - 40,000Hz' },
      { label: 'Bluetooth Versiyası', value: 'Bluetooth® 5.3' },
      { label: 'Mikrofonlar', value: '6 Külək Küysüz Şüalandırıcı Mikrofon' },
      { label: 'Doldurma Növü', value: 'USB Type-C Sürətli Doldurma (10 dəq = 5 saat)' },
      { label: 'Çəki', value: '250 qram' }
    ],
    stockStatus: 'In Stock',
    isFeatured: true,
    isNew: false
  },
  {
    id: 'prod-2',
    name: 'AeroBook Pro 15.6" Ultra-Nazik Noutbuk',
    category: 'Noutbuklar və Kompüterlər',
    price: 1249.99,
    originalPrice: 1399.99,
    description: 'Düzgün mühəndislik şah əsəri olan AeroBook Pro, olduqca incə CNC alüminium gövdəyə, heyranedici 3.2K OLED Sonsuz Ekrana və ən son nəsil Intel Core i7 prosessoruna malikdir.',
    rating: 4.9,
    reviewsCount: 94,
    image: 'https://images.unsplash.com/photo-1496181130207-933109ceb333?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1496181130207-933109ceb333?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=600&q=80'
    ],
    features: [
      'Möhtəşəm 15.6" 3.2K (3200x2000) OLED ekran, 120Hz yenilənmə tezliyi',
      'Intel® Core™ i7 Evo Prosessor və Intel Iris Xe Qrafik Kartı',
      '16GB LPDDR5X İki Kanallı Yüksək Sürətli RAM',
      '1TB PCIe Gen4 Ultra Sürətli NVMe M.2 SSD',
      'Yüngül dizayn - cəmi 1.29 kq çəki ilə tam metal gövdə'
    ],
    specs: [
      { label: 'Prosessor', value: 'Intel® Core™ i7-1360P (5.0 GHz-ə qədər)' },
      { label: 'Əməliyyat Sistemi', value: 'Windows 11 Home / Linux Dəstəkli' },
      { label: 'Batareya Tutumu', value: '75 Wh Litium Polimer (14 saata qədər)' },
      { label: 'Simsiz Bağlantı', value: 'Wi-Fi 6E (802.11ax), Bluetooth 5.2' },
      { label: 'Giriş Portları', value: '2x Thunderbolt™ 4, 1x USB 3.2, Nano-HDMI, Audio çıxış' },
      { label: 'Klaviatura', value: 'İşıqlandırmalı klaviatura və biometrik barmaq izi skaneri' }
    ],
    stockStatus: 'In Stock',
    isFeatured: true,
    isNew: true
  },
  {
    id: 'prod-3',
    name: 'Vortex Stream OLED Curved Oyun Monitoru',
    category: 'Oyun və Aksesuarlar',
    price: 549.99,
    originalPrice: 649.99,
    description: 'Yüksək dəqiqlikli dinamik oyun təcrübəsinə qərq olun. İnanılmaz 34" 1800R bükük OLED geniş ekranlı monitor və ultra aşağı gecikmə müddəti ilə vizual cavab reaksiyası üst səviyyədədir.',
    rating: 4.7,
    reviewsCount: 78,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=600&q=80'
    ],
    features: [
      '34 düym UltraGeniş (3440 x 1440) 1800R Bükük OLED Panel',
      'Yüksək 240Hz Yenilənmə Tezliyi və ultra sürətli 0.03ms Cavab Müddəti',
      'NVIDIA® G-SYNC® və AMD Auto FreeSync™ Premium Pro Dəstəyi',
      'VESA DisplayHDR True Black 400 və 99% DCI-P3 rəng qamutu',
      'Musiqi və səslərə qarşı həssas aktiv RGB arxa işıqlandırma'
    ],
    specs: [
      { label: 'Ekran Çözünürlüyü', value: 'WQHD UltraWide 3440 x 1440' },
      { label: 'Kontrast Nisbəti', value: '1,500,000:1 (Sonsuz Kontrast)' },
      { label: 'Parlaqlıq', value: '250 nits (Tipik), 1000 nits (Maksimum HDR)' },
      { label: 'Daxili Dinamik', value: 'İnteqrasiya olunmuş 2x 5W DTS Virtual:X Stereo' },
      { label: 'Eleqant Ayaqaltı', value: 'Hündürlüyü, əyilməsi tənzimlənən erqonomik dayaq' },
      { label: 'Qoşulma Portları', value: '2x HDMI 2.1, 1x DisplayPort 1.4, USB qovşağı (3 port)' }
    ],
    stockStatus: 'Low Stock',
    isFeatured: false,
    isNew: false
  },
  {
    id: 'prod-4',
    name: 'Apex Watch Series 5 Ağıllı Saat',
    category: 'Ağıllı Cihazlar',
    price: 249.99,
    originalPrice: 299.99,
    description: 'Şık və güclü bir sağlamlıq köməkçisi. Apex Watch fəaliyyət izləyiciləri tibbi səviyyəli dəqiq sensorlar vasitəsilə kalibrlənmişdir, parlaq Always-On AMOLED ekranı və suya dözümlü qoruyucu zirehi var.',
    rating: 4.6,
    reviewsCount: 165,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?auto=format&fit=crop&w=600&q=80'
    ],
    features: [
      'Always-On AMOLED sapfir şüşəli toxunulmaz ekran',
      'Genişləndirilmiş EKQ, təzyiq, yuxu analizi və SpO2 sensor paneli',
      '110-dan çox idman rejimi, daxili çoxsistemli dəqiq GPS modulu',
      'Bir şarjla 7 günə qədər normal işləmə müddəti və simsiz şarj',
      'IP68 və 5ATM suya davamlılıq dərəcəsi ilə üzgüçülük dəstəyi'
    ],
    specs: [
      { label: 'Ekran Ölçüsü', value: '1.43 düym Always-on AMOLED' },
      { label: 'Material', value: 'Aviasiya alüminium gövdəsi və hipoalergen silikon kəmər' },
      { label: 'Daxili Sensorlar', value: 'Nəbz, qandakı oksigen, EKQ, akselerometr, kompas, barometr' },
      { label: 'Batareya Ömrü', value: 'Normal istifadədə 7 gun / GPS ilə 48 saat ardıcıl' },
      { label: 'Peyk İzlənməsi', value: 'İki tezlikli yüksək dəqiqlikli peyk GPS, GLONASS' },
      { label: 'Uyğunluq', value: 'Android və iOS əməliyyat sistemləri ilə tam inteqrasiya' }
    ],
    stockStatus: 'In Stock',
    isFeatured: true,
    isNew: false
  },
  {
    id: 'prod-5',
    name: 'X-Phon Ultra Titan 5G Smartfon',
    category: 'Smartfonlar və Planşetlər',
    price: 999.99,
    description: 'Yüksək dərəcəli 5-ci sinif titandan hazırlanan X-Phon Ultra Titan, qabaqcıl süni zəka neyron hesablayıcı mühərriki, 120Hz adaptiv AMOLED ekran və möhtəşəm 200MP peşəkar kamera ilə gəlir.',
    rating: 4.9,
    reviewsCount: 218,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1565849906461-0ee26502755e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1573148195900-7845dcb9b127?auto=format&fit=crop&w=600&q=80'
    ],
    features: [
      'Premium Titan Gövdə və arxa mat şüşə örtük',
      'Peşəkar Səviyyəli 200MP Üçlü Kamera, 10x Optik Zoom və AI Redaktor',
      '6.8" Quad-HD+ Dinamik AMOLED 2X, ultra-dəqiq 1Hz - 120Hz LTPO dəstəyi',
      'Ən son nəsil 4nm Səkkiz nüvəli süni zəka prosessoru',
      '5000 mAh Yüksək Tutumlu batareya, 45W Simsiz və Naqilli sürətli şarj'
    ],
    specs: [
      { label: 'Prosessor', value: 'Snapdragon® 8 Gen 3 Xüsusi AI Platforması' },
      { label: 'Yaddaş', value: '12GB RAM + 256GB / 512GB Sürətli Yaddaş' },
      { label: 'Ekran Texnologiyası', value: '6.8 düym QHD+ AMOLED (3120 x 1440, 2600 nits parlaqlıq)' },
      { label: 'Kamera Paneli', value: '200MP Əsas (OIS) f/1.7 + 50MP Periskop 5x + 12MP Genişbucaqlı' },
      { label: 'Şəbəkələr', value: '5G, Wi-Fi 7 Dəstəyi, Bluetooth® 5.4, UWB Simsiz İzləmə' },
      { label: 'Biometrika', value: 'Ekranaltı ultrasəs barmaq izi skaneri + Facelock üz tanıma' }
    ],
    stockStatus: 'In Stock',
    isFeatured: true,
    isNew: true
  },
  {
    id: 'prod-6',
    name: 'Viper Mech Mexaniki Oyun Klaviaturası',
    category: 'Oyun və Aksesuarlar',
    price: 129.99,
    description: 'Hər toxunuşda mexaniki sürəti hiss edin. Asanlıqla dəyişdirilə bilən (Hot-Swappable) mexaniki düymələr, səs uducu daxili metal lövhə və rəngarəng daxili RGB işıqlandırma ilə təchiz olunub.',
    rating: 4.5,
    reviewsCount: 57,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1541140111813-8222e9d90981?auto=format&fit=crop&w=600&q=80'
    ],
    features: [
      'Hot-swappable 5-pin sürətli düymə yuvaları, xüsusi yağlanmış səssiz düymələr',
      '96% Kompakt erqonomik dizayn yerə qənaət edir və rahat idarəetmə təmin edir',
      'Uzunmüddətli davamlı Double-shot OEM PBT düymə qapaqları',
      'Üçrejimli əlaqə: 1ms sürətli 2.4GHz RF simsizi, Bluetooth 5.1 və USB-C naqilli',
      'Akustik səs dərinliyini yaxşılaşdıran rezin mühərrik örtükləri'
    ],
    specs: [
      { label: 'Düymə Seçimi', value: 'Xüsusi yağlanmış hamar mexaniki düymələr (45q təzyiq gücü)' },
      { label: 'Quraşdırılma Konstruksiyası', value: 'Təzyiqi azaldan gasket daxili dayaqlar' },
      { label: 'Düymə Materialı', value: 'Yüksək sıxlığa malik Double-shot PBT material' },
      { label: 'Batareya Tutumu', value: '4000 mAh (işıqlar sönülü olanda 200 saata qədər işləmək)' },
      { label: 'Xüsusi Tətbiq', value: 'Makro və işıqlandırmanı tənzimləmək üçün Viper proqramı' },
      { label: 'Korpus Keyfiyyəti', value: 'Metal fırçalanmış alüminium ərintisi örtüklü korpus' }
    ],
    stockStatus: 'In Stock',
    isFeatured: false,
    isNew: false
  },
  {
    id: 'prod-7',
    name: 'StudioPulse Hi-Res Simsiz Səsləndirici',
    category: 'Audio və Qulaqlıqlar',
    price: 189.99,
    originalPrice: 219.99,
    description: 'Ev və ya çöl şəraitində səs mühitinizi zənginləşdirin. 60W gücündə bi-amplified ikiqat sabvufer bütöv 360 dərəcəlik akustik yayılma ilə gəlir.',
    rating: 4.7,
    reviewsCount: 64,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80'
    ],
    features: [
      'Mükəmməl 360° omnidirectional yüksək dəqiqlikli səs yayılması',
      'Güclü 60W gücləndirici və dərin bas üçün ikiqat passiv radiatorlar',
      'IP67 dərəcəli tam suya və toza davamlı möhkəm silikon örtük',
      'TWS dinamik cütləşdirilməsi: İki kalonkanı eyni anda mükəmməl stereo rejiminə qoşun',
      'Google Assistant və Siri ilə tam səsli idarəetmə'
    ],
    specs: [
      { label: 'Səs Quruluşu', value: '2x 20W Sabvufer, 2x 10W Tviter, ikiqat passiv radiator' },
      { label: 'Tezlik Diapazonu', value: '45Hz - 21,000Hz' },
      { label: 'Simsiz Bağlantı Məsafəsi', value: 'Açıq havada 30 metrə qədər stabil' },
      { label: 'İşləmə Ömrü', value: 'Orta səs səviyyəsində tək şarjla 24 saata qədər' },
      { label: 'Enerji Girişi', value: 'USB-C Sürətli doldurma (15W daxili dəstək)' },
      { label: 'Xarici Qoşulma', value: '3.5 mm AUX kabel girişi mövcuddur' }
    ],
    stockStatus: 'In Stock',
    isFeatured: false,
    isNew: false
  },
  {
    id: 'prod-8',
    name: 'TabX Slate 11" Pro Planşet',
    category: 'Smartfonlar və Planşetlər',
    price: 499.99,
    description: 'Yaradıcı rəsmlər çəkmək və ağır iş yükünü idarə etmək üçün idealdır. Parlaq Liquid Retina IPS paneli xüsusi aktiv qələm təzyiqini tanımaq xüsusiyyətlərinə və böyük enerji tutumuna malikdir.',
    rating: 4.8,
    reviewsCount: 89,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=600&q=80'
    ],
    features: [
      '11-düym Liquid Retina Ekran və adaptive 120Hz ProMotion ekrantəzələnmə',
      'Süni zəka sürətləndiricili güclü Səkkiz Nüvəli yaddasma prosessoru',
      'Aktiv qələmlərlə tam uyğunluq (maqnitli yan bərkidici ilə birlikdə)',
      'Dörd tərəfli ayrıca stereo və əhatəli səs kameraları',
      'Ağıllı enerji idarəetmə funksiyası ilə gün boyu bitməyən batareya'
    ],
    specs: [
      { label: 'Ekran Tipi', value: '11.0 düymlük, IPS Maye Kristal panel (2560 x 1600)' },
      { label: 'Yaddaş Bölməsi', value: '8GB RAM və 128GB yüksək sürətli daxili flash yaddaş' },
      { label: 'Qələm Dəstəyi', value: 'Maqnit daxili simsiz şarj olan xüsusi qələm (ayrıca satılır)' },
      { label: 'Naziklik dərəcəsi', value: 'Cəmi 5.9 mm möhkəm aerokosmik korpus profil' },
      { label: 'Kamera modulu', value: '13MP Avtofokuslu əsas kamera + 8MP geniş bucaqlı ön kamera' },
      { label: 'Təhlükəsizlik', value: 'Biometrik üz tanıma və ağıllı təhlükəsizlik şifrəsi' }
    ],
    stockStatus: 'Out of Stock',
    isFeatured: false,
    isNew: false
  }
];

export const MOCK_REVIEWS = [
  {
    id: 'rev-1',
    userName: 'Əli Məmmədov',
    rating: 5,
    date: '2026-05-12',
    comment: 'Bu məhsul gözləntilərimi tamamilə aşdı! Aktiv küyboğma möhtəşəm çalışır və keyfiyyət çox premium hiss elətdirir. Batareyası həftələrlə məhsuldar işləməyi təmin edir.'
  },
  {
    id: 'rev-2',
    userName: 'Fidan Əliyeva',
    rating: 4,
    date: '2026-06-01',
    comment: 'Yüksək performanslı və aydın ekran. Bir az ağır yüklənmələr altında daxili soyutma mühərriki dərhal işə düşür. Proqram tərtibatçıları üçün tam idealdır.'
  },
  {
    id: 'rev-3',
    userName: 'Kənan Bağırov',
    rating: 5,
    date: '2026-06-15',
    comment: 'Monitorun rəngləri inanılmaz parlaqdır. 1800R bükük OLED ekran oyunlarda tam fərqli bir atmosfer bəxş edir. Hər bir qəpiyinə dəyər olan əla cihazdır.'
  }
];

export const ABOUT_TEAM = [
  { name: 'Dr. Evelyn Rhodes', role: 'Baş İcraçı Direktor (CEO)', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80' },
  { name: 'Kaelen Vance', role: 'Baş Aparat Konstruktoru', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80' },
  { name: 'Aria Thompson', role: 'Keyfiyyətə Nəzarət Dep. Rəhbəri', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' }
];
