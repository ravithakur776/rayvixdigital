import React from "react";
import { getLocalPageBySlug } from "@/lib/local-pages-data";
import { LocalLandingPage, buildLocalMetadata } from "@/components/local/LocalLandingPage";

const page = getLocalPageBySlug("digital-marketing-mathura");
export const metadata = buildLocalMetadata(page);

export default function DigitalMarketingMathuraPage() {
  return <LocalLandingPage page={page} />;
}
