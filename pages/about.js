    import Head from 'next/head';
    import Link from 'next/link';
    import Layout from '../components/Layout';

    export default function AboutPage() {
        return (
            <Layout>
                <Head>
                    <title>Kurumsal - Karpit Dünyası</title>
                    <link rel="stylesheet" href="/css/style.css" />
                    <link rel="stylesheet" href="/css/about.css" />
                    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" />
                </Head>

                <main>
                    <section className="page-hero">
                        <div className="container">
                            <h1>KURUMSAL</h1>
                            <nav className="breadcrumb">
                                <Link href="/">ANA SAYFA</Link>
                                <span className="separator">/</span>
                                <span>KURUMSAL</span>
                            </nav>
                        </div>
                    </section>

                    <section className="about-content section-padding">
                        <div className="container">
                            <div className="about-section company-profile">
                                <h2>Hakkımızda</h2>
                                <p>Karpit Dünyası, 2025 yılından bu yana sanayi ve endüstri sektöründe hizmet veren, kaliteli ve güvenilir bir malzeme firmasıdır. Kurulduğumuz günden bu yana, müşteri memnuniyetini ve kaliteli hizmet anlayışını temel ilke edinerek sektördeki yerini sağlamlaştırmıştır. Geniş ürün yelpazemizle hızlı ve güvenilir şekilde müşterilerimizin ihtiyaç duyduğu tüm sanayi ekipmanları ve hırdavat çözümlerini tek çatı altında sunmaktadır.</p>
                            </div>

                            <div className="about-section activity-areas">
                                <h2>Faaliyet Alanlarımız</h2>
                                <p>Karpit Dünyası olarak, geniş bir yelpazede sanayi ekipmanları, hırdavat ve endüstriyel çözümler sunmaktayız. Başlıca faaliyet alanlarımız şunlardır:</p>
                                <ul className="kategori-listesi">
                                    <li><Link href="/products?category=1">İran Karpiti Fıçı Karpit 50 kg</Link></li>
                                    <li><Link href="/products?category=1">Çin Karpiti</Link></li>
                                    <li><Link href="/products?category=1">Slovakya Karpiti</Link></li>
                                    <li><Link href="/products?category=1">Karpit Kazanı</Link></li>
                                    <li><Link href="/products?category=1">Kaporta Çektirme Makinesi</Link></li>
                                </ul>
                            </div>

                            <div className="about-section quality-policy">
                                <h2>Kalite Politikamız</h2>
                                <p>Karpit Dünyası olarak kalite politikamızın temelinde; müşteri memnuniyeti, sürekli iyileştirme ve yüksek kalite standartları yer almaktadır. İnşaat, sanayi ve endüstri sektörlerinde faaliyet gösteren müşterilerimize sunduğumuz tüm ürün ve hizmetlerde, üst düzey kaliteyi sağlamak ve beklentilerin ötesine geçmek gayemizdir. Geniş ürün yelpazemizle, yalnızca güvenilir ve performansı kanıtlanmış markalarla çalışıyor, müşterilerimize uzun ömürlü ve güvenilir çözümler sunuyoruz.</p>
                                <p>Alanında uzman ve eğitimli ekibimizle, müşterilerimizin ihtiyaçlarını doğru analiz ediyor, en uygun çözümlerini sunarak müşteri memnuniyetini en üst seviyeye çıkarıyoruz.</p>
                                <p>Kalite, Karpit Dünyası için bir hedef değil, bir yaşam biçimidir.</p>
                            </div>

                            <div className="mission-vision-values">
                                <div className="mvv-item">
                                    <h3>Misyonumuz</h3>
                                    <p>Müşterilerimize yüksek kaliteli, yenilikçi ve güvenilir sanayi ekipmanları ve hırdavat çözümleri sunarak, onların üretim verimliliğini artırmak ve sürdürülebilir başarılarına katkıda bulunmaktır.</p>
                                </div>
                                <div className="mvv-item">
                                    <h3>Vizyonumuz</h3>
                                    <p>Malzeme sektöründe, global ölçekte tanınan ve tercih edilen bir marka olmak; sürekli gelişim ve inovasyonla geleceğin endüstriyel dönüşümüne yön vermektir.</p>
                                </div>
                                <div className="mvv-item">
                                    <h3>Değerlerimiz</h3>
                                    <p>Kalite, Güvenilirlik, İnovasyon, Müşteri Odaklılık, Sürdürülebilirlik, Takım Çalışması ve Etik Değerlere Bağlılık.</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>
            </Layout>
        );
    }


