import type { Metadata } from "next";
import { kvkk } from "@/content/legal";
import { MetinSayfasi } from "@/components/MetinSayfasi";

export const metadata: Metadata = {
  title: kvkk.baslik,
  description: kvkk.aciklama,
  alternates: { canonical: "/kvkk" },
};

export default function Page() {
  return <MetinSayfasi metin={kvkk} />;
}
