import { notFound } from "next/navigation";
import { Landing } from "@/components/landing/Landing";
import { isLang } from "@/i18n";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <Landing lang={lang} />;
}
