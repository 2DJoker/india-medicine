"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ChatWidget } from "@/components/chat-widget";
import { ForumCountdown } from "@/components/forum-countdown";
import { NewsCarousel } from "@/components/news-carousel";
import { SiteHeader } from "@/components/site-header";
import {
  bricsCountries,
  bricsCountriesRu,
  conferenceEn,
  conferenceRu,
  forumInfo,
  forumInfoRu,
  goals,
  goalsRu,
  keyTopics,
  keyTopicsRu,
  news,
  newsRu,
  organizingCommittee,
  organizingCommitteeRu,
  participants,
  participantsRu,
  pillars,
  pillarsRu,
  sponsors,
  venues,
  venuesRu
} from "@/data/forum-data";

type Locale = "ru" | "en";

const navByLocale: Record<Locale, { href: string; label: string }[]> = {
  en: [
    { href: "#history", label: "History" },
    { href: "#conference", label: "Conference" },
    { href: "#participants", label: "For participants" },
    { href: "#committee", label: "Organizing Committee" },
    { href: "#registration", label: "Registration" },
    { href: "#speakers", label: "Speakers" },
    { href: "#program", label: "Program" },
    { href: "#about", label: "About Forum" },
    { href: "/articles/cv-chandy-oommen", label: "Chandy Oommen CV" }
  ],
  ru: [
    { href: "#history", label: "История" },
    { href: "#conference", label: "Конференция" },
    { href: "#participants", label: "Участникам" },
    { href: "#committee", label: "Оргкомитет" },
    { href: "#registration", label: "Регистрация" },
    { href: "#speakers", label: "Спикеры" },
    { href: "#program", label: "Программа" },
    { href: "#about", label: "О форуме" },
    { href: "/articles/cv-chandy-oommen", label: "CV Chandy Oommen" }
  ]
};

const ui = {
  en: {
    brandTitle: "BRICS Preventive Medicine Forum 2026",
    menu: "Menu",
    close: "Close",
    langRu: "Русский",
    langEn: "English",
    heroKicker: "II BRICS India Forum",
    heroIntro:
      "Join the international dialogue on preventive and traditional medicine with representatives of BRICS countries, experts, diplomats, and business leaders.",
    location: "Venue",
    learnMore: "Conference Program",
    officialPortal: "Official BRICS Portal",
    forumOverview: "Forum Overview",
    conferenceSection: "International Conference",
    conferenceAbout: "About the Conference",
    conferenceGoals: "Goals",
    conferenceProgram: "Key Themes and Program",
    conferenceOpportunities: "Opportunities",
    conferenceOrganizers: "Organizers",
    whenLabel: "When",
    whereLabel: "Where",
    formatLabel: "Format",
    latestNews: "Latest News",
    galleryTitle: "Forum Photo Highlights",
    gallerySubtitle:
      "Selected visuals from the project media folder used for the website design and presentation.",
    profileCardTitle: "Featured Profile",
    profileCardText:
      "Read the full profile and professional background of Chandy Oommen in a dedicated article page.",
    profileButton: "Open Chandy Oommen CV",
    prevNews: "Prev",
    nextNews: "Next",
    forumGoals: "Forum Goals",
    forumObjectives: "Forum Objectives",
    coreObjectives: "Core Objectives",
    programTracks: "Program Tracks",
    keynoteSpeakers: "Keynote Speakers",
    organizingCommittee: "Organizing Committee",
    delegations: "Delegations by Country",
    allCountries: "All BRICS Member Countries",
    mediaSponsors: "Media Sponsors",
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
    heroKicker: "II Форум БРИКС Индия",
    heroIntro:
      "Присоединяйтесь к международному диалогу по превентивной и традиционной медицине с участием стран БРИКС, экспертов, дипломатов и лидеров бизнеса.",
    location: "Площадка",
    learnMore: "Программа конференции",
    officialPortal: "Официальный портал BRICS",
    forumOverview: "Обзор форума",
    conferenceSection: "Международная конференция",
    conferenceAbout: "О конференции",
    conferenceGoals: "Цели",
    conferenceProgram: "Ключевые темы и программа",
    conferenceOpportunities: "Возможности",
    conferenceOrganizers: "Организаторы",
    whenLabel: "Когда",
    whereLabel: "Где",
    formatLabel: "Формат",
    latestNews: "Последние новости",
    galleryTitle: "Фотоматериалы форума",
    gallerySubtitle:
      "Подборка визуальных материалов из папки проекта, использованных в дизайне и презентации сайта.",
    profileCardTitle: "Рекомендуемый профиль",
    profileCardText:
      "Откройте отдельную страницу со структурированным CV и профессиональным опытом Chandy Oommen.",
    profileButton: "Открыть CV Chandy Oommen",
    prevNews: "Назад",
    nextNews: "Вперед",
    forumGoals: "Цели форума",
    forumObjectives: "Задачи форума",
    coreObjectives: "Ключевые задачи",
    programTracks: "Тематические треки",
    keynoteSpeakers: "Ключевые спикеры",
    organizingCommittee: "Оргкомитет",
    delegations: "Делегации по странам",
    allCountries: "Все страны БРИКС",
    mediaSponsors: "Медиа-спонсоры",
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
  const localizedPillars = locale === "ru" ? pillarsRu : pillars;
  const localizedGoals = locale === "ru" ? goalsRu : goals;
  const localizedTopics = locale === "ru" ? keyTopicsRu : keyTopics;
  const localizedNews = locale === "ru" ? newsRu : news;
  const localizedCountries = locale === "ru" ? bricsCountriesRu : bricsCountries;
  const localizedCommittee =
    locale === "ru" ? organizingCommitteeRu : organizingCommittee;
  const localizedParticipants = locale === "ru" ? participantsRu : participants;
  const localizedVenues = locale === "ru" ? venuesRu : venues;

  const mainVenue = localizedVenues[0];
  const galleryImages = [
    "/img/IMG-20250916-WA0184.jpg",
    "/img/IMG-20250916-WA0034.jpg",
    "/img/IMG-20250916-WA0029.jpg",
    "/img/IMG-20250916-WA0037.jpg",
    "/img/IMG-20250916-WA0035.jpg",
    "/img/IMG-20250916-WA0039.jpg",
    "/img/IMG-20250916-WA0051.jpg",
    "/img/IMG-20250916-WA0078.jpg",
    "/img/IMG-20250916-WA0079.jpg",
    "/img/IMG-20250916-WA0089.jpg",
    "/img/IMG-20250916-WA0090.jpg",
    "/img/IMG-20250916-WA0102.jpg.webp",
    "/img/IMG-20250916-WA0104.jpg",
    "/img/IMG-20250916-WA0107.jpg",
    "/img/IMG-20250916-WA0186.jpg"
  ];

  const heroMetaLine = useMemo(
    () => `${copy.whenLabel}: ${conference.when} | ${copy.whereLabel}: ${conference.where}`,
    [conference.when, conference.where, copy.whenLabel, copy.whereLabel]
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
            <p className="hero-kicker">{copy.conferenceSection}</p>
            <h1>{conference.title}</h1>
            {conference.subtitle ? <p className="hero-subtitle">{conference.subtitle}</p> : null}
            <p className="hero-intro">{copy.heroIntro}</p>
            <p className="hero-location">{heroMetaLine}</p>
            <div className="hero-actions" id="registration">
              <a href="#conference">{copy.learnMore}</a>
              <a href={info.officialWebsite} target="_blank" rel="noreferrer" className="ghost">
                {copy.officialPortal}
              </a>
            </div>
          </div>

          <ForumCountdown targetDate={info.eventStartIso} />
        </section>

        <section className="section visual-section">
          <article className="panel visual-head">
            <h2>{copy.galleryTitle}</h2>
            <p>{copy.gallerySubtitle}</p>
          </article>

          <div className="visual-grid">
            {galleryImages.map((src) => (
              <article key={src} className="visual-card">
                <img src={src} alt="Forum visual" loading="lazy" />
              </article>
            ))}
          </div>

          <article className="panel profile-cta">
            <h3>{copy.profileCardTitle}</h3>
            <p>{copy.profileCardText}</p>
            <Link href="/articles/cv-chandy-oommen">{copy.profileButton}</Link>
          </article>
        </section>

        <section className="section conference" id="conference">
          <article className="panel conference-intro">
            {conference.subtitle ? (
              <p className="conference-kicker">{conference.subtitle}</p>
            ) : null}
            <h2>{conference.title}</h2>
            <p className="conference-invite">{conference.invite}</p>
            <div className="conference-meta">
              <div>
                <span>{copy.whenLabel}</span>
                <p>{conference.when}</p>
              </div>
              <div>
                <span>{copy.whereLabel}</span>
                <p>{conference.where}</p>
              </div>
              <div>
                <span>{copy.formatLabel}</span>
                <p>{conference.format}</p>
              </div>
            </div>
          </article>

          <div className="conference-grid">
            <article className="panel conference-block">
              <h3>{copy.conferenceAbout}</h3>
              {conference.about.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </article>

            <article className="panel conference-block">
              <h3>{copy.conferenceGoals}</h3>
              <ul>
                {conference.goals.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="panel conference-block">
              <h3>{copy.conferenceProgram}</h3>
              <ol>
                {conference.program.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </article>

            <article className="panel conference-block">
              <h3>{copy.conferenceOpportunities}</h3>
              <ul>
                {conference.opportunities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3 className="conference-organizers-title">{copy.conferenceOrganizers}</h3>
              <ul>
                {conference.organizers.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="section story-grid" id="history">
          <article className="story-card">
            <h2>{copy.forumOverview}</h2>
            <p>{info.article}</p>
            <p>{info.article2}</p>
            <p>{info.description}</p>
          </article>

          <aside className="panel">
            <h2>{copy.latestNews}</h2>
            <NewsCarousel
              items={localizedNews}
              prevLabel={copy.prevNews}
              nextLabel={copy.nextNews}
            />
          </aside>
        </section>

        <section className="section pillars" id="program">
          <h2>{copy.forumGoals}</h2>
          <div className="pillars-grid">
            {localizedPillars.map((pillar) => (
              <article key={pillar.title} className="pillar-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section objectives">
          <h2>{copy.forumObjectives}</h2>
          <div className="objectives-grid">
            <article className="panel">
              <h3>{copy.coreObjectives}</h3>
              <ul>
                {localizedGoals.map((goal) => (
                  <li key={goal}>{goal}</li>
                ))}
              </ul>
            </article>

            <article className="panel">
              <h3>{copy.programTracks}</h3>
              <ul>
                {localizedTopics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="section speakers" id="speakers">
          <h2>{copy.keynoteSpeakers}</h2>
          <div className="speakers-grid">
            {localizedParticipants.slice(0, 8).map((person) => (
              <article key={`${person.country}-${person.delegate}`} className="speaker-card">
                <div className="avatar-wrap">
                  <Image
                    src={person.photo}
                    alt={`${person.delegate}, ${person.country}`}
                    width={260}
                    height={280}
                  />
                </div>
                <p className="country">{person.country}</p>
                <h3>{person.delegate}</h3>
                <p>{person.role}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section participants" id="participants">
          <h2>{copy.delegations}</h2>
          <div className="participants-grid">
            {localizedParticipants.map((person) => (
              <article key={`${person.country}-${person.delegate}`} className="participant-card">
                <div className="avatar-wrap">
                  <Image
                    src={person.photo}
                    alt={`${person.delegate}, ${person.country}`}
                    width={240}
                    height={260}
                  />
                </div>
                <h3>{person.delegate}</h3>
                <p className="country">{person.country}</p>
                <p>{person.role}</p>
              </article>
            ))}
          </div>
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

        <section className="section countries" id="countries">
          <h2>{copy.allCountries}</h2>
          <div className="flags-grid">
            {localizedCountries.map((country) => (
              <article key={country.code} className="flag-card">
                <img
                  src={`https://flagcdn.com/w160/${country.code}.png`}
                  alt={`${country.name} flag`}
                  loading="lazy"
                />
                <p>{country.name}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section partners">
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
          <div className="map-places">
            <article className="map-place">
              <strong>
                {mainVenue.city}: {mainVenue.name}
              </strong>
              <p>{mainVenue.address}</p>
            </article>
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
