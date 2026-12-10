import { GrainField } from "@/components/grain-field";
import { HeroStage } from "@/components/hero-stage";
import { InstallTabs } from "@/components/install-tabs";
import { PromptButton } from "@/components/prompt-button";
import { HeroCopy } from "@/components/hero-copy";
import { FeaturesSection } from "@/components/features-section";
import { AlternatingSection } from "@/components/alternating-section";
import { InstallSection } from "@/components/install-section";
import { Catalog } from "@/components/catalog";
import { FaqSection } from "@/components/faq-section";

export default function Home() {
  return (
    <div className="home">
      <GrainField />

      <section className="hero-section">
        <div className="hero">
          <div className="hero-intro animate-enter motion-reduce:animate-none">
            <HeroCopy />
          </div>

          <div className="hero-actions">
            <PromptButton href="/docs/quickstart">Read the docs</PromptButton>
            <InstallTabs />
          </div>

          <HeroStage />
          <div className="stage-cta">
            <PromptButton href="/docs/examples">
              Browse all 42 effects
            </PromptButton>
          </div>
        </div>
      </section>

      <InstallSection />

      <FeaturesSection />

      <AlternatingSection />

      <section className="section" id="effects">
        <div className="section-head mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2>Forty-two presets</h2>
            <p>
              Each effect has a playground, options, and copy-paste code. Pick a
              name — unused presets stay out of the bundle.
            </p>
          </div>
          <a className="paper-cta" href="/docs/examples">
            Open catalogue →
          </a>
        </div>
        <Catalog />
      </section>

      <FaqSection />

      <section className="cta wrap cta-stamped">
        <div className="cta-sheet">
          <span className="cta-sheet-n" aria-hidden="true">
            06
          </span>
          <h2>Install and dissolve one element.</h2>
          <p>
            Add <code>@flintt/react-flint</code>, pick a preset, leave the rest of your
            UI alone.
          </p>
          <div className="hero-actions">
            <PromptButton href="/docs/quickstart">
              Read the quickstart
            </PromptButton>
            <a
              className="btn btn-ghost"
              href="https://github.com/1xcoder-1/flint"
              target="_blank"
              rel="noreferrer"
            >
              View source
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
