import { notFound } from "next/navigation";
import { EffectVariant } from "@/components/fx/effect-variant";
import { EFFECTS, effectBySlug } from "@/lib/effect-examples";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return EFFECTS.map((e) => ({ name: e.slug }));
}

export async function generateMetadata({ params }: Props) {
  const effect = effectBySlug((await params).name);
  return { title: effect ? `${effect.name} effect` : "Effect" };
}

export default async function EffectPage({ params }: Props) {
  const effect = effectBySlug((await params).name);
  if (!effect) notFound();

  return <EffectVariant effect={effect} />;
}
