"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ChatWidget } from "@/components/chat-widget";
import { ForumCountdown } from "@/components/forum-countdown";
import { SiteHeader } from "@/components/site-header";
import {
  conferenceEn,
  conferenceRu,
  forumInfo,
  forumInfoRu,
  organizingCommittee,
  organizingCommitteeRu,
  sponsors,
  venues,
  venuesRu
} from "@/data/forum-data";

type Locale = "ru" | "en";

const navByLocale: Record<Locale, { href: string; label: string }[]> = {
  en: [
    { href: "#about", label: "Conference" },
    { href: "#conference", label: "About" },
    { href: "#committee", label: "Organizing Committee" },
    { href: "#program", label: "Program" },
    { href: "#organizers", label: "Organizers" },
    { href: "#partners", label: "Partners" },
    { href: "#contacts", label: "Contacts" }
  ],
  ru: [
    { href: "#about", label: "Конференция" },
    { href: "#conference", label: "О конференции" },
    { href: "#committee", label: "Оргкомитет" },
    { href: "#program", label: "Программа" },
    { href: "#organizers", label: "Организаторы" },
    { href: "#partners", label: "Партнеры" },
    { href: "#contacts", label: "Контакты" }
  ]
};

const ui = {
  en: {
    brandTitle: "BRICS Preventive Medicine Forum 2026",
    menu: "Menu",
    close: "Close",
    langRu: "Русский",
    langEn: "English",
    heroCta:
      "A contribution to the future of human health starts here. Join us!",
    learnMore: "About Conference",
    officialPortal: "Official BRICS Portal",
    aboutConference: "About Conference",
    goalsTitle: "Goals",
    goalsItems: [
      "Integration of traditional medical systems of BRICS countries (Ayurveda, Siddha, Adyghe practices, traditional Chinese medicine) into modern healthcare.",
      "Standardization and quality assurance in traditional and preventive medicine.",
      "Development of international wellness and medical tourism.",
      "Attracting investment into wellness center infrastructure.",
      "Workforce training and scientific support for integrative medicine.",
      "B2B interaction between natural products manufacturers, clinics, sanatoriums, and tour operators."
    ],
    organizingCommittee: "Organizing Committee",
    programTitle: "Program",
    programLead:
      "The program includes a plenary session, thematic panel discussions, B2B sessions for business, a round table on establishing the BRICS Network of Traditional Medicine Centers, and field sessions in specialized institutions of Kerala.",
    participantsTitle: "Participants",
    participantsText1:
      "Representatives of national and regional authorities from BRICS countries, relevant ministries, heads and experts of clinics and sanatoriums, investors and developers, producers and distributors of natural and herbal products, professional associations, research institutes, and universities are invited to participate.",
    participantsText2:
      "The outcomes are planned to be included in India’s official BRICS 2026 chairmanship track and presented at ministerial meetings on healthcare and tourism.",
    organizersTitle: "Organizers",
    mediaSponsors: "Partners",
    mapTitle: "Forum Map Mockup",
    mapAlt: "Map mockup with India and a location marker",
    contacts: "Contacts",
    visitPortal: "Visit Official BRICS 2026 Portal",
    email: "Email",
    phone: "Phone",
    mediaDesk: "Media Desk",
    address: "Address"
  },
  ru: {
    brandTitle: "Форум БРИКС по превентивной медицине 2026",
    menu: "Меню",
    close: "Закрыть",
    langRu: "Русский",
    langEn: "English",
    heroCta:
      "Вклад в будущее здоровья человечества начинается здесь. Присоединяйтесь!",
    learnMore: "О конференции",
    officialPortal: "Официальный портал BRICS",
    aboutConference: "О конференции",
    goalsTitle: "Цели",
    goalsItems: [
      "интеграция традиционных медицинских систем стран БРИКС (аюрведа, сиддха, адыгские практики, традиционная китайская медицина) в современное здравоохранение;",
      "стандартизация и обеспечение качества традиционной и превентивной медицины;",
      "развитие международного wellness- и медицинского туризма;",
      "привлечение инвестиций в инфраструктуру оздоровительных центров;",
      "подготовка кадров и научное сопровождение интегративной медицины;",
      "B2B-взаимодействие производителей натуральной продукции, клиник, санаториев и туроператоров."
    ],
    organizingCommittee: "Оргкомитет",
    programTitle: "Программа",
    programLead:
      "В программе – пленарное заседание, тематические панельные дискуссии, B2B-сессии для бизнеса, круглый стол по созданию Сети центров традиционной медицины БРИКС, а также выездные сессии в профильные учреждения Кералы.",
    participantsTitle: "К участию приглашаются",
    participantsText1:
      "К участию приглашаются представители органов власти и региональных администраций стран БРИКС, профильных министерств, руководители и эксперты клиник и санаториев, инвесторы и девелоперы, производители и дистрибуторы натуральной и фитопродукции, представители профессиональных ассоциаций, научно-исследовательских институтов и университетов.",
    participantsText2:
      "Итоги мероприятия планируется включить в официальный трек председательства Индии в БРИКС в 2026 году и представить на профильных министерских встречах по здравоохранению и туризму.",
    organizersTitle: "Организаторы",
    mediaSponsors: "Партнеры",
    mapTitle: "Макет карты форума",
    mapAlt: "Макет карты с Индией и меткой локации",
    contacts: "Контакты",
    visitPortal: "Перейти на официальный портал BRICS 2026",
    email: "Почта",
    phone: "Телефон",
    mediaDesk: "Пресс-служба",
    address: "Адрес"
  }
} as const;

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("ru");

  useEffect(() => {
    const saved = window.localStorage.getItem("forum-locale");
    if (saved === "ru" || saved === "en") {
      setLocale(saved);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("forum-locale", locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const copy = ui[locale];
  const info = locale === "ru" ? forumInfoRu : forumInfo;
  const conference = locale === "ru" ? conferenceRu : conferenceEn;
  const localizedCommittee =
    locale === "ru" ? organizingCommitteeRu : organizingCommittee;
  const localizedVenues = locale === "ru" ? venuesRu : venues;
  const mainVenue = localizedVenues[0];

  const heroMetaLine = useMemo(
    () => `${conference.when}, ${conference.where}`,
    [conference.when, conference.where]
  );

  return (
    <>
      <div className="site-bg" />
      <SiteHeader
        logoUrl={info.logoUrl}
        hostedBy={info.hostedBy}
        brandTitle={copy.brandTitle}
        navLinks={navByLocale[locale]}
        locale={locale}
        onLocaleChange={setLocale}
        menuLabel={copy.menu}
        closeLabel={copy.close}
        langRuLabel={copy.langRu}
        langEnLabel={copy.langEn}
      />

      <main>
        <section className="hero-banner" id="about">
          <div className="hero-content">
            <h1>{conference.title}</h1>
            <p className="hero-subtitle">{conference.subtitle}</p>
            <p className="hero-location">{heroMetaLine}</p>
            <p className="hero-intro hero-intro-strong">{copy.heroCta}</p>
            <div className="hero-actions">
              <a href="#conference">{copy.learnMore}</a>
              <a href={info.officialWebsite} target="_blank" rel="noreferrer" className="ghost">
                {copy.officialPortal}
              </a>
            </div>
          </div>

          <ForumCountdown targetDate={info.eventStartIso} />
        </section>

        <section className="section conference" id="conference">
          <article className="panel conference-intro">
            <h2>{copy.aboutConference}</h2>
            {conference.about.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </article>
        </section>

        <section className="section">
          <article className="panel conference-intro">
            <h2>{copy.goalsTitle}</h2>
            <ul>
              {copy.goalsItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </section>

        <section className="section committee" id="committee">
          <h2>{copy.organizingCommittee}</h2>
          <div className="committee-grid">
            {localizedCommittee.map((member) => (
              <article key={member.name} className="participant-card committee-card">
                <div className="avatar-wrap">
                  <Image src={member.photo} alt={member.name} width={300} height={300} />
                </div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="program">
          <article className="panel conference-intro">
            <h2>{copy.programTitle}</h2>
            <p>{copy.programLead}</p>
          </article>
        </section>

        <section className="section">
          <article className="panel conference-intro participation-text">
            <h2>{copy.participantsTitle}</h2>
            <p>{copy.participantsText1}</p>
            <p>{copy.participantsText2}</p>
          </article>
        </section>

        <section className="section" id="organizers">
          <article className="panel conference-intro">
            <h2>{copy.organizersTitle}</h2>
            <ul>
              {conference.organizers.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </section>

        <section className="section partners" id="partners">
          <h2>{copy.mediaSponsors}</h2>
          <div className="partners-strip">
            {sponsors.map((partner) => (
              <a
                key={partner.name}
                href={partner.website}
                target="_blank"
                rel="noreferrer"
                className="partner-badge"
                title={partner.name}
              >
                <img src={partner.logo} alt={`${partner.name} logo`} className="sponsor-logo" loading="lazy" />
                <p>{partner.name}</p>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="section footer" id="contacts">
        <div className="footer-map">
          <h2>{copy.mapTitle}</h2>
          <div className="mock-map-frame">
            <img
              src="https://staticmap.openstreetmap.de/staticmap.php?center=22.9734,78.6569&zoom=4&size=1200x550&markers=28.6169,77.2453,red-pushpin"
              alt={copy.mapAlt}
              className="mock-map-image"
            />
            <div className="mock-map-pin">
              <strong>{mainVenue.name}</strong>
              <span>{mainVenue.city}</span>
            </div>
          </div>
        </div>

        <div className="footer-contacts">
          <h2>{copy.contacts}</h2>
          <p>
            {copy.email}: secretariat@bricsforumindia.org
          </p>
          <p>
            {copy.phone}: +91 11 4100 2026
          </p>
          <p>
            {copy.mediaDesk}: media@bricsforumindia.org
          </p>
          <p>
            {copy.address}: Pragati Maidan, New Delhi 110001, India
          </p>
          <a href={info.officialWebsite} target="_blank" rel="noreferrer">
            {copy.visitPortal}
          </a>
        </div>
      </footer>

      <ChatWidget />
    </>
  );
}
