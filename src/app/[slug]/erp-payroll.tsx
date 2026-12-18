import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FaqStructuredData } from "@/components/structured-data";
import { TalkToOglas } from "@/components/talk-modal";
import { serviceSeo } from "@/content/seo";

const baseUrl = "https://www.oglas-ai.com";
const erpUrl = `${baseUrl}/erp-software-company-in-dubai-uae`;

function StructuredData() {
  const description = serviceSeo["erp-software-company-in-dubai-uae"].description;
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
      { "@type": "ListItem", position: 2, name: "ERP Software for Business in Dubai", item: erpUrl },
    ],
  };
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${erpUrl}#service`,
    name: "ERP Software for Business in Dubai",
    serviceType: "ERP Software Development",
    description,
    provider: { "@type": "Organization", "@id": `${baseUrl}/#organization`, name: "Oglas AI", url: baseUrl },
    areaServed: ["Dubai, United Arab Emirates", "United Arab Emirates"],
    url: erpUrl,
  };
  const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumb) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(service) }} /></>;
}

export const erpPayrollFaqs = [
  { question: "What is ERP software and how does it help businesses?", answer: "ERP software connects different business functions, such as finance, inventory, sales, HR and operations, through a centralized system. It helps improve information sharing and coordination between departments." },
  { question: "Can ERP software be customized for our business?", answer: "Yes. Custom ERP software can be developed around your business workflows, operational requirements, user roles and existing applications." },
  { question: "How much does ERP software development cost in Dubai?", answer: "The cost depends on the number of modules, customization, integrations, system complexity and development requirements. A project assessment is needed to estimate the cost." },
  { question: "Can ERP software integrate with existing business applications?", answer: "Yes. ERP software can integrate with compatible accounting, CRM, HR, payroll and other business applications through APIs and suitable integration methods." },
  { question: "How long does ERP software implementation take?", answer: "The implementation timeline depends on project scope, modules, integrations, data migration and testing requirements. The timeline can be estimated after understanding the business requirements." },
  { question: "Can ERP software manage multiple branches and departments?", answer: "Yes. Custom ERP systems can support multiple branches, departments, users and centralized reporting, depending on the required system architecture." },
];

const modules = [
  ["Finance & Accounting Management", "Organize financial information, expenses, payments, project costs and reporting workflows."],
  ["Inventory & Procurement Management", "Manage stock information, inventory movements, purchase workflows and supplier coordination."],
  ["Sales & Order Management", "Connect customer information, sales activities, order processing and related business workflows."],
  ["HR & Employee Management", "Organize employee records, leave management, attendance information and employee-related processes."],
  ["Payroll & Attendance Management", "Connect employee information, attendance, payroll inputs and approval workflows as part of your wider ERP environment."],
  ["Project & Operations Management", "Manage project information, operational activities, work orders and project-related reporting."],
  ["Reporting & Business Intelligence", "Connect information from different departments through centralized reports and management dashboards."],
] as const;

const developmentSteps = [
  ["01. Discover", "Understand your business operations, existing systems, departments and software requirements."],
  ["02. Design", "Plan the ERP architecture, modules, user interfaces, workflows and integrations."],
  ["03. Develop & Integrate", "Build the required modules and connect relevant business applications and systems."],
  ["04. Test & Deploy", "Validate system functionality, migrate relevant data, test workflows and prepare the ERP solution for deployment."],
] as const;

export function ErpPayrollPage() {
  return (
    <>
      <StructuredData />
      <FaqStructuredData faqs={erpPayrollFaqs} />

      <section className="bg-mesh -mt-20 overflow-hidden pb-20 pt-36 text-white md:pb-28 md:pt-44">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <h1 className="max-w-4xl text-[2.7rem] leading-[1.02] sm:text-5xl md:text-6xl">ERP Software for Business in Dubai</h1>
          <p className="mt-7 max-w-3xl text-xl leading-8 text-white/85">Managing finance, inventory, sales, employee information and daily operations through separate systems can make business management complicated. Oglas AI develops ERP software for businesses in Dubai, connecting different departments through customized enterprise resource planning solutions.</p>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/75 md:text-lg">Our ERP systems are designed around your business workflows, operational requirements and existing applications. Whether you need to manage multiple departments, improve information sharing or automate business processes, we build ERP solutions that can grow with your organization.</p>
          <TalkToOglas className="btn btn-light mt-8" defaultProjectType="ERP Software">Book a Free Consultation <ArrowRight className="h-4 w-4" /></TalkToOglas>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto grid w-full max-w-[1160px] gap-10 px-4 lg:grid-cols-[0.8fr_1.2fr]">
          <div><h2 className="text-4xl leading-tight text-onyx md:text-5xl">ERP Solutions in Dubai for Connected Business Operations</h2><h3 className="mt-5 text-xl font-semibold text-onyx">Manage Different Business Functions Through One ERP System</h3></div>
          <div className="space-y-5 text-base leading-8 text-steel md:text-lg"><p>ERP software connects business departments through centralized information and coordinated workflows. Instead of managing disconnected applications and spreadsheets, businesses can bring relevant operational processes together.</p><p>Oglas AI develops ERP solutions in Dubai that can connect:</p><ul className="list-disc space-y-2 pl-6">{["Finance and accounting.", "Inventory and procurement.", "Sales and order management.", "Customer and supplier information.", "HR, attendance and payroll.", "Project and operations management.", "Business reporting and dashboards."].map((item) => <li key={item}>{item}</li>)}</ul><p>The objective is to improve departmental coordination, reduce repetitive manual work and provide management with better visibility into business operations.</p></div>
        </div>
      </section>

      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4"><h2 className="max-w-3xl text-4xl leading-tight text-onyx md:text-5xl">ERP Modules We Develop and Customize</h2><h3 className="mt-5 text-xl font-semibold text-onyx">Business Modules Designed Around Your Requirements</h3><p className="mt-4 max-w-3xl text-base leading-8 text-steel md:text-lg">Every business requires different ERP functionality. Oglas AI develops and customizes modules according to your operational needs.</p><div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{modules.map(([title, body]) => <article className="rounded-2xl border border-brand/10 bg-white p-6" key={title}><h3 className="text-xl font-semibold text-onyx">{title}</h3><p className="mt-3 text-sm leading-7 text-steel">{body}</p></article>)}</div><p className="mt-8 max-w-3xl text-base leading-8 text-steel md:text-lg">Modules can be selected and customized according to the actual business requirements and project scope.</p></div>
      </section>

      <section className="bg-onyx py-20 text-white md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4"><h2 className="max-w-3xl text-4xl leading-tight md:text-5xl">How ERP Software Connects Different Business Departments</h2><h3 className="mt-5 text-xl font-semibold text-white">Create Connected Workflows Across Your Organization</h3><div className="mt-7 max-w-3xl space-y-5 text-base leading-8 text-white/80 md:text-lg"><p>A well-designed ERP system connects information between departments rather than allowing each team to operate independently.</p><p>For example, a connected business workflow can look like this:</p><p className="rounded-xl border border-white/15 bg-white/5 p-5 font-semibold text-white">Sales → Inventory → Procurement → Operations → Finance → Management Reporting</p><p>Customer orders can connect with inventory information, procurement requirements and operational activities. Relevant financial information can then move into connected accounting workflows.</p><p>HR and payroll can operate as supporting modules, connecting employee information, attendance and payroll processes.</p><p>This approach helps businesses reduce duplicate data entry and improve information flow across departments.</p></div></div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4"><h2 className="max-w-3xl text-4xl leading-tight text-onyx md:text-5xl">Custom ERP Software Development and Integration</h2><h3 className="mt-5 text-xl font-semibold text-onyx">ERP Software Development Company in Dubai</h3><div className="mt-6 max-w-3xl space-y-5 text-base leading-8 text-steel md:text-lg"><p>As an ERP software development company in Dubai, Oglas AI develops customized business systems around your organization&apos;s workflows, existing applications and technical requirements.</p><p>Our development approach can include:</p><ul className="list-disc space-y-2 pl-6">{["Custom ERP software development.", "Business-specific workflow configuration.", "Third-party software and API integrations.", "Existing system integration.", "Business data migration.", "User roles and access management.", "Scalable software architecture."].map((item) => <li key={item}>{item}</li>)}</ul><p>Businesses do not always need to replace their existing applications. Where technically suitable, we can connect existing ERP, CRM, HR, finance and other business systems.</p><p>Explore our <Link className="content-link" href="/custom-software-development-services-in-dubai-uae">custom software development services in Dubai</Link>.</p></div></div>
      </section>

      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4"><h2 className="max-w-3xl text-4xl leading-tight text-onyx md:text-5xl">ERP Solutions for Different Industries</h2><h3 className="mt-5 text-xl font-semibold text-onyx">Industry-Specific Business Management Systems</h3><p className="mt-4 max-w-3xl text-base leading-8 text-steel md:text-lg">ERP requirements vary according to industry, business structure and operational complexity.</p><p className="mt-4 max-w-3xl text-base leading-8 text-steel md:text-lg">Oglas AI develops industry-oriented software solutions for businesses with different operational needs.</p><div className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <article className="rounded-2xl border border-brand/10 bg-white p-6"><h3 className="text-xl font-semibold text-onyx">Manufacturing &amp; Industrial</h3><p className="mt-3 text-sm leading-7 text-steel">Connect production information, inventory workflows, project costing and operational reporting.</p><Link className="content-link mt-4 inline-block" href="/industries/manufacturing">Explore Manufacturing Software</Link></article>
          <article className="rounded-2xl border border-brand/10 bg-white p-6"><h3 className="text-xl font-semibold text-onyx">Trading &amp; Distribution</h3><p className="mt-3 text-sm leading-7 text-steel">Coordinate sales orders, inventory, suppliers, purchasing and business reporting.</p></article>
          <article className="rounded-2xl border border-brand/10 bg-white p-6"><h3 className="text-xl font-semibold text-onyx">Manpower &amp; Staffing</h3><p className="mt-3 text-sm leading-7 text-steel">Connect employee records, attendance, payroll, employee self-service and workforce operations.</p><Link className="content-link mt-4 inline-block" href="/industries/manpower-staffing">Explore Manpower &amp; Staffing Solutions</Link></article>
          <article className="rounded-2xl border border-brand/10 bg-white p-6"><h3 className="text-xl font-semibold text-onyx">Retail &amp; Multi-Branch Businesses</h3><p className="mt-3 text-sm leading-7 text-steel">Manage branch operations, stock movement, employee activities and sales reporting.</p></article>
          <article className="rounded-2xl border border-brand/10 bg-white p-6"><h3 className="text-xl font-semibold text-onyx">Facility Management</h3><p className="mt-3 text-sm leading-7 text-steel">Organize work orders, field staff coordination, attendance and service-related workflows.</p></article>
        </div><p className="mt-8 max-w-3xl text-base leading-8 text-steel md:text-lg">The modules and integrations are selected according to each industry&apos;s actual requirements.</p></div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4"><h2 className="max-w-3xl text-4xl leading-tight text-onyx md:text-5xl">Benefits of Custom ERP Software for Businesses in Dubai</h2><h3 className="mt-5 text-xl font-semibold text-onyx">Improve Operational Visibility and Business Coordination</h3><p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">A customized ERP system can help businesses improve their daily operations through connected business information.</p><ul className="mt-7 grid gap-4 md:grid-cols-2">{[["Centralized Operations", "Bring relevant business information into one connected environment."], ["Better Financial Visibility", "Connect operational and financial data for improved reporting."], ["Improved Inventory Control", "Organize stock information and purchasing workflows."], ["Reduced Manual Work", "Automate repetitive administrative activities and information transfers."], ["Better Coordination", "Connect different departments through structured workflows."], ["Informed Decisions", "Provide management with relevant business reports and dashboards."]].map(([title, body]) => <li className="rounded-xl border border-brand/10 bg-pearl p-5" key={title}><strong className="text-onyx">{title}:</strong> <span className="text-steel">{body}</span></li>)}</ul></div>
      </section>

      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4"><h2 className="max-w-3xl text-4xl leading-tight text-onyx md:text-5xl">Our ERP Software Development Process</h2><h3 className="mt-5 text-xl font-semibold text-onyx">From Business Requirements to ERP Implementation</h3><p className="mt-4 max-w-3xl text-base leading-8 text-steel md:text-lg">Oglas AI follows a structured development approach to build ERP systems around your business requirements.</p><div className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-4">{developmentSteps.map(([title, body]) => <article className="rounded-2xl border border-brand/10 bg-white p-6" key={title}><h3 className="text-xl font-semibold text-onyx">{title}</h3><p className="mt-3 text-sm leading-7 text-steel">{body}</p></article>)}</div><p className="mt-8 max-w-3xl text-base leading-8 text-steel md:text-lg">After implementation, the system can be improved as your business requirements evolve.</p></div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4"><h2 className="max-w-3xl text-4xl leading-tight text-onyx md:text-5xl">Why Choose Oglas AI for ERP Software Development?</h2><p className="mt-6 max-w-3xl text-base leading-8 text-steel md:text-lg">Oglas AI focuses on building custom business software around real operational requirements.</p><div className="mt-8 grid gap-4 md:grid-cols-2">{[["Business-First Approach", "We understand your workflows before deciding what software functionality is required."], ["Customized Solutions", "Develop ERP systems around your business processes rather than relying entirely on predefined structures."], ["Integration Capabilities", "Connect existing applications, databases and business systems."], ["Scalable Development", "Build solutions that can accommodate additional workflows, departments and requirements."], ["Relevant Project Experience", "Our work includes ERP and BI solutions for manufacturing, employee self-service systems and payroll automation."]].map(([title, body]) => <article className="rounded-xl border border-brand/10 bg-pearl p-5" key={title}><h3 className="font-semibold text-onyx">{title}</h3><p className="mt-2 text-sm leading-7 text-steel">{body}</p></article>)}</div><h3 className="mt-10 text-2xl font-semibold text-onyx">ERP and BI Dashboards for Steel Manufacturing</h3><p className="mt-4 max-w-3xl text-base leading-8 text-steel md:text-lg">Oglas AI developed an ERP layer and BI dashboards for a steel manufacturing business, connecting workshop activity, project information, costing, client payment cycles and ageing reports.</p><p className="mt-4 max-w-3xl text-base leading-8 text-steel md:text-lg">The solution improved management visibility into operations and helped identify cashflow leakage.</p><Link className="content-link mt-4 inline-block" href="/case-studies">Explore Oglas AI Case Studies</Link></div>
      </section>

      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[960px] px-4"><h2 className="text-4xl leading-tight text-onyx md:text-5xl">Frequently Asked Questions</h2><div className="mt-8 divide-y divide-black/10 rounded-xl border border-black/10 bg-white">{erpPayrollFaqs.map((faq) => <details className="group p-6" key={faq.question}><summary className="flex cursor-pointer list-none justify-between gap-6 pr-2 text-lg font-semibold text-onyx">{faq.question}<span className="text-emerald transition-transform group-open:rotate-45">+</span></summary><p className="mt-4 max-w-3xl text-sm leading-7 text-steel">{faq.answer}</p></details>)}</div></div>
      </section>

      <section className="bg-mesh overflow-hidden py-16 text-white md:py-20"><div className="mx-auto w-full max-w-[1160px] px-4"><h2 className="max-w-3xl text-4xl leading-tight md:text-5xl">Develop a Custom ERP Solution for Your Business</h2><p className="mt-6 max-w-3xl text-base leading-8 text-white/80 md:text-lg">Bring your business departments, operational processes and information together through customized ERP software.</p><p className="mt-4 max-w-3xl text-base leading-8 text-white/80 md:text-lg">Oglas AI develops ERP solutions for businesses in Dubai and across the UAE, helping organizations connect finance, inventory, sales, HR, payroll and business operations.</p><p className="mt-4 max-w-3xl text-base leading-8 text-white/80 md:text-lg">Let&apos;s discuss the right ERP solution for your business.</p><TalkToOglas className="btn btn-light mt-7" defaultProjectType="ERP Software">Book a Consultation <ArrowRight className="h-4 w-4" /></TalkToOglas></div></section>
    </>
  );
}
