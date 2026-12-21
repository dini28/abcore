import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import { LinkedinIcon as Linkedin } from "@/components/ui/SocialIcons";
import { team } from "@/data/team";

export function Team() {
  return (
    <Section
      eyebrow="Team"
      title="The people behind AB core"
      intro="Leaders across cloud, AI, security, product, and delivery — still hands-on with the work."
    >
      <RevealGroup className="grid gap-px bg-line-solid sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m) => (
          <RevealItem key={m.name} className="bg-canvas">
            <article className="group flex h-full flex-col bg-canvas">
              <SkeletonImage
                src={m.photo}
                alt={`Portrait of ${m.name}`}
                width={400}
                height={400}
                unoptimized
                className="aspect-square border-b border-line"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-bold tracking-[-0.02em] text-ink">{m.name}</h3>
                <p className="label-mono mt-1">{m.role}</p>
                <p className="mt-3 text-[18px] leading-snug text-ink">{m.bio}</p>
                <a
                  href={m.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${m.name} on LinkedIn`}
                  className="mt-auto inline-flex size-10 items-center justify-center self-start border border-ink text-ink transition-colors duration-200 hover:bg-ink hover:text-canvas"
                >
                  <Linkedin aria-hidden className="size-4" />
                </a>
              </div>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
