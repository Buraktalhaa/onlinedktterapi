"use server";

import { Resend } from "resend";
import { z } from "zod";
import { site } from "@/content/site";

// İstemcideki kurallarla aynı: ad ≥2, telefon ≥10 rakam, e-posta isteğe bağlı, KVKK zorunlu.
const sema = z.object({
  ad: z.string().trim().min(2).max(100),
  tel: z.string().max(30).refine((t) => t.replace(/\D/g, "").length >= 10),
  eposta: z.union([z.literal(""), z.email().max(150)]),
  kim: z.union([z.literal(""), z.enum(["Çocuğum", "Kendim", "Bir yakınım"])]),
  mesaj: z.string().max(2000),
  kvkk: z.literal(true),
  web: z.string(),
});

export async function gonderOnGorusme(girdi: unknown): Promise<{ ok: boolean }> {
  const sonuc = sema.safeParse(girdi);
  if (!sonuc.success) return { ok: false };
  const v = sonuc.data;

  // Bal küpü doluysa bot: başarılı gibi davran, gönderme.
  if (v.web) return { ok: true };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY tanımlı değil");
    return { ok: false };
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({
      // Alan adı Resend'de doğrulanınca CONTACT_FROM ile değiştirin (ör. "Web sitesi <form@dktfeyzasahan.com>").
      // onboarding@resend.dev yalnızca Resend hesabının sahibine gönderebilir.
      from: process.env.CONTACT_FROM || "Web sitesi <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO || site.eposta],
      replyTo: v.eposta || undefined,
      subject: `Ön görüşme talebi — ${v.ad}`,
      text: [
        "Web sitesinden yeni bir ön görüşme talebi geldi.",
        "",
        `Ad soyad: ${v.ad}`,
        `Telefon: ${v.tel}`,
        `E-posta: ${v.eposta || "—"}`,
        `Kim için: ${v.kim || "—"}`,
        "",
        "Mesaj:",
        v.mesaj || "—",
        "",
        `KVKK onayı: verildi (${new Date().toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" })})`,
      ].join("\n"),
    });
    if (error) {
      console.error("Resend hatası:", error);
      return { ok: false };
    }
    return { ok: true };
  } catch (e) {
    console.error("Mail gönderilemedi:", e);
    return { ok: false };
  }
}
