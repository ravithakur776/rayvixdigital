import React from "react";
import { getLocalPageBySlug } from "@/lib/local-pages-data";
import { LocalLandingPage, buildLocalMetadata } from "@/components/local/LocalLandingPage";

const page = getLocalPageBySlug("website-design-vrindavan");
export const metadata = buildLocalMetadata(page);

export default function WebsiteDesignVrindavanPage() {
  return <LocalLandingPage page={page} />;
}
