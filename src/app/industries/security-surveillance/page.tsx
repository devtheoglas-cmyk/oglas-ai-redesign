import Link from "next/link";
import {
  AlarmSmoke,
  ArrowRight,
  BarChart3,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  LayoutDashboard,
  Network,
  RadioTower,
  ShieldCheck,
  Siren,
  UsersRound,
  Workflow,
} from "lucide-react";
import { FaqStructuredData } from "@/components/structured-data";
import { PageHero } from "@/components/page-hero";
import { TalkToOglas } from "@/components/talk-modal";
import { pageMetadata } from "@/lib/page-metadata";
import { staticPageSeo } from "@/content/seo";

const seo = staticPageSeo["/industries/security-surveillance"];

export const metadata = pageMetadata({
  title: seo.title!,
  description: seo.description,
  path: "/industries/security-surveillance",
});

const challenges = [
  [
    "Managing Security Across Multiple Locations",
    "Security teams responsible for several sites may work with different cameras, personnel, incident records and reporting processes. When information is distributed across separate applications, managers can find it difficult to maintain a consistent operational overview.",
  ],
  [
    "Reviewing Multiple Camera Feeds",
    "Monitoring teams may need to review numerous camera feeds to identify activities that require attention. Manual observation can demand considerable time, particularly when specific events need to be identified across multiple locations.",
  ],
  [
    "Delayed Incident Reporting and Follow-Up",
    "Incidents may be reported through phone calls, messages or separate applications. Without structured digital records, tracking incident ownership, status, supporting information and follow-up actions becomes difficult.",
  ],
  [
    "Disconnected Security Applications",
    "Camera infrastructure, access control, employee records and incident management applications may operate independently. This can create repeated data entry and make information difficult to coordinate between security teams and management.",
  ],
  [
    "Coordinating Guards, Shifts and Patrols",
    "Security operations involve assigning personnel, scheduling shifts, recording attendance and coordinating patrol responsibilities. Manual processes can make it harder to review assignments and completed activities across multiple sites.",
  ],
  [
    "Limited Management Visibility",
    "Managers may need to collect updates from different teams before understanding incident trends, unresolved issues or security activities. Centralised reporting makes this information easier to review and manage.",
  ],
] as const;

type Solution = {
  number: string;
  icon: typeof Eye;
  title: string;
  copy: string;
  bullets?: readonly string[];
  detail?: string;
  example?: string;
  caveat?: string;
  link?: readonly [string, string];
};

const solutions: readonly Solution[] = [
  {
    icon: ShieldCheck,
    number: "1",
    title: "1. Security Operations Management Software",
    copy: "Oglas AI develops security operations management software that connects surveillance information with the workflows used by security teams.\n\nInstead of relying on disconnected applications, businesses can organise monitoring activities, incident reporting, task assignments and management information within a connected software environment.",
    detail:
      "The system can be configured around your locations, personnel responsibilities, reporting requirements, operational rules and existing technology.",
  },
  {
    icon: Eye,
    number: "2",
    title: "2. AI Video Surveillance Solutions UAE",
    copy: "Use compatible camera feeds as a source of structured operational information through AI-based surveillance software and computer vision.\n\nTraditional surveillance systems provide video coverage, but identifying specific activities or visual conditions may still require considerable manual review.\n\nDepending on your monitoring requirements, AI video surveillance solutions can support:",
    bullets: [
      "Object and activity detection from supported video inputs.",
      "Identification of predefined visual conditions.",
      "Camera-based safety and compliance monitoring.",
      "Configured event detection workflows.",
      "Relevant notifications for identified activities.",
      "Visual monitoring summaries and reporting.",
    ],
    example:
      "For example, a system may be configured to identify a selected activity in a supported camera feed and present the event for review by authorised personnel.",
    caveat:
      "Detection capabilities depend on camera compatibility, video quality, lighting, operating conditions and the computer vision model selected for the use case.",
    link: [
      "/computer-vision-solutions-in-dubai-uae",
      "Computer Vision Solutions UAE",
    ],
  },
  {
    icon: ClipboardCheck,
    number: "3",
    title: "3. Security Incident Management Software",
    copy: "Organise security incident reporting and follow-up through a structured digital workflow.\n\nCustom incident management software can support:",
    bullets: [
      "Centralised incident recording.",
      "Incident categories and priority levels.",
      "Location and time-based event information.",
      "Supporting notes and evidence.",
      "Assignment to responsible personnel.",
      "Incident status and resolution tracking.",
      "Escalation and notification workflows.",
      "Historical incident reports.",
    ],
    detail:
      "Security managers can review reported events, monitor their progress and maintain a more organised record of security-related activities.",
  },
  {
    icon: UsersRound,
    number: "4",
    title: "4. Security Guard Management Software",
    copy: "Coordinate security personnel, shift schedules and daily operational activities through customised workforce management software.\n\nDepending on your business requirements, the system can include:",
    bullets: [
      "Security guard profiles and employee records.",
      "Shift scheduling and duty assignments.",
      "Location-based personnel allocation.",
      "Attendance and check-in workflows.",
      "Patrol task and checkpoint records.",
      "Shift handover reporting.",
      "Task assignments and status updates.",
      "Supervisor and manager dashboards.",
    ],
    detail:
      "Connecting personnel information with operational workflows gives security managers better visibility into staffing activities and responsibilities.",
  },
  {
    icon: Siren,
    number: "5",
    title: "5. Automated Security Alerts and Escalation Workflows",
    copy: "Make sure relevant security events reach the appropriate people through configured notification and escalation processes.\n\nWorkflows can connect detected events, incident reports and predefined operational conditions with follow-up actions.\n\nDepending on the implementation, automation can support event-triggered notifications, incident assignments, priority-based escalation, email and SMS alerts through supported services, reminders and management notifications.",
    detail:
      "These processes help reduce repetitive manual communication and support consistent incident follow-up.",
    link: ["/workflow-automation-in-dubai-uae", "Workflow Automation Services"],
  },
  {
    icon: LayoutDashboard,
    number: "6",
    title: "6. Centralised Security Monitoring Dashboards",
    copy: "Bring operational information from connected security applications into a centralised reporting environment.\n\nCustom dashboards can include:",
    bullets: [
      "Security incident summaries.",
      "Incident status and priority information.",
      "Location-wise monitoring information.",
      "Guard attendance and shift assignments.",
      "Pending incidents and follow-up activities.",
      "Event and alert summaries.",
      "Operational performance reporting.",
      "Historical activity analysis.",
    ],
    detail:
      "Dashboards can be configured around the information security managers need to review, helping them understand activities across different locations.",
    link: [
      "/ai-powered-dashboards-in-dubai-uae",
      "AI Dashboards & Decision Intelligence",
    ],
  },
] as const;

const workflow = [
  [
    "01",
    "Camera and Monitoring Inputs",
    "Receive video and event information from compatible camera infrastructure and supported monitoring applications.",
  ],
  [
    "02",
    "Intelligent Visual Analysis",
    "Computer vision processes configured visual inputs to identify relevant objects, activities or predefined conditions.",
  ],
  [
    "03",
    "Incident Identification and Reporting",
    "Relevant events can be presented for review and converted into structured incident records with location and event information.",
  ],
  [
    "04",
    "Alerts and Task Assignment",
    "Configured workflows notify the appropriate personnel, assign responsibilities and support escalation based on defined operational rules.",
  ],
  [
    "05",
    "Response and Resolution Tracking",
    "Security personnel and managers review incidents, update their status and record the actions taken.",
  ],
  [
    "06",
    "Management Dashboards and Reporting",
    "Relevant information is organised into dashboards and reports to help management review security activities across different locations.",
  ],
] as const;

const environments = [
  [
    "Security Services Companies",
    "Coordinate guard assignments, shift information, incident records, client-site activities and supervisor reporting through connected operational applications.",
  ],
  [
    "Commercial Buildings and Business Facilities",
    "Organise surveillance activities, incident reporting, personnel coordination and operational information across commercial properties.",
  ],
  [
    "Industrial and Warehouse Facilities",
    "Connect supported camera monitoring with safety-related detection workflows, incident records, site reporting and operational dashboards.",
  ],
  [
    "Retail Centres and Shopping Facilities",
    "Manage monitoring workflows, incident records, security assignments and reporting across retail locations and shopping facilities.",
  ],
  [
    "Residential Communities and Property Operators",
    "Coordinate security-related records, personnel responsibilities, reported incidents and monitoring information across residential properties.",
  ],
  [
    "Hospitality and Large Operational Premises",
    "Organise security personnel, incident reporting, monitoring information and operational communication across different areas of a property.",
  ],
] as const;

const customisation = [
  [
    "Configurable Security Workflows",
    "Define incident categories, task assignments, notifications, approval steps and escalation paths according to your organisation's procedures.",
  ],
  [
    "Role-Based Access and Permissions",
    "Configure access for guards, monitoring operators, supervisors, administrators and management based on their responsibilities.",
  ],
  [
    "Multi-Location Operations",
    "Organise relevant security information across multiple premises, monitoring locations and operational teams through a connected system.",
  ],
  [
    "Flexible Reporting Requirements",
    "Configure dashboards and reports around the information security managers need to monitor activities, review pending actions and understand operational trends.",
  ],
  [
    "Security and Data Governance",
    "Consider appropriate user permissions, data access, deployment requirements, audit records and information-handling practices as part of the system architecture. Specific security and privacy requirements should be established during project discovery.",
  ],
] as const;

const integrationAreas = [
  "Existing CCTV and camera infrastructure.",
  "Compatible video management systems.",
  "Access control applications.",
  "Alarm and intercom systems.",
  "Employee and guard management software.",
  "Incident reporting applications.",
  "Business databases and APIs.",
  "Management dashboards and reporting systems.",
] as const;

const processSteps = [
  [
    "01. Discover",
    "Understand Your Security Requirements",
    "We review the operating environment, existing camera infrastructure, security procedures, personnel responsibilities, reporting requirements and current applications.",
  ],
  [
    "02. Design",
    "Plan the Right Software and AI Solution",
    "We define the system structure, monitoring requirements, user roles, incident workflows, integration needs and reporting functionality.",
  ],
  [
    "03. Build",
    "Develop and Integrate Your Solution",
    "We develop the agreed software functionality, configure relevant computer vision capabilities and connect compatible applications and business systems according to the project scope.",
  ],
  [
    "04. Improve",
    "Validate, Deploy and Refine",
    "We test the solution against agreed requirements, validate integrations and detection behaviour, deploy it into the intended environment and refine workflows using operational feedback.",
  ],
] as const;

const faqs = [
  [
    "What is security management software?",
    "Security management software helps businesses organise surveillance activities, security personnel, incident reporting, alerts and operational information through connected applications. Custom solutions can combine different security workflows and reporting requirements within one system.",
  ],
  [
    "What are AI video surveillance solutions?",
    "AI video surveillance solutions use computer vision to analyse supported video inputs and identify predefined objects, activities or visual conditions. They can support event detection, safety monitoring, notifications and camera analytics, depending on the monitoring requirements.",
  ],
  [
    "Can AI-based surveillance software work with existing CCTV cameras?",
    "It may be possible when existing cameras and video management systems provide compatible video access, protocols or APIs. A technical assessment is required to confirm compatibility, video quality, access permissions and the appropriate processing approach.",
  ],
  [
    "Can security management software manage guards and shift schedules?",
    "Yes. Custom software can support security guard profiles, shift scheduling, duty assignments, attendance, patrol records, task management and supervisor reporting, depending on the required functionality.",
  ],
  [
    "Can security incidents trigger automatic notifications?",
    "Yes. Configured workflows can notify assigned personnel or supervisors when incidents are recorded, priorities change or defined escalation conditions are met. Notification channels depend on the available integrations.",
  ],
  [
    "Can security surveillance software integrate with access control systems?",
    "Integration may be possible with compatible access control applications and related infrastructure. The implementation depends on system vendors, available APIs, connectivity and technical documentation.",
  ],
  [
    "Does AI-powered surveillance replace security personnel?",
    "No. AI-powered monitoring supports security teams by identifying configured events and organising relevant information. Security professionals remain responsible for reviewing alerts, assessing situations and taking appropriate action.",
  ],
  [
    "Does Oglas AI develop security management software in Dubai and the UAE?",
    "Yes. Oglas AI develops custom software and practical AI solutions for businesses in Dubai and across the UAE. Security-related applications can include computer vision, incident workflows, guard operations, monitoring dashboards, system integrations and automated alerts, depending on project requirements.",
  ],
] as const;

type RelatedItem = {
  href: string;
  title: string;
  copy: string;
  cta: string;
};

const relatedServices: readonly RelatedItem[] = [
  {
    href: "/computer-vision-solutions-in-dubai-uae",
    title: "Intelligent Computer Vision",
    copy: "Explore Intelligent Computer Vision for camera-based visual analysis, object and activity detection, safety monitoring and operational visibility.",
    cta: "Explore the service",
  },
  {
    href: "/workflow-automation-in-dubai-uae",
    title: "Workflow Automation",
    copy: "Understand how Workflow Automation Services connect automated notifications, approvals, task assignments and escalation workflows.",
    cta: "Explore the service",
  },
  {
    href: "/ai-powered-dashboards-in-dubai-uae",
    title: "AI Dashboards & Decision Intelligence",
    copy: "Explore AI Dashboards & Decision Intelligence to organise information from connected systems into useful management dashboards and reports.",
    cta: "Explore the service",
  },
  {
    href: "/industrial-iot-companies-in-dubai-uae",
    title: "Industrial IoT Integration",
    copy: "Learn how Industrial IoT Integration Services connect compatible devices, sensors, alarms and intercoms with monitoring applications and automated alerts.",
    cta: "Explore the service",
  },
] as const;

const relatedInsights: readonly RelatedItem[] = [
  {
    href: "/insights/improve-sla-compliance-multi-site-facility-management-uae",
    title:
      "How UAE Facility Management Companies Can Improve SLA Compliance Across Multi-Site Operations",
    copy: "Understand how connected service requests, task assignments, alerts and reporting can improve operational control across multiple properties.",
    cta: "Read the article",
  },
  {
    href: "/insights/ai-workflow-automation-business-operations",
    title:
      "AI Workflow Automation: How Businesses Can Automate Operations, Reduce Manual Work, and Scale Faster",
    copy: "Explore how workflow automation connects business rules, notifications, approvals, tasks and applications into structured processes.",
    cta: "Read the article",
  },
  {
    href: "/insights/custom-software-development-uae-build-vs-buy",
    title: "Custom Software Development in UAE: When Should You Build Instead of Buy?",
    copy: "Understand when a tailored software solution may be more suitable than adapting multiple off-the-shelf applications to specialised business workflows.",
    cta: "Read the article",
  },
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

export default function SecuritySurveillancePage() {
  return (
    <>
      <FaqStructuredData
        faqs={faqs.map(([question, answer]) => ({ question, answer }))}
      />
      <PageHero
        splitTitle={false}
        title="Custom Security Management Software & AI Solutions for UAE Businesses"
        summary="Managing security across buildings, facilities and multiple locations involves more than installing surveillance cameras. Security teams need to monitor camera activity, coordinate personnel, record incidents, manage alerts and provide management with a clear view of daily operations."
      >
        <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
          Oglas AI develops custom security management software for businesses
          in Dubai and across the UAE. We connect compatible surveillance
          systems, AI-powered video monitoring, incident management, guard
          operations and reporting dashboards through software designed around
          your operational requirements.
        </p>
        <p className="mt-5 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
          Whether you manage a security services company, commercial property,
          industrial facility or multi-location operation, our solutions help
          organise security activities through connected applications, computer
          vision and automated workflows.
        </p>
        <div className="mt-8">
          <TalkToOglas
            className="btn btn-light max-w-full whitespace-normal"
            defaultProjectType="Security & Surveillance Software"
          >
            Discuss Your Security Software Requirements
            <ArrowRight className="h-4 w-4" />
          </TalkToOglas>
        </div>
      </PageHero>

      {/* Section 1 — Challenges */}
      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title="Security Surveillance Software UAE: Common Operational Challenges"
            summary="Security companies and businesses managing multiple properties often face challenges when surveillance, personnel coordination and incident reporting operate through separate systems."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {challenges.map(([title, copy]) => (
              <article
                key={title}
                className="rounded-2xl border border-brand/10 bg-white p-7"
              >
                <ShieldCheck className="h-6 w-6 text-emerald" />
                <h3 className="mt-5 text-xl font-semibold text-onyx">{title}</h3>
                <Paragraphs className="mt-3 text-base leading-8 text-steel">
                  {copy}
                </Paragraphs>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2 — Solutions */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle title="Security Management Software Solutions for UAE Businesses" />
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
                {solution.bullets ? (
                  <ul className="mt-6 grid gap-3 text-base leading-7 text-steel">
                    {solution.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {solution.example ? (
                  <p className="mt-5 text-base leading-8 text-steel">
                    {solution.example}
                  </p>
                ) : null}
                {solution.caveat ? (
                  <p className="mt-3 text-sm leading-7 text-steel/80">
                    {solution.caveat}
                  </p>
                ) : null}
                {solution.detail ? (
                  <Paragraphs className="mt-6 text-base leading-8 text-steel">
                    {solution.detail}
                  </Paragraphs>
                ) : null}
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

      {/* Section 3 — Connected Workflow */}
      <section className="bg-onyx py-20 text-white md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <div className="max-w-4xl">
            <h2 className="mt-6 text-4xl leading-[1.05] md:text-[3.2rem]">
              Connected Security Operations Workflow
            </h2>
            <h3 className="mt-8 text-2xl font-semibold">
              From Camera Monitoring to Incident Review and Reporting
            </h3>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              A connected security workflow helps information move from
              surveillance inputs to incident review and operational follow-up.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {workflow.map(([number, title, copy]) => (
              <article
                key={number}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <span className="text-xs font-semibold tracking-[0.16em] text-cyan">
                  {number}.
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/70">{copy}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-sm leading-7 text-white/65">
            The actual workflow depends on the monitoring objective, camera
            infrastructure, available integrations and operational procedures.
            AI-generated detections should support human review rather than
            replace security judgement.
          </p>
        </div>
      </section>

      {/* Section 4 — Environments */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title="Security Software for Different Business Environments"
            summary="Different organisations have different monitoring requirements, operating structures and security responsibilities. Oglas AI develops customised software around these differences."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {environments.map(([title, copy]) => (
              <article
                key={title}
                className="rounded-2xl border border-brand/10 bg-pearl p-7"
              >
                <Camera className="h-6 w-6 text-emerald" />
                <h3 className="mt-5 text-xl font-semibold text-onyx">{title}</h3>
                <p className="mt-3 text-base leading-8 text-steel">{copy}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-base leading-8 text-steel md:text-lg">
            Businesses evaluating smart security solutions in the UAE can use
            these capabilities to build a connected operational environment
            around their existing security infrastructure.
          </p>
        </div>
      </section>

      {/* Section 5 — Custom Software Built Around Your Requirements */}
      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title="Custom Security Software Built Around Your Requirements"
            subheading="Workflows, Permissions and Reporting That Fit Your Organisation"
            summary="Security operations differ by location, monitoring requirements, personnel structure and reporting responsibilities. Oglas AI designs software around the processes and information your teams need."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {customisation.map(([title, copy]) => (
              <article
                key={title}
                className="rounded-2xl border border-brand/10 bg-white p-7"
              >
                <Workflow className="h-6 w-6 text-emerald" />
                <h3 className="mt-5 text-xl font-semibold text-onyx">{title}</h3>
                <p className="mt-3 text-base leading-8 text-steel">{copy}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-base leading-8 text-steel md:text-lg">
            The objective is to develop software that supports existing security
            procedures while improving coordination, automation and operational
            visibility.
          </p>
        </div>
      </section>

      {/* Section 6 — Integration */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title="Integration With Existing Security and Surveillance Systems"
            subheading="Connect Compatible CCTV, Access Control and Monitoring Applications"
            summary={
              "Businesses may already use CCTV cameras, video management applications, access control systems, alarms, intercoms and workforce applications.\n\nReplacing every existing application may not be necessary. A custom software project can assess how compatible systems can be connected to organise relevant information."
            }
          />
          <div className="mt-10 rounded-2xl border border-brand/10 bg-pearl p-8">
            <h3 className="text-xl font-semibold text-onyx">
              Potential integration areas include:
            </h3>
            <ul className="mt-6 grid gap-3 text-base leading-7 text-steel md:grid-cols-2">
              {integrationAreas.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Network className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6 max-w-3xl text-base leading-8 text-steel md:text-lg">
            Integration methods depend on vendor APIs, available protocols, data
            access, licensing and technical compatibility.
          </p>
          <p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">
            Where connected devices, sensors and field monitoring are part of
            the requirement, explore our{" "}
            <ServiceLink href="/industrial-iot-companies-in-dubai-uae">
              Industrial IoT Integration Services
            </ServiceLink>
            .
          </p>
        </div>
      </section>

      {/* Section 7 — Process */}
      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title="How Oglas AI Develops Security Management Software"
            subheading="From Understanding Your Security Operations to Implementing the Right Solution"
            summary="A successful project begins with understanding how your organisation monitors locations, manages personnel and responds to security-related events."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map(([number, subtitle, copy]) => (
              <article
                key={number}
                className="rounded-2xl border border-brand/10 bg-white p-7"
              >
                <span className="text-xs font-semibold tracking-[0.16em] text-emerald">
                  {number}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-onyx">{subtitle}</h3>
                <p className="mt-3 text-base leading-7 text-steel">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8 — FAQ */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle title="Frequently Asked Questions" />
          <div className="mt-10 grid gap-4">
            {faqs.map(([question, answer]) => (
              <details
                key={question}
                className="group rounded-2xl border border-brand/10 bg-pearl p-6 open:bg-white"
              >
                <summary className="flex cursor-pointer items-start justify-between gap-6 text-lg font-semibold text-onyx">
                  {question}
                  <span
                    aria-hidden="true"
                    className="mt-1 h-5 w-5 shrink-0 text-emerald transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 text-base leading-8 text-steel">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9 — Related services and insights */}
      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title="Related Software Services and Insights"
            subheading="Explore Connected Software, AI and Automation Resources"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {relatedServices.map((item) => (
              <article
                key={item.href}
                className="rounded-2xl border border-brand/10 bg-white p-7"
              >
                <RadioTower className="h-6 w-6 text-emerald" />
                <h3 className="mt-5 text-xl font-semibold text-onyx">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-8 text-steel">{item.copy}</p>
                <p className="mt-5">
                  <ServiceLink href={item.href}>{item.cta}</ServiceLink>
                </p>
              </article>
            ))}
          </div>

          <h3 className="mt-16 text-2xl font-semibold text-onyx">
            Recommended Insights
          </h3>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {relatedInsights.map((item) => (
              <article
                key={item.href}
                className="rounded-2xl border border-brand/10 bg-white p-6"
              >
                <BarChart3 className="h-6 w-6 text-emerald" />
                <h4 className="mt-5 text-lg font-semibold text-onyx">
                  {item.title}
                </h4>
                <p className="mt-3 text-base leading-7 text-steel">{item.copy}</p>
                <p className="mt-5">
                  <ServiceLink href={item.href}>{item.cta}</ServiceLink>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10 — Final CTA */}
      <section className="bg-onyx py-20 text-white md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <div className="max-w-3xl">
            <h2 className="text-4xl leading-[1.05] md:text-[3.2rem]">
              Build More Connected Security Operations
            </h2>
            <p className="mt-6 text-base leading-8 text-white/80 md:text-lg">
              Bring compatible surveillance systems, security personnel,
              incident workflows and management reporting into a software
              environment designed around your organisation.
            </p>
            <p className="mt-5 text-base leading-8 text-white/80 md:text-lg">
              Oglas AI helps businesses assess their existing infrastructure,
              identify practical opportunities for computer vision and
              automation, and define custom security solutions for their
              operations in Dubai and across the UAE.
            </p>
            <div className="mt-8 flex items-start gap-3 text-sm leading-7 text-white/60">
              <AlarmSmoke className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
              <span>
                AI-generated detections support human review. Security
                professionals remain responsible for alert assessment and
                action.
              </span>
            </div>
            <div className="mt-10">
              <TalkToOglas
                className="btn btn-light max-w-full whitespace-normal"
                defaultProjectType="Security & Surveillance Software"
              >
                Discuss Your Security Software Requirements
                <ArrowRight className="h-4 w-4" />
              </TalkToOglas>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
