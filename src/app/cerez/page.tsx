import type { Metadata } from "next";
import { cerez } from "@/content/legal";
import { MetinSayfasi } from "@/components/MetinSayfasi";

export const metadata: Metadata = {
  title: cerez.baslik,
  description: cerez.aciklama,
  alternates: { canonical: "/cerez" },
};

export default function Page() {
  return <MetinSayfasi metin={cerez} />;
}
