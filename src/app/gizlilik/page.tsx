import type { Metadata } from "next";
import { gizlilik } from "@/content/legal";
import { MetinSayfasi } from "@/components/MetinSayfasi";

export const metadata: Metadata = {
  title: gizlilik.baslik,
  description: gizlilik.aciklama,
  alternates: { canonical: "/gizlilik" },
};

export default function Page() {
  return <MetinSayfasi metin={gizlilik} />;
}
