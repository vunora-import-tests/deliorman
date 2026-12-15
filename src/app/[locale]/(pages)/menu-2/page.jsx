import React from "react";
import { getLocale } from "next-intl/server";

import AppData from "@data/app.json";
import MenuData from "@data/menu.json";

import ScrollHint from "@layouts/scroll-hint/Index";

import PageBanner from "@components/PageBanner";
import MenuFiltered from "@components/menu/MenuFiltered2";
import MenuAIAssistant from "@components/menu/ai/MenuAIAssistant";
import { buildAlternates } from "@/src/i18n/seo";

import { getLegacyPageCopy } from "../pageCopy";
import { fetchPage, readFields, vunoraLocale, VunoraSections } from "../../../../lib/vunora";
import { cookies } from "next/headers";

export async function generateMetadata() {
  const locale = await getLocale();
  const copy = getLegacyPageCopy("menu2", locale);

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: buildAlternates("/menu-2", locale),
    robots: { index: false, follow: false },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      type: "website",
    },
  };
}

const Menu1 = async () => {
  const { data: cmsPage } = await fetchPage("menu-2", vunoraLocale(await getLocale()), ((await cookies()).get("vunora_visitor_id") ?? (await cookies()).get("supercms_visitor_id"))?.value);
  const f = readFields(cmsPage);
  const locale = await getLocale();
  const copy = getLegacyPageCopy("menu2", locale);

  const sections = {
    tst_dynamic_banner: (f) => (
      /* vunora-anchor: fragment[0]/div[0] */
      <div id="tst-dynamic-banner" className="tst-dynamic-banner">
        <PageBanner 
          pageTitle={f.page_title_1 ?? copy.pageTitle}
          description={f.page_description_1 ?? copy.pageDescription}
          breadTitle={f.bread_title_1 ?? copy.breadTitle}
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

              <MenuAIAssistant />

              <MenuFiltered
                categories={MenuData.categories}
              />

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
export default Menu1;
