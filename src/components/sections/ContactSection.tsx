import { portfolio } from "../../data/portfolio";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { Reveal } from "../motion/Reveal";
import { ContactPanel } from "../contact/ContactPanel";

export function ContactSection() {
  const { contact, identity } = portfolio;

  return (
    <Section
      id="contact"
      labelledBy="contact-title"
      className="border-t border-line/60"
    >
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-crimson/[0.09] blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,#22222a_1px,transparent_1px)] [background-size:64px_100%] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
              <div>
                <p className="eyebrow-rule font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                  Contact
                </p>
                <h2
                  id="contact-title"
                  className="mt-4 max-w-xl font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl"
                >
                  Let&apos;s build something worth watching.
                </h2>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
                  Open to collaborations, freelance edits, and internships.
                  Call, message on WhatsApp, or copy the number — whichever is
                  fastest for you.
                </p>

                <a
                  href={contact.phoneHref}
                  className="mt-8 inline-block font-display text-2xl font-extrabold tracking-[-0.01em] text-ink transition-colors hover:text-crimson sm:text-3xl"
                >
                  {contact.phoneLabel}
                </a>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line/70 pt-5">
                  <span className="flex items-center gap-2">
                    <span
                      className="size-2 rounded-full bg-amber"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      {identity.availability}
                    </span>
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {identity.location}
                  </span>
                </div>
              </div>

              <ContactPanel />
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
