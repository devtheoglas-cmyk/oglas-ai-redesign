import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Building2, CalendarDays, CheckCircle2, ClipboardList, Compass, Layers, Network, Settings2, ShieldCheck, Workflow } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { FaqStructuredData } from "@/components/structured-data";
import { TalkToOglas } from "@/components/talk-modal";
import { pageMetadata } from "@/lib/page-metadata";
import content from "./content.json";

type ContentLink = { text: string; href: string };
type CopyBlock = {
  type: string;
  text?: string;
  items?: string[];
  strong?: boolean;
  links?: ContentLink[];
};
type ContentSection = {
  title: string;
  subheading?: string;
  intro: CopyBlock[];
  groups: { title: string; blocks: CopyBlock[] }[];
  closing: CopyBlock[];
};

const sections: ContentSection[] = content.sections;
const icons = [CalendarDays, ClipboardList, Workflow, Building2, Settings2, ShieldCheck, Network, Compass, ClipboardList, Layers];
const faqs = sections[8].groups.map(({ title, blocks }) => ({
  question: title,
  answer: blocks.map((block) => block.text).join("\n\n"),
}));

export const metadata = pageMetadata({
  title: content.seoTitle,
  description: content.description,
  path: content.path,
});

function LinkedText({ text, links = [] }: { text: string; links?: ContentLink[] }) {
  const matches = links
    .map((link) => ({ ...link, position: text.indexOf(link.text) }))
    .filter((link) => link.position >= 0)
    .sort((a, b) => a.position - b.position);
  const parts: ReactNode[] = [];
  let cursor = 0;
  for (const link of matches) {
    parts.push(text.slice(cursor, link.position));
    parts.push(<Link key={`${link.position}-${link.href}`} href={link.href} className="content-link font-semibold">{link.text}</Link>);
    cursor = link.position + link.text.length;
  }
  parts.push(text.slice(cursor));
  return <>{parts}</>;
}

function Copy({ block }: { block: CopyBlock }) {
  if (block.type === "cta") {
    return (
      <div className="mt-8">
        <TalkToOglas className="btn btn-light max-w-full whitespace-normal text-left" defaultProjectType="Healthcare Clinic Software">
          {block.text}<ArrowRight className="h-4 w-4 shrink-0" />
        </TalkToOglas>
      </div>
    );
  }
  if (block.type === "list") {
    return (
      <ul className="mt-6 grid gap-3 text-base leading-7">
        {block.items?.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <CheckCircle2 aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-emerald" />
            <span><LinkedText text={item} links={block.links} /></span>
          </li>
        ))}
      </ul>
    );
  }
  if (block.type === "flow") {
    return <p className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-6 text-lg font-semibold leading-9">{block.text}</p>;
  }
  const text = <LinkedText text={block.text ?? ""} links={block.links} />;
  return <p className="mt-5 text-base leading-8">{block.strong ? <strong>{text}</strong> : text}</p>;
}

export default function HealthcareClinicsPage() {
  return (
    <>
      <FaqStructuredData faqs={faqs} />
      <PageHero splitTitle={false} title={content.title} summary={content.hero[0].text}>
        <div className="max-w-2xl text-white/85">
          {content.hero.slice(1).map((block, index) => <Copy key={index} block={block} />)}
        </div>
      </PageHero>

      {sections.map((section, index) => {
        const dark = index === 2 || index === 10;
        const Icon = icons[index] ?? ClipboardList;
        const grid = index === 7 ? "md:grid-cols-2 xl:grid-cols-4" : index === 0 ? "md:grid-cols-2 xl:grid-cols-3" : "md:grid-cols-2";
        return (
          <section key={section.title} className={`${dark ? "bg-onyx text-white" : index % 2 === 0 ? "bg-bloom" : "bg-white"} py-20 md:py-24`}>
            <div className="mx-auto w-full max-w-[1160px] px-4">
              <div className="max-w-4xl">
                <h2 className={`text-4xl leading-[1.05] md:text-[3.2rem] ${dark ? "text-white" : "text-onyx"}`}>{section.title}</h2>
                {section.subheading ? <h3 className={`mt-6 text-2xl font-light leading-tight md:text-[1.9rem] ${dark ? "text-white" : "text-onyx"}`}>{section.subheading}</h3> : null}
                <div className={dark ? "text-white/80" : "text-steel"}>
                  {section.intro.map((block, i) => <Copy key={i} block={block} />)}
                </div>
              </div>

              {index === 8 ? (
                <div className="mt-10 grid gap-4">
                  {section.groups.map((group) => (
                    <details key={group.title} className="group rounded-2xl border border-brand/10 bg-pearl p-6 open:bg-white">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold text-onyx">
                        <h3>{group.title}</h3>
                        <span aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-emerald transition-transform group-open:rotate-45">+</span>
                      </summary>
                      <div className="text-steel">{group.blocks.map((block, i) => <Copy key={i} block={block} />)}</div>
                    </details>
                  ))}
                </div>
              ) : section.groups.length ? (
                <div className={`mt-12 grid gap-6 ${grid}`}>
                  {section.groups.map((group, groupIndex) => (
                    <article key={group.title} className={`rounded-2xl border border-brand/10 bg-pearl p-7 ${[1, 9].includes(index) && groupIndex === section.groups.length - 1 ? "md:col-span-2" : ""}`}>
                      <Icon aria-hidden="true" className="h-7 w-7 text-emerald" />
                      <h3 className="mt-5 text-xl font-semibold leading-8 text-onyx">{group.title}</h3>
                      <div className="text-steel">{group.blocks.map((block, i) => <Copy key={i} block={block} />)}</div>
                    </article>
                  ))}
                </div>
              ) : null}

              {section.closing.length ? <div className={`mt-10 max-w-4xl ${dark ? "text-white/75" : "text-steel"}`}>
                {section.closing.map((block, i) => <Copy key={i} block={block} />)}
              </div> : null}
            </div>
          </section>
        );
      })}
    </>
  );
}
