import React from "react";
import { getLocale } from "next-intl/server";

import AppData from "@data/app.json";

import ScrollHint from "@layouts/scroll-hint/Index";
import Divider from "@layouts/divider/Index";

import PageBanner from "@components/PageBanner";
import ContactInfoSection from "@components/sections/ContactInfo";
import ReservationOpenTableSection from "@components/sections/ReservationOpenTable";
import { buildAlternates } from "@/src/i18n/seo";

import { getLegacyPageCopy } from "../pageCopy";
import { fetchPage, readFields, vunoraLocale, VunoraSections } from "../../../../lib/vunora";
import { cookies } from "next/headers";

export async function generateMetadata() {
  const locale = await getLocale();
  const copy = getLegacyPageCopy("reservation2", locale);

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: buildAlternates("/reservation-2", locale),
    robots: { index: false, follow: false },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      type: "website",
    },
  };
}

const Reservation2 = async () => {
  const { data: cmsPage } = await fetchPage("reservation-2", vunoraLocale(await getLocale()), ((await cookies()).get('vunora_visitor_id') ?? (await cookies()).get('supercms_visitor_id'))?.value);
  const f = readFields(cmsPage);
  const locale = await getLocale();
  const copy = getLegacyPageCopy("reservation2", locale);

  const sections = {
    tst_dynamic_banner: (f) => (
      /* vunora-anchor: fragment[0]/div[0] */
      <div id="tst-dynamic-banner" className="tst-dynamic-banner">
            <PageBanner
              pageTitle={f.page_title_1 ?? copy.pageTitle}
              description={f.page_description_1 ?? copy.pageDescription}
              breadTitle={f.bread_title_1 ?? copy.breadTitle}
              showMap={1}
            />
        </div>
    ),
    tst_dynamic_content: (f) => (
      /* vunora-anchor: fragment[0]/div[1] */
      <div id="tst-dynamic-content" className="tst-dynamic-content">
            <div className="tst-content-frame">
                <div className="tst-content-box">
                    <div className="container tst-p-60-60">
                        <ScrollHint />

                        <ReservationOpenTableSection />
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
export default Reservation2;
