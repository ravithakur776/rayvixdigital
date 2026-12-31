import React from "react";
import { getLocalPageBySlug } from "@/lib/local-pages-data";
import { LocalLandingPage, buildLocalMetadata } from "@/components/local/LocalLandingPage";

const page = getLocalPageBySlug("google-business-profile-mathura");
export const metadata = buildLocalMetadata(page);

export default function GoogleBusinessProfileMathuraPage() {
  return <LocalLandingPage page={page} />;
}
