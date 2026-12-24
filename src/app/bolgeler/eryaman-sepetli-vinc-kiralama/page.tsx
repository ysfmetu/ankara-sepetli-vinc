import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  MessageCircle,
  MapPin,
  ChevronRight,
  Building2,
  Trees,
  Home,
  Store,
  ArrowRight,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';

import { getMetadataAlternates, getCanonicalUrl } from '@/lib/seo-utils';
import { SEO_CONFIG } from '@/config/seo';

export const metadata: Metadata = {
  title: 'Eryaman Sepetli Vinç Kiralama | Operatörlü Hizmet',
  description:
    'Ankara Eryaman’da dış cephe tamiratı, cam temizliği, ağaç budama ve tabela montajı için operatörlü sepetli vinç kiralama. Hemen arayın: 0551 606 68 78',
  alternates: getMetadataAlternates('/bolgeler/eryaman-sepetli-vinc-kiralama'),
  openGraph: {
    title: 'Eryaman Sepetli Vinç Kiralama | Operatörlü Hizmet',
    description:
      'Eryaman’da dış cephe tamiratı, cam temizliği, ağaç budama ve tabela montajı için sepetli vinç kiralama. 0551 606 68 78',
    url: getCanonicalUrl('/bolgeler/eryaman-sepetli-vinc-kiralama'),
  },
};

const serviceLinks = [
  { title: 'Sepetli Vinç Kiralama', href: '/hizmetler/sepetli-vinc-kiralama' },
  { title: 'Operatörlü Vinç Kiralama', href: '/hizmetler/operatorlu-vinc-kiralama' },
  { title: 'Cephe Temizliği İçin Sepetli Vinç', href: '/hizmetler/cephe-temizligi-sepetli-vinc' },
  { title: 'Tabela ve Reklam Montajı', href: '/hizmetler/tabela-montaj' },
  { title: 'Saatlik Vinç Kiralama', href: '/hizmetler/saatlik-vinc-kiralama' },
  { title: 'Günlük Vinç Kiralama', href: '/hizmetler/gunluk-vinc-kiralama' },
];

const useCases = [
  {
    icon: Building2,
    title: 'Dış Cephe Tamiratı ve Bakım',
    description:
      'Konut sitelerinde cephe onarımı, boya, mantolama düzeltmeleri ve cam temizliği için yüksek erişim.',
  },
  {
    icon: Home,
    title: 'Çatı, Oluk ve Aydınlatma',
    description:
      'Çatı ve yağmur oluğu tamiri, yüksek aydınlatma bakımı ve benzeri teknik müdahaleler.',
  },
  {
    icon: Trees,
    title: 'Ağaç Budama ve Peyzaj',
    description:
      'Site içi ve villa bahçelerinde erişilmesi zor yüksek dalların kontrollü budama çalışmaları.',
  },
  {
    icon: Store,
    title: 'Tabela ve Reklam Montajı',
    description:
      'Mağaza tabelası, cephe reklam uygulamaları ve dış mekân montaj işlerinde platform desteği.',
  },
];

const faqs = [
  {
    q: 'Eryaman’da sepetli vinç ne kadar sürede gelir?',
    a: 'Ulaşım süresi çalışma konumuna, trafik durumuna ve araç uygunluğuna göre değişir. Güncel planlama ve tahmini varış süresi için telefon veya WhatsApp üzerinden bilgi alabilirsiniz.',
  },
  {
    q: 'Konut sitesi içinde çalışma yapılabilir mi?',
    a: 'Evet. Araç giriş alanı, zemin koşulları ve çalışma mesafesi uygunsa site ve apartman içlerinde kurulum yapılabilir. İş öncesinde saha fotoğrafı paylaşmanız planlamayı kolaylaştırır.',
  },
  {
    q: 'Saatlik veya günlük kiralama seçeneği var mı?',
    a: 'Evet. Kısa süreli montaj ve bakım işleri için saatlik, dış cephe tamiratı ve uzun süren site çalışmaları için günlük kiralama planlanabilir.',
  },
  {
    q: 'Eryaman sepetli vinç fiyatları neye göre belirlenir?',
    a: 'Fiyatlandırma; çalışma yüksekliği, kiralama süresi, işin niteliği ve saha koşullarına göre belirlenir. Net teklif için WhatsApp hattımızdan konum ve fotoğraf iletebilirsiniz.',
  },
];

export default function EryamanPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Eryaman Sepetli Vinç Kiralama',
        provider: {
          '@id': `${SEO_CONFIG.baseUrl}/#business`,
        },
        telephone: '+905516066878',
        areaServed: [
          { '@type': 'City', name: 'Eryaman' },
          { '@type': 'City', name: 'Etimesgut' },
          { '@type': 'City', name: 'Ankara' },
        ],
        serviceType: 'Sepetli Vinç Kiralama',
        description:
          'Eryaman, Etimesgut ve Bağlıca çevresinde dış cephe tamiratı, cam temizliği, ağaç budama ve tabela montajı için operatörlü sepetli vinç kiralama hizmeti.',
        url: getCanonicalUrl('/bolgeler/eryaman-sepetli-vinc-kiralama'),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SEO_CONFIG.baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Bölgeler', item: `${SEO_CONFIG.baseUrl}/bolgeler` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Eryaman Sepetli Vinç Kiralama',
            item: getCanonicalUrl('/bolgeler/eryaman-sepetli-vinc-kiralama'),
          },
        ],
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main className="flex-grow pt-24 pb-0">
        {/* 1. HERO */}
        <section className="relative bg-gray-900 text-white overflow-hidden py-14 md:py-20">
          <div className="absolute inset-0 opacity-40">
            <Image
              src="/images/blog/ankara-eryaman-36-metre-sepetli-vinc-kiralama.webp"
              alt="Eryaman sepetli vinç kiralama"
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-teal-900 via-gray-900/90 to-transparent" />
          </div>

          <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="[&_ol]:text-gray-300 [&_a]:text-gray-300 [&_a:hover]:text-white [&_span]:text-white [&_span]:font-semibold [&_svg]:text-gray-400">
                <Breadcrumb
                  items={[
                    { label: 'Ana Sayfa', href: '/' },
                    { label: 'Bölgeler', href: '/bolgeler' },
                    { label: 'Eryaman', href: '/bolgeler/eryaman-sepetli-vinc-kiralama' },
                  ]}
                />
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white mt-5 mb-4 tracking-tight leading-tight">
                Eryaman Sepetli Vinç Kiralama
              </h1>
              <p className="text-base md:text-lg text-gray-200 mb-8 max-w-3xl leading-relaxed">
                Ankara Etimesgut’a bağlı <strong>Eryaman</strong>, Bağlıca ve Elvankent çevresinde
                konut siteleri ve ticari yapılar için{' '}
                <Link
                  href="/hizmetler/operatorlu-vinc-kiralama"
                  className="text-teal-300 hover:text-white underline font-medium"
                >
                  operatörlü sepetli vinç
                </Link>{' '}
                hizmeti sunuyoruz. Dış cephe tamiratı, cam temizliği, ağaç budama, çatı bakımı ve
                tabela montajında sahaya uygun araçla saatlik veya günlük destek sağlıyoruz.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <a
                  href="tel:05516066878"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-white hover:bg-primary-dark px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-primary/30"
                >
                  <Phone size={20} /> Hemen Ara: 0551 606 68 78
                </a>
                <a
                  href="https://wa.me/905516066878"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#25D366] text-white hover:bg-[#1ebd5a] px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-green-500/30"
                >
                  <MessageCircle size={20} /> WhatsApp Teklif Al
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. TAMAMLANAN ÇALIŞMALAR */}
        <section className="py-14 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                Tamamlanan Çalışmalar
              </h2>
              <p className="text-gray-600 text-lg">
                Eryaman ve yakın çevresinde gerçekleştirdiğimiz gerçek saha çalışmaları.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link
                href="/blog/eryaman-36-metre-sepetli-vinc-dis-cephe-tamirati"
                className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm border border-gray-200 hover:border-teal-500 hover:shadow-md transition-all flex flex-col group"
              >
                <div className="relative h-64 w-full overflow-hidden bg-gray-950">
                  <Image
                    src="/images/blog/ankara-eryaman-36-metre-sepetli-vinc-kiralama.webp"
                    alt="Eryaman 36 metre sepetli vinç ile dış cephe tamiratı"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="inline-block px-3 py-1 bg-teal-100 text-teal-800 text-xs font-bold rounded-full mb-3 self-start">
                    Eryaman
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Eryaman – 36 Metre Sepetli Vinç ile Dış Cephe Tamiratı
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                    Eryaman&apos;da bulunan bir konut sitesinin dış cephe tamir ve tadilat işlemleri
                    için 36 metrelik sepetli vinç ile tam günlük çalışma gerçekleştirildi.
                  </p>
                  <span className="inline-flex items-center gap-1 text-teal-700 font-bold text-sm">
                    Çalışma detaylarını incele <ArrowRight size={16} />
                  </span>
                </div>
              </Link>

              <Link
                href="/blog/baglica-villa-bolgesinde-agac-budama-calismasi"
                className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm border border-gray-200 hover:border-teal-500 hover:shadow-md transition-all flex flex-col group"
              >
                <div className="relative h-64 w-full overflow-hidden bg-gray-100">
                  <Image
                    src="/images/blog/baglica-agac-budama-cover.png"
                    alt="Bağlıca villa bölgesinde sepetli vinç ile ağaç budama çalışması"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="inline-block px-3 py-1 bg-teal-100 text-teal-800 text-xs font-bold rounded-full mb-3 self-start">
                    Bağlıca / Etimesgut
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Bağlıca Villa Bölgesinde Ağaç Budama Çalışması
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                    Eryaman&apos;a komşu Bağlıca villa bölgesinde yüksek ağaçlara yönelik sepetli
                    vinç destekli budama çalışmamızı inceleyin.
                  </p>
                  <span className="inline-flex items-center gap-1 text-teal-700 font-bold text-sm">
                    Gerçek çalışmayı incele <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* 3. KULLANIM ALANLARI + HİZMET LİNKLERİ */}
        <section className="py-14 bg-gray-50 border-b border-gray-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                Eryaman&apos;da Sepetli Vinç Hizmetleri
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Kiralama bedelini etkileyen unsurlar için{' '}
                <Link
                  href="/sepetli-vinc-kiralama-fiyatlari"
                  className="text-teal-700 font-semibold underline hover:text-teal-900"
                >
                  sepetli vinç kiralama fiyatları
                </Link>{' '}
                sayfamızı inceleyebilirsiniz.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
              {useCases.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm"
                  >
                    <div className="bg-teal-100 w-12 h-12 rounded-xl flex items-center justify-center text-teal-700 mb-4">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {serviceLinks.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="bg-white border border-gray-200 p-5 rounded-xl hover:border-teal-500 hover:shadow-md transition-all flex items-center justify-between group"
                >
                  <span className="font-bold text-gray-800 group-hover:text-teal-700 transition-colors">
                    {service.title}
                  </span>
                  <ChevronRight
                    size={18}
                    className="text-gray-400 group-hover:text-teal-700 shrink-0"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 4. ETİMESGUT BAĞLANTISI */}
        <section className="py-10 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 bg-teal-50 border border-teal-100 rounded-2xl">
              <div className="flex items-center gap-3 text-gray-800">
                <div className="bg-teal-600 text-white p-2 rounded-full shrink-0 hidden sm:block">
                  <MapPin size={20} />
                </div>
                <p className="font-medium text-sm md:text-base">
                  Etimesgut ilçesinin tamamındaki vinç hizmetleri ve diğer saha çalışmaları için
                  ilçe sayfamızı inceleyebilirsiniz.
                </p>
              </div>
              <Link
                href="/bolgeler/etimesgut-sepetli-vinc-kiralama"
                className="shrink-0 font-bold bg-white border-2 border-teal-600 text-teal-700 hover:bg-teal-600 hover:text-white px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 text-sm"
              >
                Etimesgut Sepetli Vinç <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* 5. SIKÇA SORULAN SORULAR */}
        <section className="py-14 bg-gray-50 border-b border-gray-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">
              Sıkça Sorulan Sorular
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group bg-white border border-gray-200 rounded-2xl [&_summary::-webkit-details-marker]:hidden shadow-sm"
                >
                  <summary className="flex items-center justify-between cursor-pointer p-5 font-bold text-gray-900 group-hover:text-teal-700 transition-colors">
                    {faq.q}
                    <span className="transition group-open:rotate-180 bg-gray-50 p-1.5 rounded-full border border-gray-100 text-gray-400 group-hover:text-teal-700 shrink-0 ml-4">
                      <svg
                        fill="none"
                        height="20"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        viewBox="0 0 24 24"
                        width="20"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                  </summary>
                  <div className="px-5 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-4 text-sm md:text-base">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* MOBİL STICKY BAR */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.15)] z-[100] flex p-2 gap-2">
        <a
          href="tel:05516066878"
          className="flex-1 bg-teal-600 hover:bg-teal-700 text-white flex flex-col items-center justify-center py-2.5 rounded-xl transition-colors"
        >
          <Phone size={22} className="mb-1" />
          <span className="text-xs font-extrabold uppercase tracking-wide">Ara</span>
        </a>
        <a
          href="https://wa.me/905516066878"
          target="_blank"
          rel="noreferrer"
          className="flex-1 bg-[#25D366] hover:bg-[#1ebd5a] text-white flex flex-col items-center justify-center py-2.5 rounded-xl transition-colors"
        >
          <MessageCircle size={22} className="mb-1" />
          <span className="text-xs font-extrabold uppercase tracking-wide">WhatsApp</span>
        </a>
      </div>
      <div className="h-[72px] md:hidden w-full bg-transparent" />
    </div>
  );
}
