import { getAllDivisions } from "@/lib/serviceContent";
import company from "@/data/company.json";
import ServicesDirectoryClient from "@/components/services/ServicesDirectoryClient";

export const metadata = {
  title: `Services Directory | ${company.name}`,
  description:
    "Explore all 21 specialized business, legal, funding, technology, cyber security, and operational divisions at RK VNEXA PRIVATE LIMITED.",
};

export default function ServicesDirectoryPage() {
  const divisions = getAllDivisions();

  return <ServicesDirectoryClient divisions={divisions} />;
}

