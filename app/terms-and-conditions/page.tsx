import { TermsAndConditions } from "@/screens/LegalPages/TermsAndConditions";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions - Suitsnine",
  description:
    "Read our terms and conditions for using Suitsnine payment recovery services.",
};

export default function TermsAndConditionsPage() {
  return <TermsAndConditions />;
}
