import React from "react";
import { getLocale, getTranslations } from "next-intl/server";

import AppData from "@data/app.json";

import ScrollHint from "@layouts/scroll-hint/Index";
import Divider from "@layouts/divider/Index";

import PageBanner from "@components/PageBanner";
import PromoVideoSection from "@components/sections/PromoVideo";
import FeaturesSection from "@components/sections/Features";
import ScheduleSection from "@components/sections/Schedule";
import CountersSection from "@components/sections/Counters";
import CallToActionFourSection from "@components/sections/CallToActionFour";
import { buildAlternates } from "@/src/i18n/seo";
import { fetchPage, readFields, vunoraLocale, VunoraSections } from "../../../../lib/vunora";
import { cookies } from "next/headers";

export async function generateMetadata() {
  const t = await getTranslations("meta");
  const locale = await getLocale();
  return {
    title: t("aboutTitle"),
    description: t("aboutDescription"),
    alternates: buildAlternates("/about", locale),
    openGraph: {
      title: t("aboutTitle"),
      description: t("aboutDescription"),
      type: 'website',
    },
  };
}

async function About() {
  const { data: cmsPage } = await fetchPage("about", vunoraLocale(await getLocale()), ((await cookies()).get('vunora_visitor_id') ?? (await cookies()).get('supercms_visitor_id'))?.value);
  const f = readFields(cmsPage);
  const t = await getTranslations("about");

  const sections = {
    tst_dynamic_banner: (f) => (
      /* vunora-anchor: fragment[0]/div[0] */
      <div id="tst-dynamic-banner" className="tst-dynamic-banner">
        <PageBanner
          pageTitle={f.text_1 ?? t("pageTitle")}
          description={f.text_2 ?? t("pageDescription")}
          breadTitle={f.text_3 ?? t("breadTitle")}
        />
      </div>
    ),
    tst_dynamic_content: (f) => (
      /* vunora-anchor: fragment[0]/div[1] */
      <div id="tst-dynamic-content" className="tst-dynamic-content">
        <div className="tst-content-frame">
          <div className="tst-content-box">
            <div className="container tst-p-60-0">
              <ScrollHint />

              <div className="row">
                <div className="col-lg-12">
                  {/* about text */}
                  <div className="tst-mb-60 text-center">
                    <div
                      className="tst-suptitle tst-suptitle-center tst-mb-15"
                      dangerouslySetInnerHTML={{ __html: t.raw("subtitle") }}
                    />
                    <h3 className="tst-mb-30" dangerouslySetInnerHTML={{ __html: t.raw("title") }} />
                    <p className="tst-text tst-mb-30" dangerouslySetInnerHTML={{ __html: t.raw("description") }} />

                    {AppData.social.map((item, key) => (
                      <a
                        href={item.link}
                        target="_blank"
                        title={item.title}
                        className="tst-icon-link"
                        key={`about-social-item-${key}`}
                      >
                        <i className={item.icon}></i>
                      </a>
                    ))}
                  </div>
                  {/* about text end */}
                </div>
              </div>
              
              <PromoVideoSection />
              <Divider />
              <FeaturesSection />
              <Divider />
              
            </div>
          </div>
        </div>
        <br />
              <CallToActionFourSection />
        
        <br />
        <br />
        <div className="tst-content-frame">
          <div className="tst-content-box">
            <div className="container tst-p-60-60">
              <ScheduleSection />
              
              <Divider onlyBottom={0} />
              <CountersSection />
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
}
export default About;
