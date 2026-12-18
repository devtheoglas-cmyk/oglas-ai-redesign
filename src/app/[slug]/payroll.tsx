import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaqStructuredData, ServicePageStructuredData } from "@/components/structured-data";
import { TalkToOglas } from "@/components/talk-modal";

const faqs = [
  { question: "Can Payroll Software Generate WPS/SIF Files?", answer: "Custom payroll systems can prepare salary information and bank or payment-provider-specific files, including SIF where applicable. Exact formats and submission procedures must be confirmed with the selected provider." },
  { question: "Can Payroll Software Calculate End-of-Service Gratuity?", answer: "Yes. The system can implement applicable gratuity calculation rules based on employee categories, contracts and jurisdiction." },
  { question: "Can the System Manage Multiple Branches and Companies?", answer: "Yes. Payroll can be configured for multiple branches, legal entities, employee groups and approval structures." },
  { question: "Can Payroll Software Integrate with Biometric Attendance Devices?", answer: "Yes, where the attendance device or its software supports suitable APIs, data exports or other integration methods." },
  { question: "Should We Choose Custom Payroll or Ready-Made Software?", answer: "Ready-made software may suit standard payroll operations. Custom development is more appropriate when your salary rules, approval processes or integrations require additional flexibility." },
  { question: "How Much Does Custom Payroll Software Development Cost?", answer: "The cost depends on employee volume, modules, integrations, hosting, reporting and implementation requirements." },
  { question: "How Long Does Payroll Software Development Take?", answer: "The implementation timeline depends on project scope, integrations, data migration and the number of payroll workflows involved." },
  { question: "Can You Migrate Existing Employee and Payroll Data?", answer: "Yes. Existing employee records, salary information, leave balances and relevant payroll history can be assessed for migration." },
  { question: "Who Owns the Payroll Data and Where Is It Hosted?", answer: "Data ownership, access permissions, hosting environment, backups and retention policies are defined according to the project agreement and deployment requirements." },
];

const modules = [
  ["Salary Structure and Calculations", "Configure basic salaries, allowances, deductions, variable payments and employee-specific salary rules."],
  ["Attendance and Overtime Management", "Connect attendance records, shifts, timesheets and approved overtime to payroll calculations."],
  ["WPS and SIF File Preparation", "Prepare employee salary information and bank or payment-provider-specific files, including SIF where applicable, according to the selected provider's requirements."],
  ["Leave and End-of-Service Management", "Manage leave balances, unpaid leave, employee exits and applicable end-of-service calculations."],
  ["Salary Advances and Deductions", "Record employee advances, loan repayments and authorised salary deductions with appropriate approval workflows."],
  ["Employee Payslips and ESS", "Generate employee payslips and connect payroll information with employee self-service portals."],
  ["Multi-Branch and Multi-Entity Payroll", "Manage payroll across different branches, legal entities, employee categories and salary cycles."],
  ["Payroll Approvals and Reporting", "Configure payroll approvals, maintain transaction records and generate payroll summaries, reports and accounting exports."],
] as const;

const industries = [
  { title: "Manpower and Labour-Supply Companies", body: "Manage large workforces, employee attendance, site-based timesheets and payroll across multiple projects. A payroll system for manpower companies in the UAE can connect employee records, project attendance, approved timesheets and salary calculations.", link: true },
  { title: "Construction and Contracting Companies", body: "Connect project attendance, shift records, overtime and employee salary calculations." },
  { title: "Facility Management and Security Companies", body: "Manage distributed employees, shift-based payroll and workforce records across multiple locations." },
  { title: "Retail and Multi-Branch Businesses", body: "Coordinate employee salaries, attendance, leave and approvals across different branches." },
  { title: "Healthcare and Accounting Service Providers", body: "Organise employee payroll, salary records and reporting across healthcare operations or multiple client companies." },
] as const;

const developmentSteps = [
  ["01. Discover", "Understand employee categories, salary structures, current payroll processes and business requirements."],
  ["02. Map", "Document attendance inputs, deductions, approvals, WPS requirements and payroll exceptions."],
  ["03. Design", "Define the modules, system architecture, user roles, data flows and integration requirements."],
  ["04. Build", "Develop the agreed payroll modules and connect compatible business systems."],
  ["05. Parallel Run", "Run the new payroll system alongside your existing process for a complete payroll cycle. Compare salary calculations, attendance inputs, deductions and final payroll results before approving the transition."],
  ["06. Deploy", "Validate the payroll results, approve the system for production and plan ongoing improvements."],
] as const;

export function PayrollSoftwarePage() {
  return (
    <>
      <ServicePageStructuredData slug="payroll-software-development-in-dubai-uae" />
      <FaqStructuredData faqs={faqs} />

      <section className="bg-mesh -mt-20 overflow-hidden pb-20 pt-36 text-white md:pb-28 md:pt-44">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <h1 className="max-w-4xl text-[2.7rem] leading-[1.02] sm:text-5xl md:text-6xl">Custom Payroll Software Development in Dubai, UAE</h1>
          <p className="mt-7 max-w-3xl text-xl leading-8 text-white/85">Manage employee salaries, attendance, overtime, deductions and WPS processes through payroll software designed around your business requirements.</p>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/75 md:text-lg">Oglas AI provides custom payroll software development in Dubai for businesses that need flexible salary structures, workforce management and connected payroll workflows.</p>
          <TalkToOglas className="btn btn-light mt-8" defaultProjectType="Payroll Software">Book a Free Consultation <ArrowRight className="h-4 w-4" /></TalkToOglas>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <h2 className="max-w-3xl text-4xl leading-tight text-onyx md:text-5xl">Payroll Challenges for UAE Businesses</h2>
          <div className="mt-8 max-w-3xl space-y-5 text-base leading-8 text-steel md:text-lg">
            <p>Managing payroll through spreadsheets and disconnected systems creates additional work for HR and finance teams. Attendance records, overtime, salary adjustments, advances and leave information often require manual verification before payroll can be processed.</p>
            <p>For manpower and multi-branch businesses, managing different employee categories, work locations and salary rules makes the process even more complex.</p>
            <p>Oglas AI develops payroll automation solutions that connect these activities through structured workflows based on your company&apos;s requirements.</p>
          </div>
        </div>
      </section>

      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <h2 className="max-w-3xl text-4xl leading-tight text-onyx md:text-5xl">Custom Payroll Software Modules</h2>
          <p className="mt-6 max-w-3xl text-base leading-8 text-steel md:text-lg">We develop payroll modules around your salary structures, workforce requirements and business operations.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {modules.map(([title, body]) => <article className="rounded-2xl border border-brand/10 bg-white p-6" key={title}><h3 className="text-xl font-semibold leading-7 text-onyx">{title}</h3><p className="mt-3 text-sm leading-7 text-steel">{body}</p></article>)}
          </div>
        </div>
      </section>

      <section className="bg-onyx py-20 text-white md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <h2 className="max-w-3xl text-4xl leading-tight md:text-5xl">UAE Payroll, WPS and Compliance Requirements</h2>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/80 md:text-lg">Payroll software for UAE businesses must account for the applicable employment framework, employee category, company policies and payment requirements.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-white/5 p-6 md:col-span-2"><h3 className="text-2xl font-semibold">Wage Protection System (WPS)</h3><div className="mt-4 space-y-4 text-sm leading-7 text-white/80 md:text-base"><p>Configure payroll workflows to prepare salary information for the UAE Wage Protection System.</p><p>For private-sector establishments registered with MOHRE, Ministerial Resolution No. 340 of 2026 establishes the first day of each Gregorian month as the due date for wages for the preceding month.</p><p>The resolution also sets an 85% threshold for establishment-level WPS compliance monitoring. This does not remove an employee&apos;s entitlement to their full lawful wages.</p><p>The system can support payment preparation and required records, with submission handled through the employer&apos;s approved bank or WPS payment agent.</p></div></article>
            <article className="rounded-2xl border border-white/10 bg-white/5 p-6"><h3 className="text-xl font-semibold">End-of-Service Gratuity</h3><p className="mt-4 text-sm leading-7 text-white/80">Configure applicable gratuity calculations based on employee categories, employment contracts and the relevant jurisdiction.</p><p className="mt-4 text-sm leading-7 text-white/80">For eligible full-time foreign employees covered by the federal Labour Law, the general formula is 21 days of basic wage for each of the first five years of continuous service and 30 days for each additional year, subject to statutory conditions and limits.</p></article>
            <article className="rounded-2xl border border-white/10 bg-white/5 p-6"><h3 className="text-xl font-semibold">UAE National Pension Requirements</h3><p className="mt-4 text-sm leading-7 text-white/80">Configure relevant employee and employer information for applicable pension and contribution workflows. The applicable pension authority and requirements depend on employee eligibility and the governing pension legislation.</p></article>
            <article className="rounded-2xl border border-white/10 bg-white/5 p-6 md:col-span-2"><h3 className="text-xl font-semibold">Mainland and Free Zone Employment Frameworks</h3><p className="mt-4 text-sm leading-7 text-white/80">Configure payroll according to the applicable jurisdiction. DIFC and ADGM have separate employment regulations and end-of-service arrangements, which should be handled separately from the federal Labour Law framework.</p><p className="mt-4 text-sm leading-7 text-white/80">Oglas AI configures payroll workflows around the applicable requirements identified during project discovery.</p></article>
          </div>
          <p className="mt-8 max-w-4xl text-sm leading-7 text-white/60">Note: Software configuration does not constitute legal advice or guarantee regulatory compliance. Employers should verify applicable obligations with qualified UAE legal or payroll compliance advisers.</p>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <h2 className="max-w-3xl text-4xl leading-tight text-onyx md:text-5xl">Payroll Software for Different Industries</h2>
          <p className="mt-6 max-w-3xl text-base leading-8 text-steel md:text-lg">Different industries require different salary structures, attendance rules and employee management workflows.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {industries.map((item) => <article className="rounded-2xl border border-brand/10 bg-pearl p-6" key={item.title}><h3 className="text-xl font-semibold text-onyx">{item.title}</h3><p className="mt-3 text-sm leading-7 text-steel">{item.body}</p>{"link" in item && item.link ? <Link className="content-link mt-4 inline-block" href="/industries/manpower-staffing">Manpower and Staffing Software Solutions</Link> : null}</article>)}
          </div>
        </div>
      </section>

      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <h2 className="max-w-3xl text-4xl leading-tight text-onyx md:text-5xl">Connect Payroll with Your Existing Business Systems</h2>
          <div className="mt-6 max-w-3xl space-y-5 text-base leading-8 text-steel md:text-lg"><p>Payroll should not operate separately from employee management, attendance and finance.</p><p className="rounded-xl border border-brand/10 bg-white p-5 font-semibold text-onyx">Attendance → Payroll Calculation → Approval → WPS Payment Preparation → Accounting → Reporting</p><p>Oglas AI develops integration workflows that connect compatible biometric attendance devices, HR portals, existing ERP systems and accounting software.</p><p>For example, approved attendance and leave information can flow into payroll calculations, while approved payroll summaries can be transferred to finance for accounting and reporting.</p><p>Read our guide on <Link className="content-link" href="/insights/erp-payroll-integration-uae">ERP and Payroll Integration in the UAE</Link> to understand how these systems work together.</p><p>You can also explore our related <Link className="content-link" href="/employee-self-service-in-dubai-uae">ESS and HR Portal Development</Link>, <Link className="content-link" href="/workflow-automation-in-dubai-uae">Workflow Automation Services</Link>, <Link className="content-link" href="/ai-powered-dashboards-in-dubai-uae">AI Dashboards and Decision Intelligence</Link> and <Link className="content-link" href="/erp-software-company-in-dubai-uae">ERP Software Development</Link>.</p></div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <h2 className="max-w-3xl text-4xl leading-tight text-onyx md:text-5xl">Custom Payroll Software vs Ready-Made Solutions</h2>
          <p className="mt-6 max-w-3xl text-base leading-8 text-steel md:text-lg">The right payroll solution depends on your workforce structure, salary rules and integration requirements.</p>
          <div className="mt-10 overflow-x-auto rounded-xl border border-brand/10"><table className="w-full min-w-[640px] border-collapse text-left text-sm"><thead className="bg-pearl text-onyx"><tr>{["Requirement", "Ready-Made Software", "Custom Payroll Software"].map((x) => <th className="p-4 font-semibold" key={x}>{x}</th>)}</tr></thead><tbody>{[["Standard salary calculations", "Suitable", "Configurable"], ["Complex salary rules", "Product-dependent", "Built to requirements"], ["Multiple branches", "Plan-dependent", "Designed for your structure"], ["Special attendance workflows", "Depends on integrations", "Configurable"], ["Custom reporting", "Product-dependent", "Built to scope"], ["Existing system integration", "Available connectors", "Integration-specific development"]].map((row) => <tr className="border-t border-brand/10" key={row[0]}>{row.map((cell) => <td className="p-4 text-steel" key={cell}>{cell}</td>)}</tr>)}</tbody></table></div>
          <div className="mt-10 max-w-3xl"><h3 className="text-2xl font-semibold text-onyx">When Is Ready-Made Payroll Software Enough?</h3><p className="mt-4 text-base leading-8 text-steel">Ready-made payroll software is often suitable for businesses with standard salary structures, straightforward attendance requirements and supported UAE payroll features.</p><p className="mt-4 text-base leading-8 text-steel">Custom payroll software development is worth considering when existing solutions do not support your company&apos;s specific salary rules, workforce structure, approval workflows or integration requirements.</p></div>
        </div>
      </section>

      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4"><h2 className="max-w-3xl text-4xl leading-tight text-onyx md:text-5xl">Our Payroll Software Development Process</h2><p className="mt-6 max-w-3xl text-base leading-8 text-steel md:text-lg">We follow a structured development process to understand, build and validate your payroll workflows.</p><div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{developmentSteps.map(([title, body]) => <article className="rounded-2xl border border-brand/10 bg-white p-6" key={title}><h3 className="text-xl font-semibold text-onyx">{title}</h3><p className="mt-3 text-sm leading-7 text-steel">{body}</p></article>)}</div></div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4"><h2 className="max-w-3xl text-4xl leading-tight text-onyx md:text-5xl">Payroll Automation Experience at Oglas AI</h2><div className="mt-8 max-w-3xl space-y-5 text-base leading-8 text-steel md:text-lg"><p>Oglas AI has delivered payroll automation with employee self-service integration for a manpower company.</p><p>The previous manual process required two to three staff members and approximately one to two business days to complete a payroll cycle.</p><p>After automation, the specific payroll processing step was reduced to under 10 seconds, with an estimated 16–48 staff-hours recovered per payroll cycle.</p><p>The under-10-second result refers to the automated processing step, not the entire end-to-end monthly payroll cycle. Actual outcomes depend on the workflow and implementation scope.</p><Link className="content-link inline-block" href="/case-studies">Explore our Payroll Automation Case Study.</Link></div></div>
      </section>

      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4"><h2 className="max-w-3xl text-4xl leading-tight text-onyx md:text-5xl">Payroll Software Development Cost and Timeline</h2><p className="mt-6 max-w-3xl text-base leading-8 text-steel md:text-lg">Development cost and implementation time depend on your workforce structure, required modules and integration complexity.</p><div className="mt-10 grid gap-8 md:grid-cols-2"><div><h3 className="text-2xl font-semibold text-onyx">Factors That Affect Development Cost</h3><ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-7 text-steel">{["Number of employees and legal entities.", "Number of branches and work locations.", "Salary structures and payroll rules.", "Attendance and biometric integrations.", "WPS and payment-provider file requirements.", "Reporting, data migration and hosting."].map((x) => <li key={x}>{x}</li>)}</ul></div><div><h3 className="text-2xl font-semibold text-onyx">Implementation Timeline</h3><p className="mt-4 text-base leading-8 text-steel">The project timeline is established after reviewing requirements, system integrations and testing needs. Development planning includes discovery, design, module development, integration testing, parallel payroll validation and deployment.</p></div></div></div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4"><h2 className="max-w-3xl text-4xl leading-tight text-onyx md:text-5xl">Related Payroll and Automation Insights</h2><p className="mt-6 max-w-3xl text-base leading-8 text-steel md:text-lg">Explore these guides to understand payroll integration and business automation requirements.</p><div className="mt-8 grid gap-5 md:grid-cols-3"><article className="rounded-xl border border-brand/10 p-6"><h3 className="text-lg font-semibold text-onyx">ERP and Payroll Integration in the UAE</h3><p className="mt-3 text-sm leading-7 text-steel">Understand how HR, attendance, payroll and finance systems connect through integrated business workflows.</p><Link className="content-link mt-4 inline-block" href="/insights/erp-payroll-integration-uae">Read ERP and Payroll Integration in the UAE.</Link></article><article className="rounded-xl border border-brand/10 p-6"><h3 className="text-lg font-semibold text-onyx">ERP and Payroll Automation: Building an AI-Ready Data Foundation</h3><p className="mt-3 text-sm leading-7 text-steel">Understand how integrated business information supports future automation and AI adoption.</p><Link className="content-link mt-4 inline-block" href="/insights/erp-and-payroll-automation-building-an-ai-ready-data-foundation-for-uae-businesses">Read the AI-Ready Data Foundation Guide.</Link></article><article className="rounded-xl border border-brand/10 p-6"><h3 className="text-lg font-semibold text-onyx">What UAE Companies Should Automate Before Investing Heavily in AI</h3><p className="mt-3 text-sm leading-7 text-steel">Explore payroll, HR and other business processes that UAE companies can automate before expanding their AI initiatives.</p><Link className="content-link mt-4 inline-block" href="/insights/what-uae-companies-should-automate-before-ai">Read What UAE Companies Should Automate Before Investing Heavily in AI.</Link></article></div></div>
      </section>

      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[960px] px-4"><h2 className="text-4xl leading-tight text-onyx md:text-5xl">Frequently Asked Questions</h2><div className="mt-8 divide-y divide-black/10 rounded-xl border border-black/10 bg-white">{faqs.map((faq) => <details className="group p-6" key={faq.question}><summary className="flex cursor-pointer list-none justify-between gap-6 pr-2 text-lg font-semibold text-onyx">{faq.question}<span className="text-emerald transition-transform group-open:rotate-45">+</span></summary><p className="mt-4 max-w-3xl text-sm leading-7 text-steel">{faq.answer}</p></details>)}</div></div>
      </section>

      <section className="bg-mesh overflow-hidden py-16 text-white md:py-20"><div className="mx-auto w-full max-w-[1160px] px-4"><h2 className="max-w-3xl text-4xl leading-tight md:text-5xl">Discuss Your Payroll Software Requirements with Oglas AI</h2><p className="mt-6 max-w-2xl text-base leading-8 text-white/80 md:text-lg">Your payroll processes should match your business rules, not create additional manual work.</p><p className="mt-4 max-w-2xl text-base leading-8 text-white/80 md:text-lg">Oglas AI develops custom payroll software that connects employee records, salary calculations, attendance, payment preparation and business workflows.</p><p className="mt-4 max-w-2xl text-base leading-8 text-white/80 md:text-lg">Tell us how you currently manage payroll, and we will review your requirements and identify suitable opportunities for automation and integration.</p><TalkToOglas className="btn btn-light mt-7" defaultProjectType="Payroll Software">Request a Free Payroll Workflow Review <ArrowRight className="h-4 w-4" /></TalkToOglas></div></section>
    </>
  );
}
