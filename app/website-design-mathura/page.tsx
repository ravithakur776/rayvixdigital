import React from "react";
import { getLocalPageBySlug } from "@/lib/local-pages-data";
import { LocalLandingPage, buildLocalMetadata } from "@/components/local/LocalLandingPage";

const page = getLocalPageBySlug("website-design-mathura");
export const metadata = buildLocalMetadata(page);

export default function WebsiteDesignMathuraPage() {
  return <LocalLandingPage page={page} />;
}
