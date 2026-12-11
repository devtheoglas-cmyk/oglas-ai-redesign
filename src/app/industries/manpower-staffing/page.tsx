import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Database,
  FileText,
  Gauge,
  ShieldCheck,
  UsersRound,
  Workflow,
} from "lucide-react";
import { FaqStructuredData } from "@/components/structured-data";
import { PageHero } from "@/components/page-hero";
import { TalkToOglas } from "@/components/talk-modal";
import { pageMetadata } from "@/lib/page-metadata";
import { staticPageSeo } from "@/content/seo";

const seo = staticPageSeo["/industries/manpower-staffing"];

export const metadata = pageMetadata({
  title: seo.title!,
  description: seo.description,
  path: "/industries/manpower-staffing",
});

const challenges = [
  [
    "Repeated Employee Queries and HR Follow-ups",
    "HR teams often spend considerable time answering the same questions about employee information, requests, leave and internal procedures. Without a centralised employee portal, routine enquiries can create a continuous administrative workload.",
  ],
  [
    "Manual Employee Request Management",
    "Managing employee requests through different communication channels makes it difficult to monitor submissions, approvals and pending actions. Requests may require repeated follow-ups before reaching the appropriate person.",
  ],
  [
    "Time-Consuming Payroll Processing",
    "Payroll teams may need to collect employee information, review attendance, verify changes and consolidate data before processing salaries. Repetitive manual checks can make payroll operations unnecessarily complicated.",
  ],
  [
    "Disconnected Attendance and Payroll Information",
    "When employee records, attendance information and payroll processes operate separately, teams may need to enter or verify the same information multiple times.",
  ],
  [
    "Employee Document Tracking",
    "Manpower companies need to organise employee-related documents and monitor important expiry dates. Relying entirely on manual tracking can make timely follow-ups difficult.",
  ],
  [
    "Delayed Internal Approvals",
    "Leave requests, employee updates and other HR-related activities may pass through multiple approval levels. Without structured workflows, managers and HR teams can struggle to identify pending actions.",
  ],
  [
    "Limited Workforce Visibility",
    "When employee information and operational records are spread across different systems, management may not have a clear view of relevant workforce and payroll information.",
  ],
] as const;

const processSteps = [
  [
    "Discover",
    "We understand your manpower operations, workforce structure, employee management requirements, existing systems and business challenges.",
  ],
  [
    "Map",
    "We identify the processes that need improvement and map employee workflows, HR requests, attendance, payroll requirements and approval responsibilities.",
  ],
  [
    "Design",
    "We define the software structure, required features, user roles, permissions, workflows and integration approach.",
  ],
  [
    "Build",
    "Our development team builds the agreed software functionality around your business requirements and technical specifications.",
  ],
  [
    "Validate",
    "We test relevant features, user permissions, approval processes, integrations and operational scenarios to ensure the system works according to the agreed requirements.",
  ],
  [
    "Deploy & Improve",
    "We deploy the validated solution and identify opportunities to improve or extend its functionality as your business requirements evolve.",
  ],
] as const;

const faqs = [
  [
    "What Software Does a Manpower Company Need?",
    "The software requirements depend on the company's workforce structure and operational processes. Common requirements include employee self-service portals, HR management, attendance integration, payroll automation, employee document management, approval workflows and workforce reporting.\n\nA custom solution can bring selected processes together based on the company's actual requirements.",
  ],
  [
    "Can Manpower Companies Automate Employee Management?",
    "Yes. Employee-related workflows such as HR requests, leave submissions, document-related activities, approvals and employee information access can be organised through customised software.\n\nThe level of automation depends on the workflows and functionality included in the implementation.",
  ],
  [
    "Can an Employee Self-Service Portal Manage Employee Documents?",
    "An employee self-service portal can support employee document management, relevant document information, configured expiry alerts and employee-related workflows.\n\nThe exact document functionality depends on the agreed project scope and business requirements.",
  ],
  [
    "Can Payroll Software Integrate With Attendance Systems?",
    "Payroll software can integrate with compatible attendance systems where suitable technical integration methods are available.\n\nThis can help approved attendance information flow into payroll workflows and reduce repeated manual data entry. A technical assessment is required to confirm compatibility.",
  ],
  [
    "Can Manpower Software Support Multiple Branches?",
    "Yes. Custom software can be structured around different branches, departments, employee categories and user responsibilities.\n\nThe required access permissions, reporting structure and workflows can be defined during the planning stage.",
  ],
  [
    "Can Oglas AI Customise Software for Staffing Companies?",
    "Yes. Oglas AI develops custom software solutions based on business requirements, including employee self-service portals, HR management workflows, payroll automation, document management and compatible system integrations.\n\nThe solution is planned around your existing processes and the specific functionality your business needs.",
  ],
  [
    "Can We Integrate Our Existing ERP or Payroll Software?",
    "Where the existing systems support suitable integration methods, Oglas AI can assess opportunities to connect them with relevant employee, HR and operational workflows.\n\nCompatibility, data access, available APIs and security requirements are evaluated before implementation.",
  ],
  [
    "How Long Does It Take to Develop Manpower Management Software?",
    "Development time depends on the required features, software complexity, existing system integrations, data requirements and testing scope.\n\nOglas AI first understands your business requirements and defines the proposed development scope before determining an appropriate implementation plan.",
  ],
] as const;

function SectionTitle({
  eyebrow,
  title,
  subheading,
  summary,
}: {
  eyebrow?: string;
  title: string;
  subheading?: string;
  summary?: string;
}) {
  return (
    <div className="max-w-4xl">
      {eyebrow ? <p className="pill">{eyebrow}</p> : null}
      <h2 className="mt-6 text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
        {title}
      </h2>
      {subheading ? (
        <h3 className="mt-5 text-2xl font-light leading-tight text-onyx md:text-[1.9rem]">
          {subheading}
        </h3>
      ) : null}
      {summary ? (
        <p className="mt-5 text-base leading-8 text-steel md:text-lg">
          {summary.split("\n\n").map((paragraph) => (
            <span key={paragraph} className="mb-5 block last:mb-0">
              {paragraph}
            </span>
          ))}
        </p>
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

export default function ManpowerStaffingPage() {
  return (
    <>
      <FaqStructuredData
        faqs={faqs.map(([question, answer]) => ({ question, answer }))}
      />
      <PageHero
        splitTitle={false}
        title="Custom Manpower & Staffing Software for UAE Businesses"
        summary="Managing a growing workforce involves more than maintaining employee records. Manpower and staffing companies need to coordinate employee information, HR requests, attendance, payroll, documents and internal approvals across different teams and locations."
      >
        <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
          Oglas AI develops custom manpower and staffing software for businesses
          in Dubai and across the UAE. We bring employee self-service, HR
          management, payroll automation, document tracking and business
          workflows together through software designed around your
          company&apos;s operational requirements.
        </p>
        <p className="mt-5 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
          Whether you need to simplify everyday HR tasks, connect payroll
          processes or reduce repetitive employee-related administration, we
          build solutions that fit the way your business works.
        </p>
        <div className="mt-8">
          <TalkToOglas
            className="btn btn-light"
            defaultProjectType="Manpower & Staffing Software"
          >
            Discuss Your Software Requirements
            <ArrowRight className="h-4 w-4" />
          </TalkToOglas>
        </div>
      </PageHero>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title="Real Results From Manpower Software Projects"
            subheading="Measurable Improvements in HR and Payroll Operations"
            summary="Good software should make a measurable difference to everyday operations. Oglas AI's manpower-company projects demonstrate how employee self-service and workflow automation can reduce repetitive administrative work and improve processing efficiency."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <article className="rounded-2xl border border-brand/10 bg-pearl p-7">
              <UsersRound className="h-7 w-7 text-emerald" />
              <p className="mt-6 text-4xl font-semibold text-onyx">
                300 Minutes
              </p>
              <p className="mt-3 text-base leading-7 text-steel">
                HR time recovered every day through an employee self-service
                portal.
              </p>
            </article>
            <article className="rounded-2xl border border-brand/10 bg-pearl p-7">
              <Gauge className="h-7 w-7 text-emerald" />
              <p className="mt-6 text-4xl font-semibold text-onyx">110 Hours</p>
              <p className="mt-3 text-base leading-7 text-steel">
                HR time recovered across a 22-working-day month.
              </p>
            </article>
            <article className="rounded-2xl border border-brand/10 bg-pearl p-7">
              <Workflow className="h-7 w-7 text-emerald" />
              <p className="mt-6 text-4xl font-semibold text-onyx">
                Under 10 Seconds
              </p>
              <p className="mt-3 text-base leading-7 text-steel">
                Automated payroll processing step achieved through a payroll
                automation solution integrated with ESS.
              </p>
            </article>
            <article className="rounded-2xl border border-brand/10 bg-pearl p-7">
              <ClipboardCheck className="h-7 w-7 text-emerald" />
              <p className="mt-6 text-3xl font-semibold text-onyx">
                1–2 Business Days to Under 10 Seconds
              </p>
              <p className="mt-3 text-base leading-7 text-steel">
                A significant reduction in the time required for the automated
                payroll processing step compared with the previous manual
                process.
              </p>
            </article>
          </div>
          <p className="mt-8 max-w-4xl text-sm leading-7 text-steel">
            These are results reported from specific Oglas AI projects. Actual
            results depend on the company&apos;s workflows, implementation scope
            and operational conditions. The payroll timing refers to the
            automated processing step and should not be interpreted as a
            guaranteed end-to-end payroll cycle time.
          </p>
        </div>
      </section>

      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title="Challenges Faced by Manpower & Staffing Companies"
            subheading="Managing a Large Workforce Shouldn't Mean More Manual Administration"
            summary={
              "As manpower and staffing companies grow, managing employee information and everyday operations can become increasingly difficult.\n\nHR teams may need to handle hundreds of employee queries, monitor document-related activities, follow up on approvals and coordinate information between different systems.\n\nWhen these activities depend heavily on spreadsheets, emails and manual communication, even routine processes can consume valuable time."
            }
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {challenges.map(([title, copy]) => (
              <article
                key={title}
                className="rounded-2xl border border-brand/10 bg-white p-7"
              >
                <ShieldCheck className="h-6 w-6 text-emerald" />
                <h3 className="mt-5 text-xl font-semibold text-onyx">
                  {title}
                </h3>
                <p className="mt-3 text-base leading-8 text-steel">{copy}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-base leading-8 text-steel md:text-lg">
            The right software can help organise these processes, reduce
            unnecessary manual work and give teams better visibility into
            everyday operations.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title="Custom Software Solutions for Manpower & Staffing Operations"
            subheading="Software That Connects Your Workforce Processes"
            summary={
              "Oglas AI develops customised software solutions that help manpower and staffing companies organise employee information, simplify HR administration and improve payroll and operational workflows.\n\nRather than forcing your business to adapt to a fixed software structure, we design the required functionality around your workforce, responsibilities and existing processes."
            }
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-brand/10 bg-pearl p-8">
              <UsersRound className="h-8 w-8 text-emerald" />
              <h3 className="mt-6 text-2xl font-semibold text-onyx">
                Employee Self-Service &amp; HR Management Software
              </h3>
              <p className="mt-4 text-base leading-8 text-steel">
                Give employees a centralised way to manage supported HR
                activities while helping HR teams reduce repetitive
                administrative work.
              </p>
              <p className="mt-5 text-base leading-8 text-steel">
                An employee self-service portal can include:
              </p>
              <ul className="mt-6 grid gap-3 text-base leading-7 text-steel">
                {[
                  "Centralised employee profiles and relevant employee information.",
                  "Employee requests and leave management workflows.",
                  "Employee document management.",
                  "Document expiry alerts and reminders.",
                  "HR queries and guided employee information.",
                  "Request submission and status tracking.",
                  "Manager approvals and role-based access.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-base leading-8 text-steel">
                Employees can access the relevant information and submit
                supported requests through a structured portal. HR teams and
                managers can monitor requests, review submissions and manage
                approvals through defined workflows.
              </p>
              <p className="mt-5">
                Explore our{" "}
                <ServiceLink href="/employee-self-service-in-dubai-uae">
                  ESS &amp; HR Portal Development Services
                </ServiceLink>
                .
              </p>
            </article>
            <article className="rounded-2xl border border-brand/10 bg-pearl p-8">
              <Database className="h-8 w-8 text-emerald" />
              <h3 className="mt-6 text-2xl font-semibold text-onyx">
                Payroll &amp; Employee Management Software
              </h3>
              <p className="mt-4 text-base leading-8 text-steel">
                Simplify payroll-related operations by connecting employee
                information, attendance, leave, approvals and payroll processes.
              </p>
              <p className="mt-5 text-base leading-8 text-steel">
                Depending on your requirements, customised payroll software can
                support:
              </p>
              <ul className="mt-6 grid gap-3 text-base leading-7 text-steel">
                {[
                  "Centralised employee records.",
                  "Employee attendance information.",
                  "Leave and attendance-related inputs.",
                  "Configurable salary structures.",
                  "Allowances and deductions.",
                  "Overtime and business-specific payroll rules.",
                  "Payroll calculations and processing workflows.",
                  "Payroll reports and management information.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-base leading-8 text-steel">
                By reducing repeated data entry and connecting relevant
                information, businesses can create a more organised payroll
                process.
              </p>
              <p className="mt-6 text-base leading-8 text-steel">
                The system can also be designed to work alongside compatible
                existing HR, attendance and ERP applications, subject to
                technical assessment.
              </p>
              <p className="mt-5">
                Explore our{" "}
                <ServiceLink href="/erp-software-company-in-dubai-uae">
                  ERP &amp; Payroll Automation Services
                </ServiceLink>
                .
              </p>
            </article>
            <article className="rounded-2xl border border-brand/10 bg-pearl p-8">
              <Workflow className="h-8 w-8 text-emerald" />
              <h3 className="mt-6 text-2xl font-semibold text-onyx">
                HR Workflow Automation
              </h3>
              <p className="mt-4 text-base leading-8 text-steel">
                Reduce repetitive follow-ups and improve the way
                employee-related activities move between employees, managers and
                HR teams.
              </p>
              <p className="mt-5 text-base leading-8 text-steel">
                Custom workflow automation can support:
              </p>
              <ul className="mt-6 grid gap-3 text-base leading-7 text-steel">
                {[
                  "Employee request routing.",
                  "Multi-level manager approvals.",
                  "Leave approval workflows.",
                  "Document routing and review.",
                  "Automated notifications and reminders.",
                  "Task assignments and status updates.",
                  "Approval escalation based on defined business rules.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-base leading-8 text-steel">
                For example, when an employee submits a request, the system can
                route it to the appropriate manager, notify the relevant users
                and update its status as the request moves through the
                configured approval process.
              </p>
              <p className="mt-5">
                Explore our{" "}
                <ServiceLink href="/workflow-automation-in-dubai-uae">
                  Workflow Automation Services
                </ServiceLink>
                .
              </p>
            </article>
            <article className="rounded-2xl border border-brand/10 bg-pearl p-8">
              <Gauge className="h-8 w-8 text-emerald" />
              <h3 className="mt-6 text-2xl font-semibold text-onyx">
                Workforce Reporting &amp; Management Dashboards
              </h3>
              <p className="mt-4 text-base leading-8 text-steel">
                Give HR, finance and management teams better access to relevant
                workforce information.
              </p>
              <p className="mt-5 text-base leading-8 text-steel">
                Depending on the agreed project scope, reporting and dashboard
                functionality can include:
              </p>
              <ul className="mt-6 grid gap-3 text-base leading-7 text-steel">
                {[
                  "Employee information summaries.",
                  "Attendance and leave information.",
                  "Payroll reporting.",
                  "Employee request and approval status.",
                  "Workforce-related operational reports.",
                  "Management reporting across supported branches or departments.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-base leading-8 text-steel">
                Instead of collecting information manually from different
                sources, authorised users can access relevant information
                through structured reports and dashboards.
              </p>
              <p className="mt-6 text-base leading-8 text-steel">
                The reporting functionality is designed around the information
                available in connected systems and the requirements established
                during project planning.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-onyx py-20 text-white md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <div className="max-w-4xl">
            <h2 className="text-4xl leading-[1.05] md:text-[3.2rem]">
              How Connected Manpower Software Works
            </h2>
            <h3 className="mt-6 text-2xl font-light leading-tight text-white md:text-[1.9rem]">
              Bring Your Workforce Processes Into One Connected Workflow
            </h3>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              Managing employee information, attendance, HR requests and payroll
              through disconnected systems can create unnecessary administrative
              work.
            </p>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              A connected software environment helps relevant information move
              between the appropriate processes, reducing repeated data entry
              and improving coordination between teams.
            </p>
          </div>
          <p className="mt-8 font-semibold text-white">
            Illustrative Workforce Management Workflow
          </p>
          <div className="mt-12 grid gap-8 pr-8 md:grid-cols-5 md:pr-0">
            {[
              [
                "01",
                "Employee Information & Requests",
                "Employees and authorised users access relevant employee information, submit HR requests and manage supported document-related activities.",
              ],
              [
                "02",
                "HR & Attendance Systems",
                "Employee records, approved requests, leave information and available attendance data are organised within the relevant systems.",
              ],
              [
                "03",
                "Approval & Workflow Automation",
                "Configured business rules route requests and information to the appropriate managers or HR personnel for review and approval.",
              ],
              [
                "04",
                "Payroll Processing",
                "Approved employee and attendance inputs can flow into configured payroll workflows for processing according to the company's salary structures and business rules.",
              ],
              [
                "05",
                "Reporting & Management Visibility",
                "Relevant HR, payroll and workforce information is made available through structured reports and dashboards for authorised users.",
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
                <p className="mt-3 text-sm leading-7 text-white/70">{copy}</p>
                {number !== "05" ? (
                  <ArrowRight
                    aria-hidden="true"
                    className="absolute -right-6 top-1/2 h-5 w-5 -translate-y-1/2 text-white/70"
                  />
                ) : null}
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm leading-7 text-white/65">
            The exact workflow depends on your existing software, integration
            capabilities, company policies and agreed implementation
            requirements.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title="Manpower Software Case Studies"
            subheading="Real Solutions. Measurable Operational Improvements."
            summary={
              "Oglas AI has worked on manpower-company projects focused on reducing repetitive HR administration and improving payroll processing.\n\nThese projects demonstrate how custom software can address specific operational problems rather than simply adding another application to the business."
            }
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-brand/10 bg-pearl p-8">
              <FileText className="h-8 w-8 text-emerald" />
              <h3 className="mt-6 text-2xl font-semibold text-onyx">
                Case Study 01: ESS Portal That Recovered 300 HR Minutes Every
                Day
              </h3>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-brand">
                Industry: Manpower Company
              </p>
              <h4 className="mt-7 text-lg font-semibold text-onyx">
                Challenge
              </h4>
              <p className="mt-5 text-base leading-8 text-steel">
                The HR team was spending a considerable amount of time answering
                repeated employee questions, managing request follow-ups and
                guiding staff through routine HR processes.
              </p>
              <p className="mt-5 text-base leading-8 text-steel">
                Employees depended on HR personnel for basic information and
                updates, creating a continuous administrative workload.
              </p>
              <h4 className="mt-6 text-lg font-semibold text-onyx">Solution</h4>
              <p className="mt-5 text-base leading-8 text-steel">
                Oglas AI developed an employee self-service portal that allowed
                employees to:
              </p>
              <ul className="mt-6 grid gap-3 text-base leading-7 text-steel">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                  <span>Raise HR queries.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                  <span>Check the status of their requests.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                  <span>Access guided information.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                  <span>
                    Manage supported HR interactions through a centralised
                    portal.
                  </span>
                </li>
              </ul>
              <p className="mt-5 text-base leading-8 text-steel">
                This reduced employees&apos; direct dependency on HR personnel
                for repeated questions and helped organise routine HR
                communication.
              </p>
              <h4 className="mt-6 text-lg font-semibold text-onyx">Results</h4>
              <p className="mt-5 text-base leading-8 text-steel">
                <strong>300 minutes</strong> of HR time saved per day.
              </p>
              <p className="mt-5 text-base leading-8 text-steel">
                <strong>110 hours</strong> recovered across a 22-working-day
                month.
              </p>
              <p className="mt-5 text-base leading-8 text-steel">
                Equivalent to nearly <strong>14 working days</strong> of HR
                capacity recovered every month.
              </p>
              <p className="mt-5 text-base leading-8 text-steel">
                The result demonstrates how a well-designed ESS portal can
                reduce repetitive administrative work and allow HR teams to
                focus on more valuable responsibilities.
              </p>
            </article>
            <article className="rounded-2xl border border-brand/10 bg-pearl p-8">
              <Workflow className="h-8 w-8 text-emerald" />
              <h3 className="mt-6 text-2xl font-semibold text-onyx">
                Case Study 02: Payroll Automation With ESS Integration
              </h3>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-brand">
                Industry: Manpower Company
              </p>
              <h4 className="mt-7 text-lg font-semibold text-onyx">
                Challenge
              </h4>
              <p className="mt-5 text-base leading-8 text-steel">
                Payroll processing was a major operational challenge for the
                company.
              </p>
              <p className="mt-5 text-base leading-8 text-steel">
                The existing process required two to three staff members and
                approximately one to two business days to complete a payroll
                cycle. Employee information, payroll inputs and approval-related
                data required manual coordination.
              </p>
              <h4 className="mt-6 text-lg font-semibold text-onyx">Solution</h4>
              <p className="mt-5 text-base leading-8 text-steel">
                Oglas AI automated the payroll workflow and integrated it with
                the employee self-service layer.
              </p>
              <p className="mt-5 text-base leading-8 text-steel">
                The system connected relevant payroll inputs, employee records
                and approval information, reducing the need for manual
                consolidation.
              </p>
              <p className="mt-5 text-base leading-8 text-steel">
                This created a more structured payroll process in which relevant
                information could move through the configured workflow.
              </p>
              <h4 className="mt-6 text-lg font-semibold text-onyx">Results</h4>
              <p className="mt-5 text-base leading-8 text-steel">
                The automated payroll processing step was reduced to{" "}
                <strong>under 10 seconds</strong>.
              </p>
              <p className="mt-5 text-base leading-8 text-steel">
                An estimated <strong>16–48 staff-hours</strong> were recovered
                per payroll cycle.
              </p>
              <p className="mt-5 text-base leading-8 text-steel">
                This represents approximately{" "}
                <strong>2–6 staff working days</strong> potentially saved during
                a monthly payroll run.
              </p>
              <p className="mt-5 text-base leading-8 text-steel">
                The project demonstrates how integrating payroll automation with
                employee-related workflows can reduce repetitive processing work
                and improve operational efficiency.
              </p>
            </article>
          </div>
          <p className="mt-8 text-sm leading-7 text-steel">
            Both projects are presented with client identities and sensitive
            details kept confidential. Results relate to the specific
            implementations and are not guaranteed outcomes for every business.
          </p>
          <Link href="/case-studies" className="btn btn-dark mt-8">
            Explore More Oglas AI Case Studies
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title="Customised for Your Business Operations"
            subheading="Your Workforce Structure. Your Business Rules. Your Software."
            summary="Every manpower and staffing company operates differently. Workforce size, employee categories, branch structure, payroll requirements and approval responsibilities can influence how employee management software should work."
          />
          <p className="mt-5 text-base leading-8 text-steel">
            A generic software solution may not accommodate every operational
            requirement.
          </p>
          <p className="mt-5 text-base leading-8 text-steel">
            Oglas AI approaches custom software development by understanding
            your current processes and defining the functionality required to
            support your business.
          </p>
          <p className="mt-5 text-base leading-8 text-steel">
            Your solution can be designed around:
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[
              [
                "Different Employee Categories",
                "Organise employee information and relevant workflows according to the employee categories and responsibilities defined by your company.",
              ],
              [
                "Multiple Branches and Departments",
                "Structure relevant information and access according to your business locations, departments and operating requirements.",
              ],
              [
                "Role-Based Access and Permissions",
                "Define what employees, managers, HR personnel and authorised users can access or manage.",
              ],
              [
                "Custom Approval Hierarchies",
                "Configure employee requests and internal workflows around your management structure and approval responsibilities.",
              ],
              [
                "Business-Specific Payroll Rules",
                "Configure relevant payroll workflows around salary structures, allowances, deductions, attendance, overtime and other agreed business rules.",
              ],
              [
                "Existing Operational Processes",
                "Build on the way your business already works, identifying opportunities to improve, integrate or automate selected processes.",
              ],
            ].map(([title, copy]) => (
              <article
                key={title}
                className="rounded-2xl border border-brand/10 bg-white p-7"
              >
                <CheckCircle2 className="h-6 w-6 text-emerald" />
                <h3 className="mt-5 text-xl font-semibold text-onyx">
                  {title}
                </h3>
                <p className="mt-3 text-base leading-8 text-steel">{copy}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-base leading-8 text-steel md:text-lg">
            The goal is to provide software that supports your actual operating
            requirements rather than forcing your team into unnecessary workflow
            changes.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title="Our Software Development Process"
            subheading="From Understanding Your Operations to Implementing the Right Solution"
            summary={
              "A successful manpower software project starts with understanding how your business currently operates.\n\nOglas AI follows a structured development process to identify operational requirements, map workflows, develop the solution and validate its functionality before deployment."
            }
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {processSteps.map(([title, copy], index) => (
              <article
                key={title}
                className="rounded-2xl border border-brand/10 bg-pearl p-7"
              >
                <span className="text-xs font-semibold tracking-[0.16em] text-champagne">
                  0{index + 1}.
                </span>
                <h3 className="mt-5 text-2xl font-semibold text-onyx">
                  {title}
                </h3>
                <p className="mt-3 text-base leading-8 text-steel">{copy}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-base leading-8 text-steel md:text-lg">
            This requirements-led approach helps keep software development
            focused on practical operational outcomes.
          </p>
        </div>
      </section>

      <section className="bg-onyx py-20 text-white md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <div className="max-w-4xl">
            <h2 className="text-4xl leading-[1.05] md:text-[3.2rem]">
              Integration With Existing Business Systems
            </h2>
            <h3 className="mt-6 text-2xl font-light leading-tight text-white md:text-[1.9rem]">
              Connect Your Existing HR, Attendance and Payroll Systems
            </h3>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              Manpower companies may already use different systems to manage
              employee information, attendance, payroll and business operations.
            </p>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              Replacing every existing application is not always necessary.
            </p>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              Oglas AI assesses your current software environment and explores
              how compatible systems can work together through suitable
              integrations.
            </p>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              Depending on technical feasibility and project requirements,
              integration opportunities may include:
            </p>
            <ul className="mt-6 grid gap-3 text-base leading-7 text-white/75">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                <span>Existing ERP systems.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                <span>HR management applications.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                <span>Attendance management systems.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                <span>Payroll applications.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                <span>Internal business databases.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                <span>Other compatible business applications.</span>
              </li>
            </ul>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              For example, approved attendance information could be transferred
              into a payroll workflow, while relevant employee records and
              approval information could be made available through an employee
              self-service portal.
            </p>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              Before implementation, we assess available integration methods,
              required data, system compatibility, access permissions and
              data-handling requirements.
            </p>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              The objective is to create a more connected operating environment
              without introducing unnecessary software complexity.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[960px] px-4">
          <SectionTitle title="Frequently Asked Questions" />
          <div className="mt-10 divide-y divide-black/10 rounded-2xl border border-black/10 bg-white">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group p-6">
                <summary className="flex cursor-pointer list-none justify-between gap-6 pr-2 text-lg font-semibold text-onyx marker:hidden">
                  <h3 className="text-lg font-semibold text-onyx">
                    {question}
                  </h3>
                  <span className="text-emerald transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-3xl text-base leading-8 text-steel">
                  {answer.split("\n\n").map((paragraph) => (
                    <span key={paragraph} className="mb-4 block last:mb-0">
                      {paragraph}
                    </span>
                  ))}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <SectionTitle
            title="Related Services & Insights"
            subheading="Explore More Solutions for Connected Business Operations"
            summary="Manpower and staffing software often involves multiple connected business processes. Explore the related Oglas AI services and insights to understand how these technologies can support your operations."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            <article className="rounded-2xl border border-brand/10 bg-white p-7">
              <h3 className="text-xl font-semibold text-onyx">
                ESS &amp; HR Portal Development
              </h3>
              <p className="mt-3 text-base leading-8 text-steel">
                Build employee self-service portals that organise employee
                information, document management, HR requests and approvals.
              </p>
              <p className="mt-5">
                Read more:{" "}
                <ServiceLink href="/employee-self-service-in-dubai-uae">
                  ESS &amp; HR Portals
                </ServiceLink>
              </p>
            </article>
            <article className="rounded-2xl border border-brand/10 bg-white p-7">
              <h3 className="text-xl font-semibold text-onyx">
                ERP &amp; Payroll Automation
              </h3>
              <p className="mt-3 text-base leading-8 text-steel">
                Connect employee records, attendance, leave, payroll, approvals
                and reporting through customised ERP and payroll workflows.
              </p>
              <p className="mt-5">
                Read more:{" "}
                <ServiceLink href="/erp-software-company-in-dubai-uae">
                  ERP &amp; Payroll Automation
                </ServiceLink>
              </p>
            </article>
            <article className="rounded-2xl border border-brand/10 bg-white p-7">
              <h3 className="text-xl font-semibold text-onyx">
                Workflow Automation
              </h3>
              <p className="mt-3 text-base leading-8 text-steel">
                Automate employee requests, approvals, notifications, document
                routing and repetitive internal processes.
              </p>
              <p className="mt-5">
                Read more:{" "}
                <ServiceLink href="/workflow-automation-in-dubai-uae">
                  Workflow Automation Services
                </ServiceLink>
              </p>
            </article>
            <article className="rounded-2xl border border-brand/10 bg-white p-7">
              <h3 className="text-xl font-semibold text-onyx">
                ERP and Payroll Integration in the UAE: A Practical Guide
              </h3>
              <p className="mt-3 text-base leading-8 text-steel">
                Understand how businesses can connect HR, attendance, payroll
                and finance systems to improve information flow and reduce
                manual administration.
              </p>
              <p className="mt-5">
                Read the article:{" "}
                <ServiceLink href="/insights/erp-payroll-integration-uae">
                  ERP and Payroll Integration in the UAE
                </ServiceLink>
              </p>
            </article>
            <article className="rounded-2xl border border-brand/10 bg-white p-7">
              <h3 className="text-xl font-semibold text-onyx">
                ERP Implementation &amp; Rollout Checklist for UAE Companies
              </h3>
              <p className="mt-3 text-base leading-8 text-steel">
                Explore important considerations for planning ERP
                implementations, reviewing integrations, organising data and
                preparing for deployment.
              </p>
              <p className="mt-5">
                Read the article:{" "}
                <ServiceLink href="/insights/erp-implementation-checklist-for-uae-companies">
                  ERP Implementation Checklist for UAE Companies
                </ServiceLink>
              </p>
            </article>
            <article className="rounded-2xl border border-brand/10 bg-white p-7">
              <h3 className="text-xl font-semibold text-onyx">
                ERP &amp; Payroll Automation: Building an AI-Ready Data
                Foundation
              </h3>
              <p className="mt-3 text-base leading-8 text-steel">
                Discover how connected employee, payroll and operational
                information can support more structured business data and future
                automation opportunities.
              </p>
              <p className="mt-5">
                Read the article:{" "}
                <ServiceLink href="/insights/erp-and-payroll-automation-building-an-ai-ready-data-foundation-for-uae-businesses">
                  Building an AI-Ready Data Foundation
                </ServiceLink>
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-mesh overflow-hidden py-16 md:py-20">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <h2 className="mt-5 text-4xl leading-[1.05] text-white md:text-[3.2rem]">
              Ready to Simplify Your Manpower Operations?
            </h2>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              Managing a growing workforce does not have to mean increasing
              administrative work.
            </p>
            <p className="mt-5 text-base leading-8 text-white/75 md:text-lg">
              Connect employee self-service, HR management, payroll automation
              and operational workflows through custom software designed around
              the way your business operates.
            </p>
            <p className="mt-4 text-base leading-8 text-white/75 md:text-lg">
              Whether you want to automate repetitive HR tasks, improve payroll
              processes or connect your existing business systems, Oglas AI can
              help you explore a practical solution based on your requirements.
            </p>
            <p className="mt-5 font-semibold text-white">
              <strong>Discuss Your Software Requirements With Oglas AI</strong>
            </p>
          </div>
          <TalkToOglas
            className="btn btn-light shrink-0"
            defaultProjectType="Manpower & Staffing Software"
          >
            Book a Free Consultation
            <ArrowRight className="h-4 w-4" />
          </TalkToOglas>
        </div>
      </section>
    </>
  );
}
