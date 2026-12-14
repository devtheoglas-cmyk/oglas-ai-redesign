import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  CheckCircle2,
  Database,
  Eye,
  Factory,
  FileText,
  Network,
  Settings2,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { FaqStructuredData } from "@/components/structured-data";
import { PageHero } from "@/components/page-hero";
import { TalkToOglas } from "@/components/talk-modal";
import { pageMetadata } from "@/lib/page-metadata";
import { staticPageSeo } from "@/content/seo";

const seo = staticPageSeo["/industries/manufacturing"];

export const metadata = pageMetadata({
  title: seo.title!,
  description: seo.description,
  path: "/industries/manufacturing",
});

const challenges = [
  [
    "Limited Production Visibility",
    "Without centralised operational information, management may find it difficult to understand what is happening across workshops and production activities.\n\nProduction updates may depend on manual communication, separate records or delayed reports, making it harder to monitor progress and identify operational bottlenecks.",
  ],
  [
    "Disconnected Inventory & Material Workflows",
    "Manufacturing operations depend on accurate information about materials, stock movement and availability.\n\nWhen inventory records and operational information are maintained separately, teams may spend additional time checking stock details, updating records and coordinating material-related activities.",
  ],
  [
    "Complex Project Costing",
    "Manufacturing and fabrication businesses often need to track project expenses, costs and financial performance across different activities.\n\nWithout connected operational and financial information, understanding project profitability and identifying cost-related issues can become difficult.",
  ],
  [
    "Maintenance Tracking Challenges",
    "Equipment maintenance requires proper coordination, maintenance records and timely communication between responsible teams.\n\nWhen maintenance requests, equipment information and scheduled activities are managed manually, tracking maintenance-related work becomes more complicated.",
  ],
  [
    "Disconnected Business Information",
    "Production, inventory, finance and project information may be stored across different systems.\n\nThis creates information gaps and makes it difficult for management to understand how different business activities affect overall performance.",
  ],
  [
    "Delayed Management Reporting",
    "When operational information must be collected manually from multiple sources, preparing management reports can consume valuable time.\n\nDelayed reporting also limits how quickly management can identify changes in costs, collections, workshop activities and business performance.",
  ],
] as const;

type Solution = {
  number: string;
  icon: typeof Eye;
  title: string;
  copy: string;
  bullets: readonly string[];
  detail: string;
  link?: readonly [string, string];
};

const solutions: readonly Solution[] = [
  {
    icon: Eye,
    number: "1",
    title: "1. Production Monitoring & Operational Visibility",
    copy: "Gain a clearer understanding of manufacturing activities through centralised operational information and customised reporting.\n\nDepending on available data sources and project requirements, production monitoring software can support:",
    bullets: [
      "Workshop activity tracking.",
      "Production status visibility.",
      "Operational progress reporting.",
      "Centralised production information.",
      "Department and project-level reporting.",
      "Operational performance dashboards.",
    ],
    detail:
      "By organising relevant manufacturing information in one place, management can gain better visibility into operational progress and identify areas that require attention.\n\nThe monitoring approach is designed around the information available from your existing systems and operational processes.",
  },
  {
    icon: Network,
    number: "2",
    title: "2. Manufacturing ERP & Business System Integration",
    copy: "Connect manufacturing operations, project information and financial data through customised ERP solutions and business system integrations.\n\nOur approach can include:",
    bullets: [
      "Connected operational records.",
      "Project and financial information.",
      "Integration between business applications.",
      "Centralised management reporting.",
      "Business data consolidation.",
      "Configurable operational workflows.",
    ],
    detail:
      "Instead of managing information separately across different applications, businesses can create a more connected environment where relevant information is available to authorised users.",
    link: [
      "/custom-software-development-services-in-dubai-uae",
      "Custom Software Development Services",
    ],
  },
  {
    icon: Boxes,
    number: "3",
    title: "3. Inventory & Material Workflow Management",
    copy: "Organise material-related information and improve visibility into inventory workflows.\n\nCustomised inventory management functionality can support:",
    bullets: [
      "Inventory movement tracking.",
      "Material workflow visibility.",
      "Stock-related approvals.",
      "Centralised inventory records.",
      "Material-related reporting.",
      "Integration with relevant business systems.",
    ],
    detail:
      "Connecting inventory information with operational and management systems can help teams maintain better visibility into material-related activities.\n\nSpecific functionality depends on the inventory processes and existing applications included in the project scope.",
  },
  {
    icon: Wrench,
    number: "4",
    title: "4. Maintenance & Equipment Tracking",
    copy: "Improve coordination around equipment-related activities through structured maintenance workflows and centralised records.\n\nDepending on your requirements, maintenance management software can include:",
    bullets: [
      "Maintenance request workflows.",
      "Equipment maintenance records.",
      "Scheduled notifications.",
      "Maintenance activity tracking.",
      "Service-related reporting.",
      "Centralised maintenance information.",
    ],
    detail:
      "These capabilities can help responsible teams organise maintenance activities and maintain visibility into relevant equipment records.\n\nThe solution can be designed around your existing maintenance procedures and operational requirements.",
  },
  {
    icon: Database,
    number: "5",
    title: "5. Project Costing & Financial Visibility",
    copy: "Improve visibility into project expenses, payment cycles and financial information through connected business systems and reporting.\n\nFor manufacturing and fabrication businesses, project-level financial visibility can help management understand operational and financial performance.\n\nDepending on available data, customised solutions can support:",
    bullets: [
      "Project cost information.",
      "Client payment cycle tracking.",
      "Receivables and ageing reports.",
      "Cashflow visibility.",
      "Project financial reporting.",
      "Cost-related data analysis.",
    ],
    detail:
      "By connecting operational and financial information, businesses can identify areas that need attention and make more informed financial decisions.\n\nThis is particularly relevant for project-based manufacturing companies that need better visibility into costing, collections and cashflow.",
  },
  {
    icon: BarChart3,
    number: "6",
    title: "6. AI Dashboards & Business Intelligence",
    copy: "Turn manufacturing and financial information into useful management insights through customised dashboards and business intelligence solutions.\n\nOglas AI develops dashboards designed around business KPIs, reporting requirements and management decision-making.\n\nDepending on the available data and agreed requirements, dashboard functionality can include:",
    bullets: [
      "Production and operational dashboards.",
      "Project performance reporting.",
      "Financial visibility.",
      "Receivables and ageing analysis.",
      "Cashflow reporting.",
      "Centralised management dashboards.",
      "Business performance analysis.",
    ],
    detail:
      "Instead of collecting information from multiple reports, management can access relevant business information through a more organised reporting environment.",
    link: [
      "/ai-powered-dashboards-in-dubai-uae",
      "AI Dashboards & Decision Intelligence Services",
    ],
  },
  {
    icon: Eye,
    number: "7",
    title: "7. AI-Powered Inspection & Computer Vision",
    copy: "Make visual information more useful through computer vision solutions designed around specific industrial monitoring and inspection requirements.\n\nManufacturing environments may use cameras and visual monitoring systems to observe activities, identify relevant events and support operational processes.\n\nDepending on the use case, computer vision solutions can support:",
    bullets: [
      "Camera-based visual monitoring.",
      "Object and activity detection.",
      "AI-assisted visual inspection workflows.",
      "Identification of predefined visual conditions.",
      "Operational alerts and reporting.",
      "Integration with compatible monitoring systems.",
    ],
    detail:
      "For example, a computer vision workflow can be designed to identify predefined objects or conditions from suitable camera inputs and provide relevant information to authorised users.\n\nThe exact inspection capability depends on the camera environment, available visual data, detection requirements and technical validation. Specific product-defect detection or automated quality-control claims should only be made after confirming that the intended use case can be demonstrated.",
    link: [
      "/computer-vision-solutions-in-dubai-uae",
      "Intelligent Computer Vision Solutions",
    ],
  },
] as const;

const environments = [
  [
    "Steel Manufacturing & Fabrication Businesses",
    "Steel manufacturing and fabrication businesses may need better visibility into workshop activities, project costing, client payment cycles and financial reporting.\n\nCustom software and BI solutions can help connect these activities and provide management with more organised operational information.",
  ],
  [
    "Industrial Manufacturing Companies",
    "Industrial manufacturing businesses may require connected production information, inventory workflows, maintenance records and management reporting.\n\nCustom software can be designed to connect relevant operational processes and improve access to business information.",
  ],
  [
    "Project-Based Manufacturing Operations",
    "Businesses operating through individual manufacturing or fabrication projects may need to monitor project information, costs, payments, receivables and operational progress.\n\nConnected ERP and reporting solutions can help organise project-related information and support better financial visibility.",
  ],
  [
    "Processing & Production Businesses",
    "Processing and production companies may need to coordinate operational records, material information, equipment-related workflows and reporting activities.\n\nCustomised software can help structure these processes according to the business's requirements.",
  ],
] as const;

const processSteps = [
  [
    "01. Discover",
    "We understand your manufacturing workflows, existing systems, business challenges and operational objectives.\n\nThis includes reviewing relevant production information, inventory activities, maintenance requirements, reporting processes and integration needs.",
  ],
  [
    "02. Design",
    "We plan the software architecture, data connections, operational workflows, dashboards and required functionality.\n\nThe objective is to define a practical solution that fits your existing business environment.",
  ],
  [
    "03. Build",
    "Our development team builds the agreed software functionality, integrations, reporting systems and workflows.\n\nDevelopment is aligned with the defined requirements and technical specifications.",
  ],
  [
    "04. Improve",
    "We refine the software based on testing, feedback and evolving business requirements.\n\nAs manufacturing operations change, the solution can be extended with additional functionality and integrations where required.",
  ],
] as const;

const faqs = [
  [
    "What Is Manufacturing Software?",
    "Manufacturing software refers to applications and business systems designed to support manufacturing operations and related activities.\n\nDepending on the business requirements, it may include production monitoring, inventory management, maintenance workflows, ERP systems, project costing, reporting and business intelligence.\n\nCustom manufacturing software is designed around the specific workflows and operational requirements of a company.",
  ],
  [
    "What Software Does a Manufacturing Company Need?",
    "The required software depends on the company's size, manufacturing processes and operational challenges.\n\nCommon requirements include manufacturing ERP software, inventory management, production monitoring, maintenance tracking, workflow automation and business intelligence dashboards.\n\nA custom solution can connect selected processes and applications based on the company's needs.",
  ],
  [
    "Can Manufacturing ERP Software Integrate With Existing Systems?",
    "Yes. Manufacturing ERP software can be connected with compatible business applications, databases and other operational systems through suitable integration methods.\n\nThe integration approach depends on available APIs, data structures, system compatibility and technical requirements.",
  ],
  [
    "Can Manufacturing Businesses Monitor Production Through Dashboards?",
    "Yes. Customised dashboards can present available production information, workshop activity, operational progress and relevant business KPIs.\n\nThe level of monitoring depends on the information captured by existing systems and the data integrations included in the project.",
  ],
  [
    "How Can AI Improve Manufacturing Operations?",
    "AI can support manufacturing operations through practical applications such as computer vision, visual monitoring, data analysis, intelligent reporting and workflow automation.\n\nThe most appropriate application depends on the business problem, available data and technical feasibility.",
  ],
  [
    "Can Oglas AI Develop Customised Software for Industrial Businesses?",
    "Yes. Oglas AI develops custom software and AI solutions designed around business requirements.\n\nFor manufacturing and industrial companies, potential project areas include operational software, production visibility, inventory workflows, ERP integration, BI dashboards, maintenance tracking and computer vision applications.\n\nThe final functionality is determined by the requirements and implementation scope.",
  ],
  [
    "Can Manufacturing Software Provide Project Costing and Cashflow Visibility?",
    "Yes. Where relevant project and financial data is available, connected ERP systems and BI dashboards can help organise project costs, payment cycles, receivables and ageing information.\n\nOglas AI's existing steel-manufacturing project demonstrates how connecting operational and financial information can improve management visibility into project costing and cashflow.",
  ],
] as const;

const relatedLinks = [
  [
    "/custom-software-development-services-in-dubai-uae",
    "Custom Software Development",
    "Build business applications and integrated systems designed around your manufacturing workflows, operational requirements and existing business processes.",
    "Read more",
    "Custom Software Development",
  ],
  [
    "/erp-software-company-in-dubai-uae",
    "ERP & Payroll Automation",
    "Explore business system and ERP automation capabilities that connect relevant business records, workflows and reporting requirements.",
    "Read more",
    "ERP & Payroll Automation",
  ],
  [
    "/ai-powered-dashboards-in-dubai-uae",
    "AI Dashboards & Decision Intelligence",
    "Connect business data through customised dashboards, reporting and decision-support solutions to improve management visibility.",
    "Read more",
    "AI Dashboards & Decision Intelligence",
  ],
  [
    "/workflow-automation-in-dubai-uae",
    "Workflow Automation",
    "Automate repetitive business activities, approvals, notifications and document-related processes through customised workflows.",
    "Read more",
    "Workflow Automation Services",
  ],
  [
    "/computer-vision-solutions-in-dubai-uae",
    "Intelligent Computer Vision",
    "Explore computer vision solutions for camera-based monitoring, object and activity detection, visual inspection workflows and operational visibility.",
    "Read more",
    "Intelligent Computer Vision",
  ],
  [
    "/insights/manufacturing-data-integration-uae",
    "Manufacturing Data Integration in the UAE",
    "Understand how manufacturers can connect production, inventory, maintenance and quality data through integrated systems and dashboards.",
    "Read the article",
    "Manufacturing Data Integration in UAE",
  ],
] as const;

function Paragraphs({
  children,
  className = "mt-5 text-base leading-8 text-steel",
}: {
  children: string;
  className?: string;
}) {
  return children.split("\n\n").map((copy) => (
    <p key={copy} className={className}>
      {copy}
    </p>
  ));
}
function SectionTitle({
  title,
  subheading,
  summary,
}: {
  title: string;
  subheading?: string;
  summary?: string;
}) {
  return (
    <div className="max-w-4xl">
      <h2 className="mt-6 text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
        {title}
      </h2>
      {subheading ? (
        <h3 className="mt-5 text-2xl font-light leading-tight text-onyx md:text-[1.9rem]">
          {subheading}
        </h3>
      ) : null}
      {summary ? (
        <Paragraphs className="mt-5 text-base leading-8 text-steel md:text-lg">
          {summary}
        </Paragraphs>
      ) : null}
    </div>
  );
}

function ServiceLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="content-link font-semibold">
      {children}
    </Link>
  );
}

export default function ManufacturingPage() {
  return (
    <>
      <FaqStructuredData
        faqs={faqs.map(([question, answer]) => ({ question, answer }))}
      />
      <PageHero
        splitTitle={false}
        title="Custom Manufacturing Software & AI Solutions for UAE Industrial Businesses"
        summary="Manufacturing businesses need more than disconnected tools to manage production, inventory, maintenance and operational reporting. When important business information is spread across different systems, monitoring daily activities and making informed decisions becomes increasingly difficult."
      >
        <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
          Oglas AI develops custom manufacturing software and intelligent
          business systems for industrial businesses in Dubai and across the
          UAE. We help connect manufacturing workflows, operational data, ERP
          systems and business intelligence through software designed around
          your company&apos;s requirements.
        </p>
        <p className="mt-5 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
          From production visibility and inventory workflows to project costing,
          maintenance tracking and AI-powered dashboards, our solutions help
          manufacturing businesses organise operations and gain better
          visibility into business performance.
        </p>
        <div className="mt-8">
          <TalkToOglas
            className="btn btn-light max-w-full whitespace-normal"
            defaultProjectType="Manufacturing Software"
          >
            Discuss Your Manufacturing Software Requirements
            <ArrowRight className="h-4 w-4" />
          </TalkToOglas>
        </div>
      </PageHero>

      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title={"Common Operational Challenges in Manufacturing Businesses"}
            subheading={
              "Managing Manufacturing Operations Without Connected Systems"
            }
            summary={
              "Manufacturing businesses handle multiple interconnected activities, including workshop operations, production, materials, inventory, equipment maintenance and financial management.\n\nWhen these activities are managed through disconnected applications, spreadsheets and manual reporting, businesses can struggle to maintain an accurate view of their operations.\n\nUnderstanding these challenges is the first step towards building a more connected manufacturing environment."
            }
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {challenges.map(([title, copy]) => (
              <article
                key={title}
                className="rounded-2xl border border-brand/10 bg-white p-7"
              >
                <ShieldCheck className="h-6 w-6 text-emerald" />
                <h3 className="mt-5 text-xl font-semibold text-onyx">
                  {title}
                </h3>
                <Paragraphs className="mt-3 text-base leading-8 text-steel">
                  {copy}
                </Paragraphs>
              </article>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-base leading-8 text-steel md:text-lg">
            The right manufacturing software solution can help bring relevant
            information together, reduce manual coordination and improve
            visibility across business operations.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title={
              "Custom Software Solutions for Manufacturing & Industrial Operations"
            }
            subheading={"Technology Built Around Your Manufacturing Processes"}
            summary={
              "Every manufacturing business has different operational requirements. The software needed by a steel fabrication company may differ from the requirements of an industrial processing or project-based manufacturing business.\n\nOglas AI develops custom manufacturing software solutions that connect operational information, business systems, workflows and reporting based on your company's requirements."
            }
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {solutions.map((solution) => (
              <article
                key={solution.title}
                className="rounded-2xl border border-brand/10 bg-pearl p-8"
              >
                <solution.icon className="h-8 w-8 text-emerald" />
                <h3 className="mt-3 text-2xl font-semibold text-onyx">
                  {solution.title}
                </h3>
                <Paragraphs className="mt-4 text-base leading-8 text-steel">
                  {solution.copy}
                </Paragraphs>
                <ul className="mt-6 grid gap-3 text-base leading-7 text-steel">
                  {solution.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Paragraphs className="mt-6 text-base leading-8 text-steel">
                  {solution.detail}
                </Paragraphs>
                {solution.link ? (
                  <p className="mt-5">
                    Explore our{" "}
                    <ServiceLink href={solution.link[0]}>
                      {solution.link[1]}
                    </ServiceLink>
                    .
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-onyx py-20 text-white md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <div className="max-w-4xl">
            <h2 className="mt-6 text-4xl leading-[1.05] md:text-[3.2rem]">
              Connect Manufacturing Operations Through One Integrated System
            </h2>
            <h3 className="mt-8 text-2xl font-semibold">
              From Manufacturing Activities to Better Business Decisions
            </h3>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              Manufacturing operations generate information across different
              departments, applications and business activities.
            </p>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              When this information is connected through suitable software
              integrations, workflow automation and business intelligence,
              management can develop a clearer understanding of operational and
              financial performance.
            </p>
          </div>
          <p className="mt-8 text-base leading-8 text-white/75">
            A connected manufacturing environment can follow this structure:
          </p>
          <div className="mt-12 grid gap-8 pr-8 md:grid-cols-4 md:pr-0">
            {[
              [
                "01",
                "Manufacturing Operations",
                "Workshop activities, production information, inventory movement, material workflows and project data.",
              ],
              [
                "02",
                "Connected Business Systems",
                "ERP platforms, business applications, databases, system integrations and workflow automation.",
              ],
              [
                "03",
                "Business Intelligence",
                "Production dashboards, project costing, financial reporting, cashflow information and operational analysis.",
              ],
              [
                "04",
                "Management Decision-Making",
                "Better visibility into business performance, identification of operational issues and more informed management decisions.",
              ],
            ].map(([number, title, copy]) => (
              <article
                key={number}
                className="relative rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <span className="text-xs font-semibold tracking-[0.16em] text-cyan">
                  {number}.
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {title}
                </h3>
                <Paragraphs className="mt-3 text-sm leading-7 text-white/70">
                  {copy}
                </Paragraphs>
                {number !== "04" ? (
                  <ArrowRight
                    aria-hidden="true"
                    className="absolute -right-6 top-1/2 h-5 w-5 -translate-y-1/2 text-white/70"
                  />
                ) : null}
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm leading-7 text-white/65">
            The purpose is not simply to connect different applications. It is
            to make relevant manufacturing and financial information more useful
            for the people responsible for running the business.
          </p>
          <p className="mt-8 text-sm leading-7 text-white/65">
            Illustrative workflow. The actual system architecture depends on the
            available applications, data sources and project requirements.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title={
              "Manufacturing ERP & Business Intelligence: A Real-World Case Study"
            }
            subheading={
              "Improving Manufacturing Visibility Through ERP & BI Dashboards"
            }
            summary={
              "A manufacturing business needs visibility beyond production activities. Management also needs to understand project expenses, payment cycles, outstanding receivables and cashflow movement.\n\nOglas AI worked with a UAE-based steel manufacturing business to address these challenges through an ERP layer and advanced business intelligence dashboards."
            }
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <article className="rounded-2xl border border-brand/10 bg-pearl p-8">
              <FileText className="h-8 w-8 text-emerald" />
              <h3 className="mt-6 text-2xl font-semibold text-onyx">
                The Challenge
              </h3>
              <p className="mt-4 text-base leading-8 text-steel">
                The business faced difficulties maintaining a clear view of
                different manufacturing and financial activities.
              </p>
              <p className="mt-5 text-base leading-8 text-steel">
                The key challenges included:
              </p>
              <ul className="mt-5 grid gap-3 text-base leading-7 text-steel">
                {[
                  "Limited visibility into workshop activities.",
                  "Difficulty understanding project costing.",
                  "Challenges tracking client payment cycles.",
                  "Limited visibility into cashflow movement.",
                  "Difficulty monitoring receivables and ageing reports.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-base leading-8 text-steel">
                Important operational and financial information needed to be
                connected to give management a clearer picture of business
                performance.
              </p>
            </article>
            <article className="rounded-2xl border border-brand/10 bg-pearl p-8">
              <Settings2 className="h-8 w-8 text-emerald" />
              <h3 className="mt-6 text-2xl font-semibold text-onyx">
                The Solution
              </h3>
              <p className="mt-4 text-base leading-8 text-steel">
                Oglas AI implemented an ERP layer with advanced BI dashboards to
                connect important operational and financial information.
              </p>
              <p className="mt-5 text-base leading-8 text-steel">
                The solution brought together:
              </p>
              <ul className="mt-5 grid gap-3 text-base leading-7 text-steel">
                {[
                  "Workshop activity and status.",
                  "Project information.",
                  "Project costing.",
                  "Client payment cycles.",
                  "Receivables and ageing reports.",
                  "Management reporting.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-base leading-8 text-steel">
                An additional machine learning layer established a foundation
                for analysing project-costing patterns and supporting future
                automation opportunities.
              </p>
              <p className="mt-5 text-base leading-8 text-steel">
                Rather than looking at different reports separately, management
                could access a more connected view of manufacturing operations
                and financial information.
              </p>
            </article>
            <article className="rounded-2xl border border-brand/10 bg-pearl p-8">
              <BarChart3 className="h-8 w-8 text-emerald" />
              <h3 className="mt-6 text-2xl font-semibold text-onyx">
                Business Impact
              </h3>
              <p className="mt-4 text-base leading-8 text-steel">
                The implemented solution helped the business improve its
                management visibility and understand important operational and
                financial information.
              </p>
              <ul className="mt-5 grid gap-4 text-base leading-7 text-steel">
                {[
                  [
                    "Better Manufacturing Visibility",
                    "Connected workshop activity and project information provided management with a clearer view of manufacturing operations.",
                  ],
                  [
                    "Improved Project Costing Visibility",
                    "Project-related information became easier to review and analyse through the connected reporting environment.",
                  ],
                  [
                    "Better Cashflow and Collection Insights",
                    "BI dashboards helped identify areas of potential cashflow leakage and improved visibility into client payments and receivables.",
                  ],
                  [
                    "Foundation for Future Automation",
                    "The machine learning layer established a foundation for analysing project-costing patterns and exploring future automation opportunities.",
                  ],
                ].map(([title, copy]) => (
                  <li key={title}>
                    <h3 className="font-semibold text-onyx">{title}</h3>
                    <p className="mt-3">{copy}</p>
                  </li>
                ))}
              </ul>
            </article>
          </div>
          <p className="mt-5 text-base leading-8 text-steel">
            The project demonstrates how ERP and business intelligence can work
            together to address real manufacturing management challenges.
          </p>
          <Link href="/case-studies" className="btn btn-dark mt-8">
            Explore the Manufacturing Case Study
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title={
              "Manufacturing Software Built Around Your Industry Requirements"
            }
            subheading={
              "Solutions Designed for Different Manufacturing Environments"
            }
            summary={
              "Manufacturing businesses operate with different production processes, equipment, materials, project structures and reporting requirements.\n\nOglas AI develops customised industrial software solutions based on the operational requirements of each business."
            }
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {environments.map(([title, copy]) => (
              <article
                key={title}
                className="rounded-2xl border border-brand/10 bg-white p-7"
              >
                <Factory className="h-7 w-7 text-emerald" />
                <h3 className="mt-5 text-xl font-semibold text-onyx">
                  {title}
                </h3>
                <Paragraphs className="mt-3 text-base leading-8 text-steel">
                  {copy}
                </Paragraphs>
              </article>
            ))}
          </div>
          <p className="mt-10 max-w-4xl text-base leading-8 text-steel md:text-lg">
            Every implementation begins by understanding the actual operational
            environment. The features and integrations are determined by the
            project&apos;s requirements rather than assuming that every
            manufacturing business needs the same software.
          </p>
        </div>
      </section>

      <section className="bg-onyx py-20 text-white md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <div className="max-w-4xl">
            <h2 className="text-4xl leading-[1.05] md:text-[3.2rem]">
              Connect Your Existing Manufacturing Systems &amp; Business Data
            </h2>
            <h3 className="mt-8 text-2xl font-semibold">
              Make Your Existing Business Systems Work Together
            </h3>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              Manufacturing businesses may already depend on different
              applications to manage production, inventory, finance, maintenance
              and other operational activities.
            </p>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              Replacing every existing system is not always necessary.
            </p>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              Oglas AI evaluates the existing software environment and
              identifies opportunities to connect relevant applications through
              suitable integrations.
            </p>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              Depending on technical compatibility and project requirements,
              integration opportunities can include:
            </p>
            <ul className="mt-6 grid gap-3 text-base leading-7 text-white/75">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                Existing ERP platforms.
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                Manufacturing and inventory applications.
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                Business databases.
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                Financial and accounting applications.
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                Internal business software.
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                Third-party business applications.
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                APIs and data sources.
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                Business intelligence platforms.
              </li>
            </ul>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              For example, relevant operational and project information can be
              connected with financial reporting systems to provide management
              with a more organised view of manufacturing performance.
            </p>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              Before development, we assess available APIs, data structures,
              system compatibility, information access and integration
              requirements.
            </p>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              The goal is to create a connected manufacturing software
              environment that works with your existing business infrastructure
              wherever practical.
            </p>
            <p className="mt-6">
              Explore our{" "}
              <ServiceLink href="/custom-software-development-services-in-dubai-uae">
                Custom Software Development Services
              </ServiceLink>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title={"How Oglas AI Builds Manufacturing Software Solutions"}
            subheading={
              "From Understanding Manufacturing Requirements to Continuous Improvement"
            }
            summary={
              "Every manufacturing software project begins with understanding how the business operates.\n\nOglas AI follows a structured four-stage process to design and develop solutions based on actual operational requirements."
            }
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map(([title, copy]) => (
              <article
                key={title}
                className="rounded-2xl border border-brand/10 bg-pearl p-7"
              >
                <h3 className="mt-5 text-2xl font-semibold text-onyx">
                  {title}
                </h3>
                <Paragraphs className="mt-3 text-base leading-8 text-steel">
                  {copy}
                </Paragraphs>
              </article>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-base leading-8 text-steel md:text-lg">
            The process keeps the project focused on business requirements
            instead of introducing unnecessary technology.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[960px] px-4">
          <SectionTitle title="Frequently Asked Questions About Manufacturing Software" />
          <div className="mt-10 divide-y divide-black/10 rounded-2xl border border-black/10 bg-white">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group p-6">
                <summary className="flex cursor-pointer list-none justify-between gap-6 pr-2 text-lg font-semibold text-onyx marker:hidden">
                  <h3>{question}</h3>
                  <span className="text-emerald transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <Paragraphs className="mt-4 max-w-3xl text-base leading-8 text-steel">
                  {answer}
                </Paragraphs>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title={"Explore Related Software & AI Services"}
            subheading={
              "Technology Solutions for Connected Manufacturing Operations"
            }
            summary={
              "Explore the related Oglas AI services and insights to understand how custom software, business intelligence, system integrations and intelligent automation can support manufacturing businesses."
            }
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {relatedLinks.map(([href, title, copy, label, anchor]) => (
              <article
                key={href}
                className="rounded-2xl border border-brand/10 bg-white p-7 transition hover:-translate-y-1"
              >
                <h3 className="text-xl font-semibold text-onyx">{title}</h3>
                <Paragraphs className="mt-3 text-base leading-8 text-steel">
                  {copy}
                </Paragraphs>
                <p className="mt-5">
                  {label}: <ServiceLink href={href}>{anchor}</ServiceLink>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mesh overflow-hidden py-16 md:py-20">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <h2 className="mt-5 text-4xl leading-[1.05] text-white md:text-[3.2rem]">
              Ready to Improve Your Manufacturing Operations?
            </h2>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              Manufacturing businesses need connected systems, organised
              operational information and better visibility into business
              performance.
            </p>
            <p className="mt-4 text-base leading-8 text-white/75 md:text-lg">
              Whether you want to connect your ERP systems, improve production
              visibility, organise inventory workflows or develop AI-powered
              business intelligence dashboards, Oglas AI can help you explore a
              software solution designed around your operational requirements.
            </p>
            <p className="mt-4 text-base leading-8 text-white/75 md:text-lg">
              Tell us about your manufacturing workflows, current challenges and
              the systems your business already uses.
            </p>
            <p className="mt-4 text-base leading-8 text-white/75 md:text-lg">
              Let&apos;s identify where custom software, system integration and
              intelligent automation can make a practical difference.
            </p>
          </div>
          <TalkToOglas
            className="btn btn-light max-w-full shrink-0 whitespace-normal"
            defaultProjectType="Manufacturing Software"
          >
            Discuss Your Manufacturing Software Requirements
            <ArrowRight className="h-4 w-4" />
          </TalkToOglas>
        </div>
      </section>
    </>
  );
}
