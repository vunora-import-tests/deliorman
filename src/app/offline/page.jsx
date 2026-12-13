"use client";

import Image from "next/image";
import AppData from "@data/app.json";
import { getOrdersPhoneDisplay, getOrdersPhoneHref, getReservationsPhoneDisplay, getReservationsPhoneHref } from "@library/siteContact";
import { fetchPageClient, useFields, readVunoraVisitorId, VunoraSections } from "../../lib/vunora";
import { useLocale } from "next-intl";

export default function OfflinePage() {
  const { data: cmsPage } = fetchPageClient("offline", { locale: useLocale(), visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  const sections = {
    image: (f) => (
      /* vunora-anchor: div[0]/image[0] */
      <Image
        src="/img/logo.webp"
        alt={f.app_data_header_logo_alt_1 ?? AppData.header.logo.alt}
        width={180}
        height={60}
        style={{ marginBottom: "2rem", maxWidth: "80vw", height: "auto" }}
      />
    ),
    section: (f) => (
      /* vunora-anchor: div[0]/div[0] */
      <div
        style={{
          fontSize: "3rem",
          marginBottom: "1.5rem",
          opacity: 0.6,
        }}
        aria-hidden="true"
      >
        📡
      </div>
    ),
    section_2: (f) => (
      /* vunora-anchor: div[0]/h1[0] */
      <h1
        style={{
          fontSize: "1.8rem",
          fontWeight: 700,
          marginBottom: "1rem",
          fontFamily: "var(--font-playfair_display), serif",
        }}
      >
        {f.heading_1 ?? 'Няма интернет връзка'}
      </h1>
    ),
    section_3: (f) => (
      /* vunora-anchor: div[0]/p[0] */
      <p
        style={{
          fontSize: "1.1rem",
          marginBottom: "2rem",
          maxWidth: "480px",
          lineHeight: 1.6,
          opacity: 0.8,
        }}
      >
        {f.para_1 ?? 'В момента нямате връзка с интернет. Моля, проверете мрежовата си настройка и опитайте отново.'}
      </p>
    ),
    section_4: (f) => (
      /* vunora-anchor: div[0]/button[0] */
      <button
        onClick={() => window.location.reload()}
        style={{
          padding: "0.75rem 2rem",
          fontSize: "1rem",
          fontWeight: 600,
          color: "#fff",
          backgroundColor: "var(--color-accent, #f39c12)",
          border: "none",
          borderRadius: "var(--radius-md, 8px)",
          cursor: "pointer",
          marginBottom: "2rem",
          transition: "opacity 0.2s ease",
        }}
        onMouseOver={(e) => (e.currentTarget.style.opacity = "0.85")}
        onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
      >
        {f.button_label_1 ?? 'Опитай отново'}
      </button>
    ),
    section_5: (f) => (
      /* vunora-anchor: div[0]/div[1] */
      <div
        style={{
          borderTop: "1px solid var(--color-border, #e5ebef)",
          paddingTop: "1.5rem",
          opacity: 0.7,
          fontSize: "0.95rem",
          lineHeight: 1.8,
        }}
      >
        <p style={{ marginBottom: "0.25rem" }}>
          {f.para_2 ?? 'Можете да ни се обадите директно:'}
        </p>
        <p style={{ marginBottom: "0.25rem" }}>
          {f.para_3 ?? 'Телефон за поръчки:'}{" "}
          <a
            href={getOrdersPhoneHref()}
            style={{
              color: "var(--color-accent, #f39c12)",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            {getOrdersPhoneDisplay()}
          </a>
        </p>
        <p style={{ marginBottom: "0.25rem" }}>
          {f.para_4 ?? 'Телефон за резервации:'}{" "}
          <a
            href={getReservationsPhoneHref()}
            style={{
              color: "var(--color-accent, #f39c12)",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            {getReservationsPhoneDisplay()}
          </a>
        </p>
        <p style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>
          {f.para_5 ?? 'с. Самуил, ул. "Хаджи Димитър" №6, обл. Разград'}
        </p>
      </div>
    ),
  }
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "var(--color-bg, #fcfcfc)",
        color: "var(--color-text, #1a2f33)",
        textAlign: "center",
        padding: "2rem",
        fontFamily: "var(--font-josefin_sans), sans-serif",
      }}
    >
      {/* Logo */}
      {/* Offline icon */}
      {/* Retry button */}
      {/* Contact info */}
      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['image', 'section', 'section_2', 'section_3', 'section_4', 'section_5']} />
    </div>
  );
}
