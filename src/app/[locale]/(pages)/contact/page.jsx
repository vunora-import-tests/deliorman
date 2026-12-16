import React from "react";
import { getLocale, getTranslations } from "next-intl/server";

import { buildAlternates } from "@/src/i18n/seo";

import ScrollHint from "@layouts/scroll-hint/Index";
import Divider from "@layouts/divider/Index";

import PageBanner from "@components/PageBanner";
import ContactInfoSection from "@components/sections/ContactInfo";
import ContactFormSection from "@components/sections/ContactForm";
import { fetchPage, readFields, vunoraLocale, VunoraSections } from "../../../../lib/vunora";
import { cookies } from "next/headers";

export async function generateMetadata() {
  const t = await getTranslations("meta");
  const locale = await getLocale();
  return {
    title: t("contactTitle"),
    description: t("contactDescription"),
    alternates: buildAlternates("/contact", locale),
    openGraph: {
      title: t("contactTitle"),
      description: t("contactDescription"),
      type: 'website',
    },
  };
}

const Contact = async () => {
  const { data: cmsPage } = await fetchPage("contact", vunoraLocale(await getLocale()), ((await cookies()).get('vunora_visitor_id') ?? (await cookies()).get('supercms_visitor_id'))?.value);
  const f = readFields(cmsPage);
  const t = await getTranslations("contact");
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
                        <Divider />
                        <ContactInfoSection />
                        <Divider />
                        <ContactFormSection />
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
export default Contact;
