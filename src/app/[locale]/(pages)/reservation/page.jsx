import React from "react";
import { getLocale, getTranslations } from "next-intl/server";

import ScrollHint from "@layouts/scroll-hint/Index";
import Divider from "@layouts/divider/Index";

import PageBanner from "@components/PageBanner";
import ContactInfoSection from "@components/sections/ContactInfo";
import ReservationFormSection from "@components/sections/ReservationForm";
import { buildAlternates } from "@/src/i18n/seo";
import { fetchPage, readFields, vunoraLocale, VunoraSections } from "../../../../lib/vunora";
import { cookies } from "next/headers";

export async function generateMetadata() {
  const t = await getTranslations("meta");
  const locale = await getLocale();
  return {
    title: t("reservationTitle"),
    description: t("reservationDescription"),
    alternates: buildAlternates("/reservation", locale),
    openGraph: {
      title: t("reservationTitle"),
      description: t("reservationDescription"),
      type: 'website',
    },
  };
}

const Reservation = async () => {
  const { data: cmsPage } = await fetchPage("reservation", vunoraLocale(await getLocale()), ((await cookies()).get('vunora_visitor_id') ?? (await cookies()).get('supercms_visitor_id'))?.value);
  const f = readFields(cmsPage);
  const t = await getTranslations("reservation");
  const sections = {
    tst_dynamic_banner: (f) => (
      /* vunora-anchor: fragment[0]/div[0] */
      <div id="tst-dynamic-banner" className="tst-dynamic-banner">
            <PageBanner pageTitle={f.text_1 ?? t("pageTitle")} description={f.text_2 ?? t("pageDescription")} breadTitle={f.text_3 ?? t("breadTitle")} showMap={1} />
        </div>
    ),
    tst_dynamic_content: (f) => (
      /* vunora-anchor: fragment[0]/div[1] */
      <div id="tst-dynamic-content" className="tst-dynamic-content">
            <div className="tst-content-frame">
                <div className="tst-content-box">
                    <div className="container tst-p-60-60">
                        <ScrollHint />

                        <Divider onlyBottom={0} />
                        <ReservationFormSection />
                        <Divider onlyBottom={0} />
                        <ContactInfoSection />
                        
                    </div>
                </div>
            </div>
        </div>
    ),
  }
  return (
    <>
        <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['tst_dynamic_banner', 'tst_dynamic_content']} />
    </>
  );
};
export default Reservation;
