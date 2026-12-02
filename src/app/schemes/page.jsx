import schemes from "@/data/schemes.json";
import company from "@/data/company.json";
import SchemesHubClient from "@/components/schemes/SchemesHubClient";

export const metadata = {
  title: `Government Funding Schemes & Grants | ${company.name}`,
  description:
    "Explore Startup India Seed Fund, CGTMSE, PMEGP, MUDRA, Stand-Up India, PMFME, State MSME Subsidies, and GeM Portal assistance.",
};

export default function SchemesHubPage() {
  return (
    <SchemesHubClient
      schemes={schemes}
      complianceDisclaimer={company.complianceDisclaimer}
    />
  );
}

