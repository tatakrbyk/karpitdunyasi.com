import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/Layout';

export default function ContactPage() {
    return (
        <Layout>
            <Head>
                <title>İletişim - Karpit Dünyası</title>
                <link rel="stylesheet" href="/css/style.css" />
                <link rel="stylesheet" href="/css/contact.css" />
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" />
            </Head>
            <main>
                <section className="page-hero">
                    <div className="container">
                        <h1>İLETİŞİM</h1>
                        <nav className="breadcrumb">
                            <ul>
                                <li><Link href="/">ANA SAYFA</Link></li>
                                <li>İLETİŞİM</li>
                            </ul>
                        </nav>
                    </div>
                </section>

                <section className="contact-content section-padding">
                    <div className="container">
                        <div className="contact-info-blocks">
                            <div className="info-block">
                                <i className="fas fa-map-marker-alt"></i>
                                <h3>Adres</h3>
                                <p>Organize Sanayi Bölgesi Keresteciler Sitesi 1. Blok No:1 Konya/TÜRKİYE</p>
                            </div>
                            <div className="info-block">
                                <i className="fas fa-phone-alt"></i>
                                <h3>Telefon</h3>
                                <p><a href="tel:+905428242845">+90 542 824 28 45</a></p>
                            </div>
                            <div className="info-block">
                                <i className="fas fa-envelope"></i>
                                <h3>E-posta</h3>
                                <p><a href="mailto:karpitdunyasi@gmail.com">karpitdunyasi@gmail.com</a></p>
                            </div>
                        </div>

                        <div className="contact-form-and-map">
                            <div className="contact-form">
                                <h2>Bize Ulaşın</h2>
                                <form action="#" method="POST">
                                    <div className="form-group">
                                        <input type="text" name="name" placeholder="Adınız Soyadınız *" required />
                                    </div>
                                    <div className="form-group">
                                        <input type="email" name="email" placeholder="E-posta Adresiniz *" required />
                                    </div>
                                    <div className="form-group">
                                        <input type="text" name="subject" placeholder="Konu *" required />
                                    </div>
                                    <div className="form-group">
                                        <textarea name="message" rows="6" placeholder="Mesajınız *" required></textarea>
                                    </div>
                                    <button type="submit" className="btn btn-primary">GÖNDER</button>
                                </form>
                            </div>
                            <div className="contact-map">
                                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3166.746091218588!2d32.486790915309355!3d37.96205937972412!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d0813f6b8c93a1%3A0xc3f5b7e2a9b3a7a9!2sKonya%20Organize%20Sanayi%20B%C3%B6lgesi!5e0!3m2!1str!2str!4v1678901234567!5m2!1str!2str" width="600" height="450" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    );
}


