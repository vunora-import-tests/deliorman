import React from "react";
import { getTranslations } from "next-intl/server";

import PageBanner from "@components/PageBanner";
import QRMenuTool from "@components/menu/qr/QRMenuTool";
import { fetchPage, readFields, vunoraLocale, VunoraSections } from "../../../../lib/vunora";
import { getLocale } from "next-intl/server";
import { cookies } from "next/headers";

export async function generateMetadata() {
  const t = await getTranslations("qrMenu");
  return {
    title: t("title"),
    description: t("description"),
    // Internal staff tool — keep it out of search engines.
    robots: { index: false, follow: false },
  };
}

const QRMenuPage = async () => {
  const { data: cmsPage } = await fetchPage("qr-menu", vunoraLocale(await getLocale()), ((await cookies()).get('vunora_visitor_id') ?? (await cookies()).get('supercms_visitor_id'))?.value);
  const f = readFields(cmsPage);
  const t = await getTranslations("qrMenu");

  const sections = {
    tst_dynamic_banner: (f) => (
      /* vunora-anchor: fragment[0]/div[0] */
      <div id="tst-dynamic-banner" className="tst-dynamic-banner">
        <PageBanner
          pageTitle={f.text_1 ?? t("title")}
          description={f.text_2 ?? t("description")}
          breadTitle={f.text_3 ?? t("title")}
        />
      </div>
    ),
    tst_dynamic_content: (f) => (
      /* vunora-anchor: fragment[0]/div[1] */
      <div id="tst-dynamic-content" className="tst-dynamic-content">
        <div className="tst-content-frame">
          <div className="tst-content-box">
            <div className="container tst-p-60-0">
              <QRMenuTool tableLimit={Number(process.env.QR_TABLE_LIMIT) || 100} />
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

export default QRMenuPage;
