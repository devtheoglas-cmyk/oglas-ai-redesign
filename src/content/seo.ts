export type SeoEntry = {
  title?: string;
  description: string;
};

export const staticPageSeo: Record<string, SeoEntry> = {
  "/": {
    title: "Software Development Companies in UAE | Oglas AI",
    description:
      "Oglas AI is among the software development companies in UAE, delivering custom software, business process automation, ERP and AI solutions for businesses.",
  },
  "/services": {
    title: "Custom Software & AI Solutions in Dubai | Oglas AI Services",
    description:
      "Explore Oglas AI's custom software development and AI solutions in Dubai, including ERP systems, payroll automation, workflow automation, computer vision, marketing automation, and AI dashboards.",
  },
  "/industries": {
    title: "Custom Software & AI Solutions for Industries | Oglas AI",
    description:
      "Custom software and AI for UAE manufacturing, healthcare, manpower, retail, trading, security and facility management firms. Book a free consultation.",
  },
  "/industries/forex-trading": {
    title: "AI for Forex Brokers & Trading Companies | Oglas AI",
    description:
      "AI agents, trading intelligence and automation for Forex and CFD brokers, fintechs, liquidity providers and prop firms. Download the brochure.",
  },
  "/industries/manpower-staffing": {
    title: "Manpower & Staffing Software in UAE | Oglas AI",
    description:
      "Custom software for UAE manpower companies, including employee self-service, payroll automation, document tracking and HR approval workflows.",
  },
  "/industries/security-surveillance": {
    title: "Security Management Software & AI Surveillance in UAE | Oglas AI",
    description:
      "Custom security management software and AI video surveillance for UAE businesses. Connect CCTV, incident workflows, guard operations and monitoring dashboards.",
  },
  "/industries/manufacturing": {
    title: "Manufacturing Software Solutions in UAE | Oglas AI",
    description:
      "Custom manufacturing software for UAE industrial businesses. Connect production workflows, inventory, maintenance, ERP data and BI dashboards.",
  },
  "/case-studies": {
    title: "Custom Software & AI Case Studies | Oglas AI",
    description:
      "See how Oglas AI cut payroll from 1-2 days to under 10 seconds and saved 300 HR minutes a day with custom software, ERP and AI. Read the case studies.",
  },
  "/insights": {
    title: "AI, Automation & Software Insights | Oglas AI",
    description:
      "Practical guides from Oglas AI on custom software, AI adoption, ERP, workflow automation and computer vision for UAE businesses. Read the latest.",
  },
  "/about": {
    title: "About Oglas AI | Business Process Automation & AI",
    description:
      "Meet Oglas AI, a Dubai-based technology partner delivering business process automation, custom software and practical AI for businesses across the UAE.",
  },
  "/build": {
    title: "Build Your Custom Software | Oglas AI Build Lab",
    description:
      "Step into the Oglas AI Build Lab: choose a core, add modules, experience and AI, and watch your custom business software assemble in real time.",
  },
  "/contact": {
    title: "Contact Oglas AI | Custom Software & AI Solutions",
    description:
      "Talk to Oglas AI in Dubai about custom software, ERP, workflow automation or AI. Book a free consultation and we’ll map the right solution.",
  },
  "/privacy": {
    description:
      "Read the Oglas AI Privacy Policy and Terms & Conditions to learn how we collect, use, protect and manage information when you use our website or contact us.",
  },
};

export const serviceSeo: Record<string, SeoEntry> = {
  "custom-software-development-services-in-dubai-uae": {
    title: "Custom Software Development Company in Dubai | Oglas AI",
    description:
      "Oglas AI provides custom software development services in Dubai, building business applications, ERP, CRM and custom enterprise software for businesses across the UAE.",
  },
  "erp-software-company-in-dubai-uae": {
    title: "ERP Software for Business in Dubai | Oglas AI",
    description:
      "Oglas AI develops custom ERP software for businesses in Dubai, connecting finance, inventory, sales, HR, payroll and business operations.",
  },
  "payroll-software-development-in-dubai-uae": {
    title: "Custom Payroll Software Development in Dubai | Oglas AI",
    description:
      "Custom payroll software development in Dubai, UAE. Automate salary calculations, WPS/SIF files, gratuity, overtime and attendance-linked payroll.",
  },
  "computer-vision-solutions-in-dubai-uae": {
    title: "Computer Vision Solutions in Dubai & UAE | Oglas AI",
    description:
      "Custom computer vision solutions in Dubai, UAE: object detection, safety monitoring, visual inspection and camera analytics. Book a free consultation.",
  },
  "workflow-automation-in-dubai-uae": {
    title: "Workflow Automation Services in UAE & Dubai | Oglas AI",
    description:
      "Oglas AI provides workflow automation services in the UAE and Dubai, connecting approvals, document routing, notifications and business process automation.",
  },
  "marketing-automation-agency-in-dubai-uae": {
    title: "Marketing Automation Agency in Dubai | Oglas AI",
    description:
      "Oglas AI provides marketing automation services in Dubai for UAE businesses, connecting lead capture, CRM updates, sales follow-ups and campaign reporting.",
  },
  "employee-self-service-in-dubai-uae": {
    title: "Employee Self Service Software in UAE | Oglas AI",
    description:
      "Oglas AI provides employee self-service software and HR portal services in the UAE, helping businesses manage employee records, documents, leave requests and approvals.",
  },
  "industrial-iot-companies-in-dubai-uae": {
    title: "Industrial IoT Solutions in Dubai | Oglas AI",
    description:
      "Oglas AI delivers industrial IoT solutions in Dubai and across the UAE, connecting sensors, gateways and field devices with live monitoring, automated alerts and reporting.",
  },
  "ai-powered-dashboards-in-dubai-uae": {
    title: "AI powered Dashboard Services Dubai | Oglas AI",
    description:
      "Oglas AI provides AI dashboard services in Dubai and the UAE, connecting business data with AI-powered insights, forecasting, alerts, and decision support.",
  },
  "ai-powered-document-processing-in-dubai-uae": {
    title: "AI Document Processing in UAE & Dubai | Oglas AI",
    description:
      "Oglas AI delivers AI document processing in the UAE and Dubai, with intelligent extraction, classification, validation and document workflows with human review.",
  },
  "ai-chatbot-development-in-dubai-uae": {
    title: "AI Chatbot Development in Dubai | Oglas AI",
    description:
      "Oglas AI is an AI chatbot development company in Dubai, creating custom assistants for customer support, HR and business knowledge across the UAE.",
  },
};

export const insightTitleOverrides: Readonly<Record<string, string>> = {
  "everyone-wants-an-ai-agent-what-your-business-needs-first":
    "Everyone Wants an AI Agent. What You Need First | Oglas AI",
  "the-difference-between-ai-that-looks-smart-and-ai-that-saves-money":
    "AI That Looks Smart vs AI That Saves Money | Oglas AI",
};

export const insightSeo: Record<string, SeoEntry> = {
  "ai-automation-business-processes": {
    description: "Discover 10 business processes you can automate with AI in 2026, from document processing and customer support to AI agents and reporting.",
  },
  "ai-search-optimization-uae-businesses": {
    description: "Learn how AI search optimization helps UAE businesses get visible in search engines and AI platforms through helpful content and technical SEO.",
  },
  "what-to-automate-before-ai": {
    title: "What to Automate Before Investing in AI | Oglas AI",
    description:
      "Learn which business processes UAE companies should automate before adopting AI. Discover how workflow automation, clean data, and streamlined operations improve AI success.",
  },
  "computer-vision-operational-intelligence": {
    title: "How Computer Vision Improves Business Operations | Oglas AI",
    description:
      "Learn how AI-powered computer vision transforms camera feeds into real-time alerts, operational insights, automated monitoring, and business intelligence.",
  },
  "payroll-erp-foundation": {
    title: "Why Payroll Should Be Part of Your ERP System | Oglas AI",
    description:
      "Learn why integrating payroll into your ERP system improves HR, attendance, finance, approvals, and compliance while reducing manual work and operational inefficiencies.",
  },
};
