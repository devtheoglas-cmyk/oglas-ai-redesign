import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { ServiceMention } from "@/components/service-mention";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Boxes,
  Brain,
  Building2,
  CheckCircle2,
  CheckSquare,
  CircuitBoard,
  ClipboardCheck,
  Code2,
  Compass,
  Database,
  Eye,
  Factory,
  FileSpreadsheet,
  FileText,
  Gauge,
  GitBranch,
  Globe,
  Hammer,
  Handshake,
  LineChart,
  ListChecks,
  Lock,
  Megaphone,
  MessageSquare,
  Network,
  PenTool,
  Puzzle,
  Radar,
  RefreshCw,
  Rocket,
  Scale,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  UploadCloud,
  UsersRound,
  Workflow,
} from "lucide-react";
import Link from "next/link";
import { services } from "@/content/site";
import { serviceSeo } from "@/content/seo";
import { FaqStructuredData } from "@/components/structured-data";
import { SplitTitle } from "@/components/split-title";
import Image from "next/image";
import { HeroBackdrop } from "@/components/page-hero";
import { ErpPayrollPage } from "./erp-payroll";
import { PayrollSoftwarePage } from "./payroll";
import { TalkToOglas } from "@/components/talk-modal";
import { MarketingAutomationPage } from "./marketing-automation";
import { IndustrialIotPage } from "./industrial-iot";
import { ComputerVisionPage } from "./computer-vision";
import { EssHrPortalsPage } from "./ess-hr-portals";
import { DocumentProcessingPage } from "./document-processing";
import { ChatbotsKnowledgePage } from "./chatbots-knowledge";
import { InlineContentLink } from "@/components/inline-content-link";
import { RelatedInsights } from "@/components/related-insights";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

const workflowFaqs = [
  {
    question: "What is custom workflow automation?",
    answer:
      "Custom workflow automation uses software to automate business processes based on your specific workflows, rules, approvals, systems, and team responsibilities. Instead of forcing your business into a fixed process, the automation is designed around how your organization operates.",
  },
  {
    question: "What business processes can be automated?",
    answer:
      "Most repeatable, rule-based business processes can be automated. Common examples include HR requests, employee onboarding, invoice approvals, expense processing, lead assignment, CRM updates, document workflows, task management, reporting, notifications, and operational approvals.",
  },
  {
    question:
      "Can workflow automation integrate with our existing ERP, CRM, or HR systems?",
    answer:
      "Yes. Custom workflow automation can integrate with existing business systems such as ERP, CRM, HR software, databases, and APIs. This allows businesses to automate processes across their current technology environment without necessarily replacing the systems their teams already use.",
  },
  {
    question:
      "Can custom workflows handle complex approval rules and exceptions?",
    answer:
      "Yes. Custom workflows can be designed to handle multiple approval levels, user roles, conditions, escalations, exceptions, and different business rules. This makes them suitable for processes that go beyond simple trigger-and-action automation.",
  },
  {
    question: "How does Oglas AI develop a workflow automation solution?",
    answer:
      "Oglas AI starts by understanding how your business currently operates, then designs the workflow around your processes and business rules. The solution can then be integrated with your existing systems, tested with your team, deployed into your environment, and refined based on real-world usage.",
  },
  {
    question: "Does Oglas AI provide workflow automation services in Dubai and the UAE?",
    answer:
      "Yes, Oglas AI provides workflow automation services for businesses in Dubai and across the UAE. We design and implement customized workflows for approvals, document routing, task assignments, notifications and business process automation based on existing systems and operational requirements.",
  },
];

const workflowCapabilities = [
  {
    title: "Approval Workflows",
    description:
      "Use approval workflow software designed for UAE businesses to automate request routing, multi-level approvals, reminders, document handling and status updates. Oglas AI develops custom approval workflow solutions for businesses in Dubai and across the UAE, helping teams manage approvals according to their internal processes and business rules.",
  },
  {
    title: "Document Routing",
    description:
      "Automatically route documents between teams, departments, and approval stages based on document type, status, or business rules.",
  },
  {
    title: "Notifications & Alerts",
    description:
      "Trigger emails, alerts, and reminders when an action is required, a deadline is approaching, or a workflow changes status.",
  },
  {
    title: "Task Assignment",
    description:
      "Automatically create and assign tasks to the right team or employee based on your workflow rules, responsibilities, and conditions.",
  },
  {
    title: "Repetitive Process Automation",
    description:
      "Automate recurring business processes that depend on manual data entry, follow-ups, status updates or movement between multiple systems. Business process automation software can help businesses in Dubai and across the UAE coordinate these activities through defined workflows and automation rules.",
  },
];

const workflowTeams = [
  {
    number: "01",
    title: "HR",
    subtitle: "Automate everyday employee processes",
    description:
      "Streamline leave requests, employee onboarding, document collection, approvals, and HR tasks with automated workflows.",
    icon: UsersRound,
  },
  {
    number: "02",
    title: "Finance",
    subtitle: "Keep financial processes moving",
    description:
      "Automate invoice approvals, expense requests, payment workflows, document verification, and finance-related notifications.",
    icon: BarChart3,
  },
  {
    number: "03",
    title: "Operations",
    subtitle: "Connect tasks across your operations",
    description:
      "Coordinate requests, approvals, task assignments and status updates across teams and locations. See how these processes apply to multi-site facility management operations.",
    icon: CircuitBoard,
  },
  {
    number: "04",
    title: "Sales & Marketing",
    subtitle: "Turn leads and campaigns into structured workflows",
    description:
      "Automate lead assignment, follow-ups, CRM updates, campaign processes, approvals, and notifications so opportunities don't get stuck between teams. For marketing-specific lead handling, CRM updates and campaign workflows, explore our marketing automation services.",
    icon: Megaphone,
  },
  {
    number: "05",
    title: "Management",
    subtitle: "Give decision-makers better control",
    description:
      "Automate reporting workflows, approval chains, alerts, escalations, and management requests so important actions reach the right people at the right time.",
    icon: Target,
  },
];

const workflowSteps = [
  {
    number: "01",
    title: "Understand",
    subtitle: "Start with how your business actually works",
    description:
      "We map your existing processes, identify manual bottlenecks, understand business rules, and define where automation can create the most value.",
  },
  {
    number: "02",
    title: "Design",
    subtitle: "Build workflows around your business rules",
    description:
      "We design the workflow logic, user roles, approvals, conditions, notifications, and exception handling around your specific requirements.",
  },
  {
    number: "03",
    title: "Integrate",
    subtitle: "Connect the systems your teams already use",
    description:
      "We integrate workflow automation software with your existing business systems, databases, CRM, ERP, HR systems, APIs, and other tools where required.",
  },
  {
    number: "04",
    title: "Deploy",
    subtitle: "Put the workflow into operation",
    description:
      "We test the automation, validate the workflow with your team, deploy it into your environment, and refine it based on real-world usage.",
  },
];

const workflowBenefits = [
  {
    number: "01",
    title: "Built Around Your Processes",
    subtitle: "Automate the way your business actually works",
    description:
      "Your workflows can follow your existing processes, approval structures, roles, and business rules instead of forcing your team to adapt to a rigid automation platform.",
    icon: Workflow,
  },
  {
    number: "02",
    title: "Works With Your Existing Systems",
    subtitle: "Connect the tools you already depend on",
    description:
      "Custom workflows can work alongside your ERP, CRM, HR software, databases, APIs, and other business systems without requiring you to replace everything.",
    icon: Network,
  },
  {
    number: "03",
    title: "Handle Complex Business Rules",
    subtitle: "Go beyond simple trigger-and-action automation",
    description:
      "Manage multiple approval levels, conditions, exceptions, escalations, dependencies, and role-based actions that standard automation tools may not handle well.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Scale With Your Business",
    subtitle: "Expand automation as your operations grow",
    description:
      "Start with the processes that create the most manual work and gradually extend automation across teams, departments, locations, and new business requirements.",
    icon: Rocket,
  },
  {
    number: "05",
    title: "More Control Over Your Workflow",
    subtitle: "Keep your processes aligned with your business",
    description:
      "With custom workflow automation, you have greater control over how tasks move, who approves them, what happens when something changes, and how information flows between systems.",
    icon: CheckCircle2,
  },
];

const aiDashboardsFaqs = [
  {
    question: "What are AI dashboards?",
    answer:
      "AI dashboards are business intelligence dashboards that combine business data with AI-assisted analysis to help teams understand performance and make informed decisions. Unlike basic reporting dashboards that mainly display historical metrics, AI dashboards can identify patterns, highlight unusual changes, support predictive analytics and summarise important movements in business data. Oglas AI develops custom AI dashboards around the KPIs, systems and decisions that matter to each business.",
  },
  {
    question:
      "What is the difference between traditional dashboards and AI-powered dashboards?",
    answer:
      "Traditional dashboards primarily display business metrics and historical performance. AI-powered dashboards go further by analysing data, identifying patterns and anomalies, supporting forecasting and explaining important changes. They can also deliver alerts and, where supported, connect insights to follow-up workflows.",
  },
  {
    question:
      "Can Oglas AI connect dashboards to our existing business systems?",
    answer:
      "Yes. Oglas AI can connect dashboards to supported ERP, CRM, finance, HR, sales, production and operational systems. Depending on the environment, integrations can include Odoo, SAP, Microsoft Dynamics 365, Zoho, Salesforce, HubSpot, QuickBooks, Tally, Shopify, Google Sheets and supported databases or APIs. ERP and CRM integration, Power BI dashboard integration and Excel reporting automation can be assessed according to your existing setup. The integration approach depends on data structure, system access and project requirements.",
  },
  {
    question: "How long does it take to build an AI dashboard?",
    answer:
      "The timeline depends on the number of systems, KPIs, integrations, entities and level of intelligence required. A focused single-department dashboard may take less time than a multi-system executive intelligence layer. Oglas AI begins with decision mapping and a data assessment because unclear KPIs and data issues can affect implementation.",
  },
  {
    question: "What does an AI dashboard project cost?",
    answer:
      "AI dashboard projects are scoped around the systems, KPIs, integrations and requirements involved rather than sold as a single fixed package. Data readiness audits and single-department dashboards can be offered as fixed-scope engagements, while larger executive intelligence projects are priced according to their requirements. Oglas AI provides a project quote after the initial consultation and assessment.",
  },
  {
    question: "What if our data is messy or incomplete?",
    answer:
      "Messy or incomplete data is a common starting point and does not automatically prevent an AI dashboard project. Oglas AI can assess what data is usable, what needs cleaning, which KPIs can be measured reliably and what should be addressed before implementation. You receive a written assessment whether or not you proceed with the full dashboard build.",
  },
  {
    question: "Where does our data live, and who can see it?",
    answer:
      "Data hosting and access depend on project architecture and business requirements. Solutions can be designed around appropriate UAE-region cloud infrastructure or customer-controlled infrastructure where supported. Role-based permissions can restrict access to authorised entities, branches, departments and information. Security, data protection, hosting and governance controls should be defined and verified as part of implementation. Oglas AI does not sell or resell customer business data.",
  },
  {
    question: "We already use Power BI or Excel — what changes?",
    answer:
      "You do not necessarily need to replace Power BI or Excel. The improvement may come from the intelligence layer underneath your existing reporting: consistent KPI definitions, connected data instead of manual exports, and AI-assisted analysis and alerts. Where appropriate, Oglas AI can build on your existing reporting environment rather than replace technology that already works.",
  },
  {
    question: "Can AI dashboards provide forecasting and anomaly detection?",
    answer:
      "Yes. AI dashboards can support forecasting, trend analysis and anomaly detection around specific KPIs and business processes. Applications include demand forecasting, sales forecasting, cash flow projections, capacity planning, margin and cost anomaly detection, and receivables and collections risk analysis. Predictive models can be developed around available historical data and refined as more data becomes available and the results are validated.",
  },
  {
    question: "Do you train our team, and what happens after handover?",
    answer:
      "Yes. Rollout can include team training, access configuration and documentation so your organisation can use and manage the dashboards after implementation. The goal is to help your team understand the information and manage reporting without depending on Oglas AI to interpret every result. Oglas AI can also provide ongoing support and development as your business requirements evolve.",
  },
  {
    question: "How do AI dashboards help businesses make better decisions?",
    answer:
      "AI dashboards bring business information into one connected view, explain performance changes, highlight risks and present relevant insights to the people responsible. Leaders can monitor KPIs, understand trends, identify opportunities and use predictive insights to support data-driven decision-making. Oglas AI builds dashboards around your organisation's workflows, objectives and management requirements rather than simply displaying charts.",
  },
];

const aiDashboardsProblems = [
  {
    title: "Fragmented Data",
    description:
      "Information is spread across systems, spreadsheets and departments, limiting visibility into overall business performance.",
  },
  {
    title: "Delayed Reporting",
    description:
      "Manual data consolidation delays management reporting and important business decisions.",
  },
  {
    title: "Conflicting Numbers",
    description:
      "Different departments may calculate the same KPI differently, making business performance difficult to measure consistently.",
  },
  {
    title: "Limited Visibility",
    description:
      "Operational inefficiencies, financial changes and emerging risks can remain unnoticed without connected analytics.",
  },
  {
    title: "Decision Gaps",
    description:
      "Access to business data alone is not enough. Teams need relevant insights, context and recommendations to determine what action should follow.",
  },
];

const aiDashboardsSources = [
  {
    title: "ERP & Business Systems",
    description:
      "Connect operational and financial information from platforms such as Odoo, SAP, Microsoft Dynamics 365, Zoho and other business systems through suitable ERP dashboard integration.",
    icon: Database,
  },
  {
    title: "CRM & Sales Data",
    description:
      "Combine customer behaviour analytics, sales performance, pipeline information and market trend analysis from platforms such as Salesforce, HubSpot, Zoho CRM and Shopify.",
    icon: TrendingUp,
  },
  {
    title: "Finance & HR",
    description:
      "Bring together financial, payroll, receivables, collections and workforce information to support financial dashboards, KPI tracking and management reporting.",
    icon: FileSpreadsheet,
  },
  {
    title: "Production & Operations",
    description:
      "Connect production and operational data to monitor throughput, bottlenecks, utilisation, costs and business-specific KPIs through manufacturing analytics and operational performance monitoring.",
    icon: Factory,
  },
];

const aiDashboardsLadder = [
  {
    number: "01",
    title: "See",
    subtitle: "Live Visibility",
    description:
      "Monitor important KPIs, business metrics and operational activity through real-time dashboards or scheduled data refreshes, depending on the capabilities of each connected system.",
    icon: Eye,
  },
  {
    number: "02",
    title: "Understand",
    subtitle: "AI-Assisted Insights",
    description:
      "Use AI-assisted summaries, business performance analytics and data visualisation to understand trends, unusual movements and changes across your organisation.",
    icon: Brain,
  },
  {
    number: "03",
    title: "Anticipate",
    subtitle: "Forecasting & Risk",
    description:
      "Apply predictive modelling and machine learning analytics to support sales forecasting, demand forecasting, cash flow projections and capacity planning. Anomaly detection can help identify unusual activity and emerging risks.",
    icon: Radar,
  },
  {
    number: "04",
    title: "Act",
    subtitle: "Agent-Assisted Follow-Through",
    description:
      "Route alerts, recommendations and follow-up actions to the responsible people. Where the required integrations and workflows support automation, actions can be assisted or triggered through connected systems.",
    icon: Rocket,
  },
];

const aiDashboardsCapabilities = [
  {
    title: "Executive Dashboards",
    description:
      "Get a unified view of company-wide KPIs, financial performance and operational metrics through executive dashboards designed around management requirements.",
    icon: Gauge,
  },
  {
    title: "Ask Your Data",
    description:
      "Ask questions about business data in plain language and receive answers, visualisations and supporting information without depending on an analyst for every query.",
    icon: MessageSquare,
  },
  {
    title: "Alerts That Reach You",
    description:
      "Receive threshold-based and anomaly alerts through supported channels such as WhatsApp, email or Microsoft Teams, helping relevant teams respond to important changes.",
    icon: Bell,
  },
  {
    title: "One Definition Per KPI",
    description:
      "Establish consistent KPI definitions for metrics such as revenue, gross margin and collections, supporting reliable KPI tracking across departments.",
    icon: ListChecks,
  },
  {
    title: "Automated Reporting",
    description:
      "Generate and distribute scheduled management reports and department-level reports, reducing repetitive reporting work and supporting reporting automation across UAE operations.",
    icon: FileSpreadsheet,
  },
  {
    title: "Predictive Analytics & Forecasting",
    description:
      "Use historical and current data for KPI forecasting, sales forecasting, demand forecasting and operational planning. Predictive dashboards can help management assess possible trends and future requirements.",
    icon: LineChart,
  },
  {
    title: "Anomaly & Risk Detection",
    description:
      "Identify unusual movements in cost, margin, inventory, receivables and collections through data analysis and anomaly detection.",
    icon: Radar,
  },
  {
    title: "AI-Assisted Summaries",
    description:
      "Convert complex dashboard movements into concise explanations and actionable business insights, helping teams understand what changed and where attention is needed.",
    icon: Sparkles,
  },
  {
    title: "Role-Based Access",
    description:
      "Manage information access according to each user's role, business entity, branch or department.",
    icon: Lock,
  },
  {
    title: "Mobile & On-the-Go",
    description:
      "Give authorised users access to business information through supported mobile experiences, helping management monitor performance beyond the desktop.",
    icon: Smartphone,
  },
];

const aiDashboardsComparison = [
  {
    traditional: "Shows historical business performance",
    oglas: "Explains changes and helps identify possible future trends",
  },
  {
    traditional: "Requires users to monitor dashboards for issues",
    oglas: "Alerts can bring important changes to responsible teams",
  },
  {
    traditional: "Departments may calculate KPIs differently",
    oglas: "Supports consistent, governed KPI definitions",
  },
  {
    traditional: "New questions may require analyst support",
    oglas: "Users can ask supported questions in plain language",
  },
  {
    traditional: "Reporting depends on system refresh cycles",
    oglas: "Supports live or scheduled refresh based on source systems",
  },
  {
    traditional: "Ends with reporting and analysis",
    oglas: "Can connect insights with recommendations and follow-up workflows",
  },
  {
    traditional: "Often follows a standard reporting template",
    oglas: "Built around your systems, KPIs and business decisions",
  },
];

const aiDashboardsProcess = [
  {
    number: "01",
    title: "Decision Mapping",
    timeline: "Week 1",
    description:
      "We identify the decisions, business questions and outcomes the dashboards need to support before determining what information should be reported.",
  },
  {
    number: "02",
    title: "Data & Systems Audit",
    timeline: "Week 1–2",
    description:
      "We assess available data sources, data quality, missing information and the systems that need to be connected.",
  },
  {
    number: "03",
    title: "KPI Definition",
    timeline: "Week 2",
    description:
      "We establish consistent definitions for important metrics and align them with finance, operations and management stakeholders.",
  },
  {
    number: "04",
    title: "AI Dashboard Development",
    timeline: "Week 3–6",
    description:
      "We build the dashboards, data models and required integrations around the approved KPIs and business requirements, reviewing progress at agreed milestones.",
  },
  {
    number: "05",
    title: "Rollout & Handover",
    timeline: "Week 6–8",
    description:
      "We configure user access, train your team and provide documentation so your organisation can manage and use the dashboards after implementation.",
  },
];

const aiDashboardsGovernance = [
  {
    title: "Hosted where you choose",
    description:
      "Depending on project requirements, deployment can be designed around UAE-region cloud infrastructure or your own infrastructure.",
    icon: Building2,
  },
  {
    title: "Role-Based Access",
    description:
      "Users can be given access according to their entity, branch, department and authorised information.",
    icon: Lock,
  },
  {
    title: "Governance & Compliance",
    description:
      "Solutions are designed with applicable UAE data protection requirements in mind, with appropriate controls and human oversight for automated decision-support workflows.",
    icon: ShieldCheck,
  },
  {
    title: "Audit Trails",
    description:
      "Where supported by the implementation, access and relevant system activity can be logged to support governance and accountability.",
    icon: ClipboardCheck,
  },
  {
    title: "No Data Resale, No Model Training",
    description:
      "Oglas AI does not sell or resell customer business data. Customer business data is not used to train third-party models unless that specific arrangement has been explicitly agreed and disclosed.",
    icon: ShieldCheck,
  },
];

const aiDashboardsBestFit = [
  {
    title: "Leadership & Management Teams",
    description:
      "For leaders who need executive dashboard development and a connected view of KPIs, financial performance and operational metrics.",
    icon: Target,
  },
  {
    title: "Growing & Mid-Sized Businesses",
    description:
      "For organisations whose business data becomes harder to manage as teams, branches, entities, systems and operations expand.",
    icon: Rocket,
  },
  {
    title: "Data-Rich Operations",
    description:
      "For businesses requiring manufacturing analytics, production dashboards, retail analytics, sales dashboards, logistics analytics and operational reporting. We can also assess dashboard requirements for construction project monitoring, project costing and finance teams managing receivables ageing.",
    icon: Boxes,
  },
  {
    title: "Businesses Moving Beyond Reporting",
    description:
      "For organisations that want to move beyond static reports towards predictive analytics, anomaly detection, automated reporting and AI-assisted analysis.",
    icon: TrendingUp,
  },
];

const aiDashboardsNotFor = [
  "Your data exists entirely within one system that already provides everything you need.",
  "You are looking for a generic dashboard template instead of a solution built around your KPIs.",
  "No internal stakeholder owns the numbers or decisions the dashboard is supposed to support."
];

const aiDashboardsExpectations = [
  {
    title: "Connected Business Visibility",
    description:
      "Bring relevant information together across systems, departments and business functions.",
  },
  {
    title: "Faster Access to Insight",
    description:
      "Reduce time spent searching through spreadsheets and preparing manual reports.",
  },
  {
    title: "Better Decision Support",
    description:
      "Give leaders clearer context around performance, trends, risks and opportunities.",
  },
  {
    title: "Built Around Your Business",
    description:
      "Develop dashboards around your systems, KPIs, workflows and decisions rather than forcing your organisation into a generic template.",
  },
];

const aiDashboardsEngagements = [
  {
    title: "Data Readiness Audit",
    description:
      "A focused assessment of your systems, data quality, KPI definitions and reporting requirements.",
    includes: ["Data and systems assessment", "KPI and reporting review", "Data readiness findings", "Recommended next steps", "Written assessment"],
  },
  {
    title: "Single-Department Dashboard",
    description:
      "A focused dashboard for one business area, scoped around the relevant systems, KPIs and data sources.",
    includes: ["Finance", "Sales", "Production", "Operations"],
  },
  {
    title: "Executive Intelligence Layer",
    description:
      "A multi-system, potentially multi-entity intelligence layer combining executive dashboards with capabilities such as predictive analytics, alerts, governed KPIs and supported agent-assisted workflows.",
    includes: ["Multi-system integration", "Governed KPIs", "Forecasting and alerts", "Agent-assisted workflows"],
  },
];

const aiDashboardsIntegrations = [
  "Odoo",
  "SAP",
  "Microsoft Dynamics 365",
  "Zoho",
  "QuickBooks",
  "Tally",
  "Xero",
  "Salesforce",
  "HubSpot",
  "Shopify",
  "Google Sheets",
  "Microsoft Excel",
  "Power BI",
  "SQL Server",
  "PostgreSQL",
  "MySQL",
  "REST APIs"
];

const customSoftwareProblems = [
  "Employees entering the same information into multiple systems",
  "Spreadsheets filling gaps between applications",
  "Manual approval and reporting processes",
  "ERP, CRM, HR, and finance systems operating separately",
  "Workflows that require unnecessary steps",
  "Software that cannot adapt to changing business rules",
  "Limited visibility across departments",
  "Legacy applications that are difficult to extend",
];

const customSoftwarePrinciples = [
  {
    number: "01",
    title: "Understand Before We Build",
    description:
      "We start by understanding your existing workflows, teams, systems, business rules, pain points, and desired outcomes.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Build What the Business Needs",
    description:
      "Instead of forcing your process into a predefined software model, we design functionality around your actual operational requirements.",
    icon: Hammer,
  },
  {
    number: "03",
    title: "Connect the Systems You Already Use",
    description:
      "Your business may not need to replace everything. We can connect applications, data sources, APIs, ERP systems, CRM platforms, HR systems, and other tools where integration makes more sense.",
    icon: Puzzle,
  },
  {
    number: "04",
    title: "Make AI Practical",
    description:
      "AI can be incorporated where it creates a useful operational advantage — such as document processing, intelligent assistants, data analysis, computer vision, or automated decisions.",
    icon: Brain,
  },
  {
    number: "05",
    title: "Improve Over Time",
    description:
      "Good business software doesn't have to be finished forever. It should be capable of evolving as your processes, teams, and requirements change.",
    icon: RefreshCw,
  },
];

const customSoftwareCapabilities = [
  {
    title: "Custom Business Applications",
    description:
      "Purpose-built applications for unique business processes, internal operations, customer workflows, and departmental requirements.",
    icon: Boxes,
  },
  {
    title: "Custom ERP & Business Management Systems",
    description:
      "Connect functions such as HR, payroll, finance, operations, inventory, reporting and approvals within software designed around your business processes.",
    icon: CircuitBoard,
  },
  {
    title: "Custom CRM Solutions",
    description:
      "CRM applications designed around your sales processes, customer relationships, pipelines, reporting, and internal workflows.",
    icon: Handshake,
  },
  {
    title: "Employee & Customer Portals",
    description:
      "Secure portals that give employees, customers, partners, or other users access to the information and actions they need.",
    icon: UsersRound,
  },
  {
    title: "Workflow Management Systems",
    description:
      "Digitize approvals, assignments, notifications, escalations, validations, and recurring operational processes.",
    icon: Workflow,
  },
  {
    title: "Custom Web Applications",
    description:
      "Browser-based applications built for internal teams, customers, partners, or specific business operations.",
    icon: Globe,
  },
  {
    title: "AI-Powered Business Applications",
    description:
      "Add AI capabilities to software where they provide practical value — from document understanding and knowledge assistants to operational intelligence.",
    icon: Sparkles,
  },
  {
    title: "Software Integration",
    description:
      "Connect existing applications and data sources through APIs and integration workflows to reduce disconnected processes and duplicate work.",
    icon: Network,
  },
];

const customSoftwareAiFlows = [
  {
    flow: "Documents → AI Processing → Validation → Workflow",
    description:
      "Extract information from business documents and route it into the appropriate workflow.",
    icon: FileText,
  },
  {
    flow: "Business Knowledge → AI Assistant → Employee",
    description:
      "Give employees a conversational way to access approved business information and knowledge.",
    icon: MessageSquare,
  },
  {
    flow: "Operational Data → AI Analysis → Dashboard",
    description:
      "Turn information from business systems into useful insights for decision-making.",
    icon: BarChart3,
  },
  {
    flow: "Camera Feed → Computer Vision → Operational Signal",
    description:
      "Use computer vision to identify relevant events or conditions from visual data.",
    icon: Eye,
  },
  {
    flow: "Business Event → Automation → Action",
    description:
      "Connect events, business rules, and automated actions to reduce repetitive manual work.",
    icon: Rocket,
  },
];

const customSoftwareExistingSystems = [
  "ERP systems",
  "CRM platforms",
  "HR and payroll software",
  "Finance systems",
  "Accounting applications",
  "Third-party SaaS platforms",
  "Legacy applications",
  "Internal databases",
  "APIs",
  "Business intelligence tools",
];

const customSoftwareIntegrationCapabilities = [
  {
    title: "API Integration",
    description: "Connect software applications and external platforms.",
    icon: Puzzle,
  },
  {
    title: "Data Integration",
    description: "Bring information from different sources together.",
    icon: Database,
  },
  {
    title: "Workflow Integration",
    description: "Trigger actions between systems based on business events.",
    icon: Workflow,
  },
  {
    title: "Legacy Integration",
    description: "Extend existing applications where replacement isn't necessary.",
    icon: RefreshCw,
  },
  {
    title: "AI Integration",
    description: "Connect AI capabilities with operational systems and workflows.",
    icon: Brain,
  },
];

const customSoftwareApproach = [
  {
    label: "BUY",
    title: "Consider an existing solution when:",
    items: [
      "Your requirements are largely standard",
      "The software already supports your processes",
      "You don't require significant customization",
      "Speed of adoption is more important than differentiation",
    ],
  },
  {
    label: "CUSTOMIZE",
    title: "Consider customization when:",
    items: [
      "An existing platform is fundamentally suitable",
      "Only specific workflows need modification",
      "You want to extend an existing investment",
    ],
  },
  {
    label: "INTEGRATE",
    title: "Consider integration when:",
    items: [
      "Your systems already work individually",
      "The main problem is disconnected information",
      "Replacing existing platforms would create unnecessary disruption",
    ],
  },
  {
    label: "BUILD",
    title: "Consider custom development when:",
    items: [
      "Your workflows are highly specific",
      "Existing software creates operational limitations",
      "Your processes are central to your competitive advantage",
      "Multiple systems need to operate as one business environment",
      "You require functionality that standard platforms don't provide",
    ],
  },
];

const customSoftwareProcess = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, workflows, users, existing systems, pain points, and objectives.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Map",
    description:
      "We translate operational requirements into workflows, functional requirements, system relationships, and business rules.",
    icon: GitBranch,
  },
  {
    number: "03",
    title: "Design",
    description:
      "We define the user experience, application structure, data flows, integrations, and technical architecture.",
    icon: PenTool,
  },
  {
    number: "04",
    title: "Build",
    description:
      "Development begins around the agreed requirements, with functionality developed and tested progressively.",
    icon: Hammer,
  },
  {
    number: "05",
    title: "Validate",
    description:
      "We test workflows, business rules, integrations, permissions, and application behaviour against the intended requirements.",
    icon: CheckSquare,
  },
  {
    number: "06",
    title: "Deploy",
    description:
      "The software is prepared for deployment and introduced into the required operating environment.",
    icon: UploadCloud,
  },
  {
    number: "07",
    title: "Improve",
    description:
      "After deployment, the system can evolve as users provide feedback and the business develops new requirements.",
    icon: RefreshCw,
  },
];

const customSoftwareIndustries = [
  {
    title: "Manpower & Staffing",
    description:
      "Employee management, workforce operations, ESS portals, payroll processes, approvals, and reporting.",
  },
  {
    title: "Manufacturing & Industrial",
    description:
      "Operational workflows, production data integration, data visibility, automation, and business systems.",
  },
  {
    title: "Security & Surveillance",
    description:
      "Operational monitoring, workforce management, computer vision, reporting, and connected workflows.",
  },
  {
    title: "Trading & Distribution",
    description:
      "Business operations, customer management, inventory-related processes, approvals, reporting, and integrations.",
  },
  {
    title: "Healthcare",
    description:
      "Operational applications, workflows, information management, and connected business processes.",
  },
  {
    title: "Marketing Agencies",
    description:
      "Campaign workflows, automation, reporting, client operations, and AI-powered marketing applications.",
  },
  {
    title: "Facility Management",
    description:
      "Workforce operations, facility management SLA workflows, assignments, approvals, and operational visibility.",
  },
  {
    title: "Retail & Multi-Branch Businesses",
    description:
      "Branch operations, employee workflows, business applications, reporting, and centralized visibility.",
  },
];

const customSoftwareOutcomes = [
  {
    title: "ESS Portal — Manpower Operations",
    description:
      "A custom Employee Self-Service portal helped reduce repetitive HR work.",
    stats: [
      { value: "300 minutes", label: "of HR time recovered per day." },
      { value: "110 hours", label: "of HR time across 22 working days." },
      { value: "Nearly 14 working days", label: "of HR capacity recovered each month." },
    ],
  },
  {
    title: "Payroll Automation + ESS Integration",
    description:
      "A payroll workflow that previously required substantial manual effort was automated through a connected payroll and ESS process.",
    stats: [
      { value: "Under 10 seconds", label: "for the automated payroll calculation process." },
      { value: "16–48 staff-hours", label: "estimated time recovered per payroll cycle." },
      { value: "2–6 working days", label: "of staff capacity potentially recovered each month." },
    ],
  },
];

const customSoftwareWhyUs = [
  {
    title: "Business Before Technology",
    description: "We start with the business process rather than starting with a technology stack.",
    icon: Compass,
  },
  {
    title: "Built Around Your Workflows",
    description: "Your software is designed around how your teams actually operate.",
    icon: Workflow,
  },
  {
    title: "Practical Technology",
    description:
      "We use automation, integrations, AI, dashboards, and other technologies where they solve a real requirement.",
    icon: Sparkles,
  },
  {
    title: "Connected Capabilities",
    description:
      "Custom software can work alongside ERP, HR, CRM, finance, AI, automation, and other business systems.",
    icon: Network,
  },
  {
    title: "Transparent Decision-Making",
    description:
      "We don't believe every problem requires a completely new system. Sometimes integrating or improving what you already have is the more appropriate approach.",
    icon: Scale,
  },
  {
    title: "Long-Term Thinking",
    description:
      "Business software needs to accommodate changing requirements, new users, additional data, and evolving operations.",
    icon: TrendingUp,
  },
];

const customSoftwareGovernance = [
  "Role-based access",
  "Authentication & authorization",
  "Data validation",
  "Activity records",
  "Controlled integrations",
  "Environment separation",
];

const customSoftwareFaqs = [
  {
    question: "What is custom software development?",
    answer:
      "Custom software development is the process of designing and building software specifically around a business's workflows, requirements, users, and systems. Unlike standard off-the-shelf software, custom software can be designed around how an organization actually operates, including its business rules, integrations, automation requirements, and data flows.",
  },
  {
    question: "When does a business need custom software development?",
    answer:
      "A business may need custom software when existing software cannot adequately support its workflows, integrations, business rules, or operational requirements. Common signs include excessive spreadsheet use, repetitive manual processes, disconnected systems, workarounds, limited visibility, or software that is difficult to adapt as the business changes.",
  },
  {
    question: "What is the difference between custom software and off-the-shelf software?",
    answer:
      "Off-the-shelf software provides standardized functionality for common business requirements, while custom software is designed around the specific needs of an organization. Off-the-shelf software can be suitable when requirements are standard; custom development becomes relevant when a business needs specialized workflows, integrations, functionality, or greater control over its software environment.",
  },
  {
    question: "How much does custom software development cost in Dubai or the UAE?",
    answer:
      "The cost of custom software development in Dubai or the UAE depends on the scope and complexity of the project. Factors can include the number of users, workflows, features, integrations, application type, security requirements, AI functionality, and ongoing support. A reliable estimate should be based on defined requirements rather than a fixed price per screen or feature.",
  },
  {
    question: "How long does custom software development take?",
    answer:
      "The development timeline depends on the scope, complexity, integrations, and requirements of the software. A focused business application may require significantly less development time than a large ERP, multi-system platform, or AI-enabled enterprise application. At Oglas AI, the timeline is determined after understanding the requirements and development scope.",
  },
  {
    question: "Can custom software integrate with existing ERP, CRM, and business systems?",
    answer:
      "Yes. Custom software can integrate with existing ERP, CRM, HR, finance, databases, and third-party business applications where the required integration methods are available. APIs, data connections, and workflow integrations can help systems exchange information and automate processes without necessarily replacing the software a business already uses.",
  },
  {
    question: "Can custom software include AI and workflow automation?",
    answer:
      "Yes. AI and workflow automation can be integrated into custom software where they provide a practical business benefit. Possible applications include intelligent document processing, AI knowledge assistants, data analysis, automated workflows, dashboards, computer vision, and event-based business automation. The appropriate approach depends on the business process, available data, and desired outcome.",
  },
  {
    question: "How does Oglas AI approach custom software development?",
    answer:
      "Oglas AI takes a business-first approach to custom software development, starting with the organization's workflows, requirements, systems, and operational challenges before defining the technology solution. Depending on the situation, the approach may involve building new software, integrating existing systems, modernizing an application, automating workflows, or adding practical AI capabilities.",
  },
  {
    question: "Does Oglas AI provide custom software development services in Dubai and the UAE?",
    answer:
      "Yes. Oglas AI is a Dubai-based custom software development company serving businesses across the UAE. We build tailored business applications, ERP and CRM systems, employee and customer portals, custom enterprise software and integrations based on each organisation's workflows, existing systems and operational requirements.",
  },
];

const baseUrl = "https://www.oglas-ai.com";

function BreadcrumbStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${baseUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Workflow Automation Services",
        item: `${baseUrl}/workflow-automation-in-dubai-uae`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function WorkflowAutomationStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${baseUrl}/workflow-automation-in-dubai-uae#service`,
    name: "Workflow Automation Services",
    serviceType: "Workflow Automation",
    description:
      "Oglas AI provides workflow automation services for approvals, operations, HR, finance, CRM, and business systems, built in Dubai for global businesses.",
    provider: {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: "Oglas AI",
      url: baseUrl,
    },
    areaServed: [
      "Dubai, United Arab Emirates",
      "United Arab Emirates",
      "Global",
    ],
    url: `${baseUrl}/workflow-automation-in-dubai-uae`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function AiDashboardsBreadcrumbStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${baseUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "AI Analytics, Business Intelligence & Dashboard Solutions",
        item: `${baseUrl}/ai-powered-dashboards-in-dubai-uae`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function AiDashboardsServiceStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${baseUrl}/ai-powered-dashboards-in-dubai-uae#service`,
    name: "AI Analytics, Business Intelligence & Dashboard Solutions",
    serviceType: "AI Analytics, Business Intelligence & Dashboard Solutions",
    description:
      "Oglas AI delivers AI analytics services in Dubai and across the UAE, connecting ERP, CRM, finance, HR, sales and production data into a unified business intelligence view. Our AI-powered dashboards help businesses monitor KPIs, identify performance changes, uncover predictive insights and make faster, data-driven decisions.",
    provider: {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: "Oglas AI",
      url: baseUrl,
    },
    areaServed: [
      "United Arab Emirates",
      "Dubai, United Arab Emirates",
    ],
    url: `${baseUrl}/ai-powered-dashboards-in-dubai-uae`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function CustomSoftwareBreadcrumbStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${baseUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Custom Software Development",
        item: `${baseUrl}/custom-software-development-services-in-dubai-uae`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function CustomSoftwareServiceStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${baseUrl}/custom-software-development-services-in-dubai-uae#service`,
    name: "Custom Software Development",
    serviceType: "Custom Software Development",
    description: serviceSeo["custom-software-development-services-in-dubai-uae"].description,
    provider: {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: "Oglas AI",
      url: baseUrl,
    },
    areaServed: [
      "Dubai, United Arab Emirates",
      "United Arab Emirates",
      "Global",
    ],
    url: `${baseUrl}/custom-software-development-services-in-dubai-uae`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function CustomSoftwarePage() {
  return (
    <>
      <CustomSoftwareBreadcrumbStructuredData />
      <CustomSoftwareServiceStructuredData />
      <FaqStructuredData faqs={customSoftwareFaqs} />

      {/* Hero */}
      <section className="bg-mesh -mt-20 overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
        <HeroBackdrop watermark={false} />
        <Image
          src="/images/brand/chrome-brain.webp"
          alt=""
          aria-hidden="true"
          width={736}
          height={736}
          priority
          sizes="32rem"
          className="fade-top pointer-events-none absolute bottom-0 right-0 -z-10 hidden w-[32rem] -scale-x-100 select-none opacity-95 lg:block xl:w-[36rem]"
        />
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill-glass">
            Custom Software Development
          </p>
          <h1 className="mt-7 max-w-3xl text-[2.6rem] text-white sm:text-5xl md:text-6xl lg:text-[4.1rem]">
              <SplitTitle>{"Custom Software Development Services in Dubai, UAE"}</SplitTitle>
            </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">
            Your business has its own workflows, rules, teams, systems, and
            operational requirements. Your software should be built around
            them — not force them into a rigid process.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/85">
            As a custom software development company in Dubai, Oglas AI builds tailored business applications, ERP and CRM systems, employee and customer portals, and software integrations for businesses across the UAE. We also develop custom enterprise software for organisations that need connected systems shaped around their workflows, business rules and operational requirements.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/build"
              className="btn btn-light"
            >
              Build Your Custom Software
              <ArrowRight className="h-4 w-4" />
            </Link>
            <TalkToOglas
              className="btn btn-outline-light"
              defaultProjectType="Custom Software Development"
            >
              Talk to Oglas AI
              <ArrowRight className="h-4 w-4" />
            </TalkToOglas>
          </div>
          <p className="mt-8 text-xs font-medium uppercase tracking-[0.14em] text-white/65">
            UAE-based · Custom Software + Practical AI · Built Around Real
            Operations
          </p>
        </div>
      </section>

      {/* Problem */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            The Problem
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"When Your Software Becomes the Bottleneck"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">
            Off-the-shelf software can work well until your business starts
            operating differently from the assumptions built into it. You may
            find yourself dealing with:
          </p>

          <div className="mt-10 grid gap-3 md:grid-cols-2">
            {customSoftwareProblems.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-brand/10 bg-pearl p-4"
              >
                <span
                  aria-hidden
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne"
                />
                <span className="text-sm leading-6 text-steel">{item}</span>
              </div>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-base leading-7 text-steel">
            When existing tools no longer meet your business requirements, adding
            another application may not solve the underlying problem. Custom
            software development provides an opportunity to build solutions around
            your existing systems, workflows and the way your business actually operates.
          </p>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Our Approach
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Software Should Adapt to the Business — Not the Other Way Around"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">
            Custom software development isn&apos;t about building more
            technology. It&apos;s about understanding the business problem
            first and then deciding what technology is actually required.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {customSoftwarePrinciples.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.number}
                  className="rounded-2xl glass-light p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.16em] text-champagne">
                      {item.number}
                    </span>
                    <Icon className="h-6 w-6 text-emerald" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-onyx">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-steel">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            What We Build
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Custom Software Development for Dubai and UAE Businesses"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">
            From individual business applications to connected enterprise systems, Oglas AI provides custom software development for Dubai and UAE businesses. Each solution is planned around the workflows, users, data and integrations required for the organisation&apos;s operations.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {customSoftwareCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-brand/10 bg-pearl p-6"
                >
                  <Icon className="h-6 w-6 text-emerald" />
                  <h3 className="mt-5 text-base font-semibold text-onyx">
                    {item.title}
                  </h3>
                  {item.title === "Custom ERP & Business Management Systems" ? (
                    <div className="mt-3 space-y-4 text-sm leading-7 text-steel">
                      <p>{item.description}</p>
                      <p>These connected systems can support a broader custom enterprise software environment, helping departments work with shared information and coordinated workflows.</p>
                      <p>For employee, attendance, payroll and approval workflows, explore our <Link className="content-link" href="/erp-software-company-in-dubai-uae">ERP and payroll automation solutions</Link>.</p>
                    </div>
                  ) : (
                  <p className="mt-3 text-sm leading-7 text-steel">
                    {item.title === "Workflow Management Systems" ? (
                      <>Digitize approvals, assignments, notifications, escalations, validations, and recurring operational processes. For dedicated approval, notification, document-routing and repetitive-process solutions, explore our <Link className="content-link" href="/workflow-automation-in-dubai-uae">workflow automation services</Link>.</>
                    ) : item.description}
                  </p>
                  )}
                  {item.title === "Custom Business Applications" ? (
                    <p className="mt-4 text-sm leading-7 text-steel">
                      Need a solution tailored to your workflows? <Link className="content-link" href="/build">Explore the Oglas AI Build Lab</Link>.
                    </p>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Practical AI */}
      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Custom Software + Practical AI
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"AI Becomes More Useful When It's Connected to Real Workflows"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">
            Instead of treating AI as a standalone feature, we can incorporate
            it directly into business applications.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {customSoftwareAiFlows.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.flow}
                  className="rounded-2xl glass-light p-6"
                >
                  <Icon className="h-6 w-6 text-emerald" />
                  <p className="mt-5 text-sm font-semibold leading-6 text-onyx">
                    {item.flow}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-steel">
                    {item.flow.startsWith("Documents") ? (
                      <>Extract information from business documents and route it into the appropriate workflow. Explore our <Link className="content-link" href="/ai-powered-document-processing-in-dubai-uae">AI document processing solutions</Link> for document extraction, classification, verification and workflow integration.</>
                    ) : item.flow.startsWith("Camera Feed") ? (
                      <>Use computer vision to identify relevant events or conditions from visual data. Explore our <Link className="content-link" href="/computer-vision-solutions-in-dubai-uae">intelligent computer vision solutions</Link> for camera-based monitoring, visual inspection and operational detection.</>
                    ) : item.description}
                  </p>
                </article>
              );
            })}
          </div>

          <p className="mt-10 text-center text-base font-semibold text-onyx">
            The objective isn&apos;t to add AI because it is available. It&apos;s
            to use AI where it improves a real business process.
          </p>
        </div>
      </section>

      {/* Custom AI Development */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <h2 className="max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Custom AI Development Services in Dubai & UAE"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-8 text-steel md:text-lg">
            Oglas AI develops custom AI-powered software solutions designed around specific business requirements. We help businesses integrate artificial intelligence into their existing applications and workflows through AI document processing, intelligent assistants, business data analysis, computer vision and automated decision-making. Our custom AI development approach focuses on building practical solutions that improve business operations and connect AI capabilities with real workflows.
          </p>
        </div>
      </section>

      {/* Integration */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Software Integration
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"You Don't Always Need to Replace Everything"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">
            Custom software doesn&apos;t necessarily mean starting from zero.
            Your business may already depend on systems we can evaluate to
            keep, connect, extend, modernize, or replace.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {customSoftwareExistingSystems.map((item) => (
              <span
                key={item}
                className="rounded-full border border-black/10 bg-pearl px-3 py-1 text-xs font-medium text-onyx"
              >
                {item}
              </span>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-base leading-7 text-steel">
            The result can be a connected software environment where
            information moves between systems without requiring employees to
            repeatedly perform the same work.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {customSoftwareIntegrationCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-brand/10 bg-pearl p-6"
                >
                  <Icon className="h-6 w-6 text-emerald" />
                  <h3 className="mt-5 text-base font-semibold text-onyx">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-steel">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Build vs Buy vs Integrate */}
      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Build vs Buy
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Build vs Buy vs Integrate: Which Approach Fits Your Business?"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">
            Custom software isn&apos;t automatically the right answer. For
            some businesses, an existing platform may provide everything they
            need. In other situations, customization or integration may solve
            the problem. Where the workflow is genuinely unique or
            strategically important, custom development may make more sense.
          </p>
          <p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">
            For a more detailed comparison, explore our guide to <Link className="content-link" href="/insights/custom-software-development-uae-build-vs-buy">custom software development in UAE: build vs buy</Link> and understand when each approach makes sense.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {customSoftwareApproach.map((item) => (
              <article
                key={item.label}
                className="rounded-2xl glass-light p-6"
              >
                <span className="text-xs font-semibold tracking-[0.16em] text-champagne">
                  {item.label}
                </span>
                <p className="mt-4 text-sm font-semibold text-onyx">
                  {item.title}
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-steel">
                  {item.items.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span
                        aria-hidden
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-2xl glass-light p-7">
            <p className="text-lg font-semibold text-onyx">
              The Right Question Isn&apos;t &ldquo;Should We Build?&rdquo;
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-steel">
              It&apos;s: what technology approach solves the actual business
              problem with the right balance of flexibility, cost,
              complexity, and long-term value? That&apos;s the decision we
              help businesses evaluate before development begins.
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Our Process
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Our Custom Software Development Process"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">
            A structured process helps turn a business requirement into
            software that people can actually use.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
            {customSoftwareProcess.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.number}
                  className="rounded-2xl border border-brand/10 bg-pearl p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.16em] text-champagne">
                      {step.number}
                    </span>
                    <Icon className="h-5 w-5 text-emerald" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-onyx">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-xs leading-6 text-steel">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>

          <p className="mt-10 text-center text-base font-semibold text-onyx">
            Discovery comes before development because better software
            decisions start with understanding the problem.
          </p>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Industries
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Custom Software for Different Industries"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">
            Different industries operate with different workflows,
            terminology, compliance requirements, and operational priorities.
          </p>
          <p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">
            Our custom software development work in the UAE focuses on building applications and connected enterprise systems around these differences, helping businesses manage their industry-specific operations, teams and information more effectively.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {customSoftwareIndustries.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl glass-light p-6"
              >
                <h3 className="text-base font-semibold text-onyx">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-steel">
                  {item.title === "Facility Management" ? (
                    <InlineContentLink
                      text={item.description}
                      phrase="facility management SLA workflows"
                      href="/insights/improve-sla-compliance-multi-site-facility-management-uae"
                    />
                  ) : item.title === "Manufacturing & Industrial" ? (
                    <InlineContentLink
                      text={item.description}
                      phrase="production data integration"
                      href="/insights/manufacturing-data-integration-uae"
                    />
                  ) : item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/industries"
              className="btn btn-primary"
            >
              Explore Industries
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Real-World Results
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Real Business Outcomes, Not Just Software Features"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">
            Custom software should ultimately improve how work gets done.
            Oglas AI&apos;s existing projects demonstrate this through
            measurable operational outcomes.
          </p>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {customSoftwareOutcomes.map((project) => (
              <article
                key={project.title}
                className="rounded-2xl border border-brand/10 bg-pearl p-7"
              >
                <h3 className="text-xl font-semibold text-onyx">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-steel">
                  {project.description}
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {project.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl glass-light p-4"
                    >
                      <p className="text-lg font-semibold text-onyx">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-steel">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 text-sm font-semibold text-onyx underline-offset-4 hover:underline"
            >
              View All Case Studies
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Why Oglas AI
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Why Businesses Work With Oglas AI"}</SplitTitle>
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {customSoftwareWhyUs.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl glass-light p-6"
                >
                  <Icon className="h-6 w-6 text-emerald" />
                  <h3 className="mt-5 text-base font-semibold text-onyx">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-steel">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security & Governance */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Security & Governance
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Built for Integration, Control & Long-Term Use"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">
            Security and access controls are considered as part of the
            application architecture, with project-specific requirements
            determining the appropriate approach.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {customSoftwareGovernance.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-pearl px-3 py-1 text-xs font-medium text-onyx"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-emerald" />
                {item}
              </span>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-sm leading-7 text-steel">
            The technology, security controls, and architecture are defined
            around the requirements of each project.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[960px] px-4">
          <p className="pill">
            Frequently Asked Questions
          </p>
          <h2 className="mt-6 text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Frequently Asked Questions"}</SplitTitle>
          </h2>

          <div className="mt-10 divide-y divide-black/10 rounded-2xl glass-light">
            {customSoftwareFaqs.map((faq) => (
              <details key={faq.question} className="group p-6">
                <summary className="cursor-pointer list-none pr-8 text-lg font-semibold text-onyx marker:hidden">
                  {faq.question}
                </summary>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-steel">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-mesh overflow-hidden py-16 md:py-20">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill-glass">
            Oglas AI
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl leading-[1.05] text-white md:text-[3.2rem]">
            <SplitTitle>{"Tell Us What Your Business Needs to Improve"}</SplitTitle>
          </h2>
          <ul className="mt-6 space-y-2 text-sm leading-7 text-white/70">
            <li>Is your team spending too much time on repetitive work?</li>
            <li>Are your systems disconnected?</li>
            <li>Have spreadsheets become part of a critical business process?</li>
            <li>Is your existing software limiting how your business operates?</li>
            <li>
              Or are you exploring where AI and automation can actually create
              value?
            </li>
          </ul>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/70">
            Let&apos;s start with the business problem — and determine what
            software approach makes sense.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href="/contact"
              className="btn btn-light"
            >
              Book a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="text-xs uppercase tracking-[0.14em] text-white/50">
              Custom requirements · Discovery-first approach · UAE-based ·
              Globally available
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function AiDashboardsPage() {
  return (
    <>
      <AiDashboardsBreadcrumbStructuredData />
      <AiDashboardsServiceStructuredData />
      <FaqStructuredData faqs={aiDashboardsFaqs} />

      {/* Hero */}
      <section className="bg-mesh -mt-20 overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
        <HeroBackdrop watermark={false} />
        <div className="mx-auto grid w-full max-w-[1160px] gap-10 px-4 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="pill-glass">
              AI-Powered Business Intelligence
            </p>
            <h1 className="mt-7 text-[2.6rem] text-white sm:text-5xl md:text-6xl lg:text-[4.1rem]">
              <SplitTitle>{"AI Analytics, Business Intelligence & Dashboard Solutions"}</SplitTitle>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">
              Oglas AI delivers AI analytics services in Dubai and across the UAE, connecting <Link className="content-link" href="/erp-software-company-in-dubai-uae">ERP</Link>, CRM, finance, HR, sales and production data into a unified business intelligence view. Our AI-powered dashboards help businesses monitor KPIs, identify performance changes, uncover predictive insights and make faster, data-driven decisions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="btn btn-light"
              >
                Book a Free Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <TalkToOglas
                className="btn btn-outline-light"
                defaultProjectType="AI Dashboards"
              >
                Get a Free Data Readiness Check
                <ArrowRight className="h-4 w-4" />
              </TalkToOglas>
            </div>
            <p className="mt-8 text-xs font-medium uppercase tracking-[0.14em] text-white/65">
              Connected to the systems you already run
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/85">
              Odoo · SAP · Microsoft Dynamics · Zoho · Salesforce · QuickBooks ·
              Tally · Shopify
            </p>
          </div>

          <div className="glass rise rounded-[1.75rem] p-4 [animation-delay:120ms]">
            <div className="bg-mesh overflow-hidden rounded-xl p-5 text-white">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
                    Oglas AI
                  </p>
                  <p className="mt-1 text-lg font-semibold">
                    Executive Overview
                  </p>
                </div>
                <Gauge className="h-8 w-8 text-emerald-light" />
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "Revenue",
                  "Gross Margin",
                  "Receivables",
                  "Cash Position",
                  "Pipeline",
                  "Utilisation",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80"
                  >
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-lg border border-white/10 bg-white/5 p-4 text-sm text-white/60">
                See. Understand. Anticipate. Act.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            The Problem
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"When Business Data Exists but Decisions Still Depend on Manual Reports"}</SplitTitle>
          </h2>
          <div className="mt-6 max-w-3xl space-y-5 text-base leading-8 text-steel md:text-lg">
            <p>
              Your business generates valuable data across finance, sales, operations, HR and production. But when information remains scattered across spreadsheets, software platforms and disconnected reports, understanding business performance becomes difficult and time-consuming.
            </p>
            <p>
              Leadership should not have to wait for manually consolidated reports or reconcile conflicting numbers to understand what is happening across the organisation.
            </p>
            <p>
              Oglas AI connects fragmented business data into a central intelligence layer, helping teams move beyond static dashboard reporting towards actionable business insights, clearer performance monitoring and better decisions.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {aiDashboardsProblems.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-brand/10 bg-pearl p-6"
              >
                <h3 className="text-lg font-semibold text-onyx">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-steel">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What Oglas AI Builds */}
      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            What Oglas AI Builds
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"AI Analytics & Business Intelligence Built on Your Live Systems"}</SplitTitle>
          </h2>
          <div className="mt-6 max-w-3xl space-y-5 text-base leading-8 text-steel md:text-lg">
            <p>
              Oglas AI develops custom AI analytics solutions that connect ERP, CRM, finance, HR and operational data into a structured business intelligence environment. Our solutions combine business data analytics, data visualisation and AI-assisted analysis to provide actionable insights around your organisation&#x27;s priorities.
            </p>
            <p>
              Each AI dashboard is designed around your existing systems, business requirements, KPI definitions and management decisions.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {aiDashboardsSources.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl glass-light p-6"
                >
                  <Icon className="h-6 w-6 text-emerald" />
                  <h3 className="mt-5 text-lg font-semibold text-onyx">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-steel">
                    {item.title === "Production & Operations" ? (
                      <InlineContentLink
                        text={item.description}
                        phrase="production and operational data"
                        href="/insights/manufacturing-data-integration-uae"
                      />
                    ) : item.title === "CRM & Sales Data" ? (
                      <InlineContentLink
                        text={item.description}
                        phrase="customer behaviour"
                        href="/insights/hidden-meetings-inside-your-data"
                      />
                    ) : item.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl glass-light p-6">
            <h3 className="text-sm font-semibold text-onyx">
              Integrations Oglas AI can work with
            </h3>
            <p className="mt-3 text-sm leading-7 text-steel">
              Supported business applications, spreadsheets, databases and APIs, depending on the systems, data structure and project requirements.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {aiDashboardsIntegrations.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-black/10 bg-pearl px-3 py-1 text-xs font-medium text-onyx"
                >
                  {tool}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs text-steel">
              Working with another system? We can assess the available API or database access and identify a suitable integration approach.
            </p>
          </div>
        </div>
      </section>

      {/* From Reporting to Action */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            From Reporting to Action
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"From Dashboards That Report to Systems That Act"}</SplitTitle>
          </h2>
          <div className="mt-6 max-w-3xl space-y-5 text-base leading-8 text-steel md:text-lg">
            <p>
              A traditional dashboard shows what happened. AI-driven business intelligence helps explain what changed, identify what needs attention and assess what may happen next.
            </p>
            <p>
              Oglas AI combines business intelligence with decision intelligence solutions, AI-assisted analysis, predictive analytics, alerts and workflow support. Our AI dashboards can identify patterns, highlight anomalies, provide context around business performance and help route relevant actions to the responsible teams.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {aiDashboardsLadder.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.number}
                  className="rounded-2xl border border-brand/10 bg-pearl p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.16em] text-champagne">
                      {step.number}
                    </span>
                    <Icon className="h-6 w-6 text-emerald" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold text-onyx">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm font-semibold leading-6 text-onyx">
                    {step.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-steel">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Capabilities
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"AI Dashboard Capabilities for the Way Your Business Operates"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-8 text-steel md:text-lg">
            From executive reporting to operational analytics, Oglas AI dashboards combine KPI monitoring, predictive insights and intelligent reporting to help organisations understand performance and act on relevant information.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {aiDashboardsCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl glass-light p-6"
                >
                  <Icon className="h-6 w-6 text-emerald" />
                  <h3 className="mt-5 text-base font-semibold text-onyx">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-steel">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Comparison
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Traditional Dashboards vs Decision Intelligence"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">
            Most businesses already use reporting tools. The difference is not simply the dashboard design; it is how effectively the information supports business decisions.
          </p>

          <div className="mt-10 overflow-x-auto rounded-xl border border-black/10">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="bg-pearl">
                <tr>
                  <th className="p-5 text-xs font-semibold uppercase tracking-[0.14em] text-steel">
                    Traditional BI dashboard
                  </th>
                  <th className="p-5 text-xs font-semibold uppercase tracking-[0.14em] text-onyx">
                    Oglas AI decision intelligence
                  </th>
                </tr>
              </thead>
              <tbody>
                {aiDashboardsComparison.map((row) => (
                  <tr
                    key={row.traditional}
                    className="border-t border-black/10 align-top"
                  >
                    <td className="p-5 leading-7 text-steel">
                      {row.traditional}
                    </td>
                    <td className="p-5 font-medium leading-7 text-onyx">
                      {row.oglas}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Real-world experience */}
      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Real-World Experience
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Decision Intelligence Built Around Real Operations"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-8 text-steel md:text-lg">
            AI dashboards are valuable when they improve how businesses understand and manage operations, not simply how they display information. Oglas AI provides business intelligence services and analytics solutions around operational environments where financial data, workflows and management decisions need to work together.
          </p>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl glass-light p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                Case Study · Steel Manufacturing, UAE
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-onyx">
                ERP and BI Dashboards for Steel Manufacturing Visibility
              </h3>
              <p className="mt-4 text-sm leading-7 text-steel">
                A UAE steel manufacturing business needed better visibility into workshop activity, project costing, client payment cycles, cash flow and receivables ageing. Oglas AI implemented an ERP and business intelligence approach that connected operational and financial information into a clearer management view.
              </p>
              <p className="mt-4 text-sm font-semibold text-onyx">
                The solution brought together:
              </p>
              <ul className="mt-3 grid gap-2 text-sm leading-6 text-steel sm:grid-cols-2">
                {[
                  "Workshop activity",
                  "Project information",
                  "Project costing",
                  "Client payment cycles",
                  "Receivables and ageing",
                  "Management reporting",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-7 text-steel">
                A machine learning layer also established a foundation for analysing project-costing patterns and supporting future automation opportunities.
              </p>
              <p className="mt-4 text-sm font-semibold text-onyx">
                Business impact
              </p>
              <p className="mt-2 text-sm leading-7 text-steel">
                Management gained a more complete view of operations, project performance, receivables and cash flow. The solution helped identify areas of cash flow leakage and improve visibility into project costing and collections.
              </p>
              <p className="mt-4 text-sm leading-7 text-steel">
                Learn how to distinguish impressive AI features from <Link className="content-link" href="/insights/the-difference-between-ai-that-looks-smart-and-ai-that-saves-money">AI that delivers measurable business value</Link>.
              </p>
            </article>

            <article className="rounded-2xl glass-light p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                Case Study · Agri-Processing, UAE
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-onyx">
                Business Intelligence for Farming & Packhouse Operations
              </h3>
              <p className="mt-4 text-sm leading-7 text-steel">
                Oglas AI also applies ERP, business intelligence and operational reporting to agriculture and packhouse environments, where production activity, inventory, procurement and sales information need to work together.
              </p>
              <p className="mt-4 text-sm leading-7 text-steel">
                The solution provides management with clearer operational visibility and a stronger foundation for production analytics, reporting and future automation.
              </p>
              <Link
                href="/case-studies"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-onyx underline-offset-4 hover:underline"
              >
                View case studies
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            How We Work
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"From First Conversation to Dashboards Your Team Actually Uses"}</SplitTitle>
          </h2>
          <div className="mt-6 max-w-3xl space-y-5 text-base leading-8 text-steel md:text-lg">
            <p>
              Dashboard projects can fail when they focus on available data instead of the decisions the business needs to make. Our AI dashboard development process starts by understanding business objectives, the KPIs that support them and the data required to measure performance reliably.
            </p>
            <p>
              For organisations looking for dashboard development in Dubai or AI dashboard development across the UAE, each project follows a structured implementation process.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {aiDashboardsProcess.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-brand/10 bg-pearl p-6"
              >
                <span className="text-xs font-semibold tracking-[0.16em] text-champagne">
                  {step.number}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-onyx">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-emerald">
                  {step.timeline}
                </p>
                <p className="mt-3 text-sm leading-7 text-steel">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Data Readiness */}
      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Data Readiness
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Most Businesses Do Not Start With Clean Data"}</SplitTitle>
          </h2>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="max-w-3xl space-y-5 text-base leading-8 text-steel md:text-lg">
              <p>
                Incomplete records, duplicate customer entries, inconsistent KPI definitions and differences between operational and financial data are common challenges. They do not automatically prevent a successful dashboard project.
              </p>
              <p>
                Oglas AI can begin with a data readiness assessment to determine what information is usable, what needs improvement and which data sources can reliably support your AI analytics and business intelligence requirements. You receive a written assessment whether or not you proceed with the full implementation.
              </p>
              <TalkToOglas
                className="btn btn-primary"
                defaultProjectType="AI Dashboards"
              >
                Get a Free Data Readiness Check
                <ArrowRight className="h-4 w-4" />
              </TalkToOglas>
            </div>
            <div className="rounded-2xl glass-light p-6">
              <p className="text-sm font-semibold text-onyx">
                The assessment covers:
              </p>
              <ul className="mt-4 grid gap-3 text-sm leading-6 text-steel">
                {[
                  "What data is usable today",
                  "What needs cleaning or restructuring",
                  "Which systems should be connected",
                  "Which KPIs can be measured reliably",
                  "What gaps need to be addressed",
                  "What can realistically be delivered using the available data",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Security & Governance */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Data Security & Governance
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Your Data Stays Yours"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-8 text-steel md:text-lg">
            Connecting finance, HR, operational and customer information to an intelligence layer requires clear controls around data access, hosting and governance. Oglas AI plans these controls around your business requirements and deployment environment.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {aiDashboardsGovernance.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-brand/10 bg-pearl p-6"
                >
                  <Icon className="h-6 w-6 text-emerald" />
                  <h3 className="mt-5 text-base font-semibold text-onyx">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-steel">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Who It&apos;s For
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"AI Analytics & Dashboards Built Around Your Business"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-8 text-steel md:text-lg">
            Oglas AI provides AI analytics and dashboard development services in Dubai and across the UAE for organisations that need connected business information, faster analysis and better decision support.
          </p>

          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.16em] text-onyx">
            Best fit for
          </p>
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {aiDashboardsBestFit.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl glass-light p-6"
                >
                  <Icon className="h-6 w-6 text-emerald" />
                  <h3 className="mt-5 text-base font-semibold text-onyx">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-steel">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl glass-light p-7">
              <h3 className="text-lg font-semibold text-onyx">
                Probably not a fit if
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-steel">
                {aiDashboardsNotFor.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm italic leading-7 text-steel">
                A successful dashboard needs a clear business purpose and a decision-maker, not just a collection of charts.
              </p>
            </div>

            <div className="rounded-2xl glass-light p-7">
              <h3 className="text-lg font-semibold text-onyx">
                What You Can Expect
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {aiDashboardsExpectations.map((item) => (
                  <div key={item.title}>
                    <p className="text-sm font-semibold text-onyx">
                      {item.title}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-steel">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Engagement Models
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"How Projects Are Scoped"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-8 text-steel md:text-lg">
            Every Oglas AI dashboard development project is scoped around the systems, KPIs, integrations and decisions involved, rather than sold as a fixed, one-size-fits-all package. Most engagements fall into one of three categories.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {aiDashboardsEngagements.map((option) => (
              <article
                key={option.title}
                className="flex flex-col rounded-2xl border border-brand/10 bg-pearl p-6"
              >
                <h3 className="text-xl font-semibold text-onyx">
                  {option.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-steel">
                  {option.description}
                </p>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-onyx">
                  Includes
                </p>
                <ul className="mt-3 grid gap-2 text-sm leading-6 text-steel">
                  {option.includes.map((item) => (
                    <li key={item} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm leading-7 text-steel">
            Pricing is scoped according to the systems, entities, KPIs,
            integrations and requirements involved.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[960px] px-4">
          <p className="pill">
            Frequently Asked Questions
          </p>
          <h2 className="mt-6 text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Frequently Asked Questions"}</SplitTitle>
          </h2>

          <div className="mt-10 divide-y divide-black/10 rounded-2xl glass-light">
            {aiDashboardsFaqs.map((faq) => (
              <details key={faq.question} className="group p-6">
                <summary className="cursor-pointer list-none pr-8 text-lg font-semibold text-onyx marker:hidden">
                  <h3>{faq.question}</h3>
                </summary>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-steel">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-mesh overflow-hidden py-16 md:py-20">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="pill-glass">
              Oglas AI
            </p>
            <h2 className="mt-5 text-4xl leading-[1.05] text-white md:text-[3.2rem]">
              <SplitTitle>{"Turn Your Business Data Into Better Decisions"}</SplitTitle>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">
              Your business already has the data. The challenge is turning it into reliable AI analytics, actionable business insights and a clear view of what is happening, what needs attention and what should happen next.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="btn btn-light"
            >
              Book a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <TalkToOglas
              className="btn btn-outline-light"
              defaultProjectType="AI Dashboards"
            >
              Free Data Readiness Check
              <ArrowRight className="h-4 w-4" />
            </TalkToOglas>
          </div>
        </div>
      </section>
    </>
  );
}

function WorkflowAutomationPage() {
  return (
    <>
      <BreadcrumbStructuredData />
      <WorkflowAutomationStructuredData />
      <FaqStructuredData faqs={workflowFaqs} />

      <section className="bg-mesh -mt-20 overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
        <HeroBackdrop watermark={false} />
        <div className="mx-auto grid w-full max-w-[1160px] gap-10 px-4 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="pill-glass">
              Built in Dubai. Designed for businesses globally
            </p>
            <h1 className="mt-7 text-[2.6rem] text-white sm:text-5xl md:text-6xl lg:text-[4.1rem]">
            <SplitTitle>{"Workflow Automation Services in Dubai & UAE"}</SplitTitle>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">
              Oglas AI provides workflow automation services for businesses across
              the UAE, including Dubai. We automate approvals, document routing,
              notifications, task assignments and repetitive business processes
              through customized workflows designed around your existing systems,
              teams and business rules.
            </p>
            <TalkToOglas
              className="btn btn-light mt-8"
              defaultProjectType="Workflow Automation"
            >
              Automate Your Workflow
              <ArrowRight className="h-4 w-4" />
            </TalkToOglas>
          </div>

          <div className="glass rise rounded-[1.75rem] p-4 [animation-delay:120ms]">
            <div className="bg-mesh overflow-hidden rounded-xl p-5 text-white">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
                    Oglas AI
                  </p>
                  <p className="mt-1 text-lg font-semibold">Workflow orchestration</p>
                </div>
                <Workflow className="h-8 w-8 text-emerald-light" />
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {["Approval", "Document", "Notification", "Task", "Escalation", "Reporting"].map(
                  (item) => (
                    <div
                      key={item}
                      className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80"
                    >
                      {item} automation
                    </div>
                  ),
                )}
              </div>
              <div className="mt-5 rounded-lg border border-white/10 bg-white/5 p-4 text-sm text-white/60">
                Your process. Your rules. Automated.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            What We Automate
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Automate the Work That Slows Your Business Down"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-steel md:text-lg">
            Our workflow automation services help businesses in Dubai and across
            the UAE reduce manual work, connect business processes and keep tasks
            moving across teams. Oglas AI automates approval workflows, document
            routing, notifications, task assignments and repetitive operations
            based on existing systems and business rules.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {workflowCapabilities.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-brand/10 bg-pearl p-6"
              >
                <CheckCircle2 className="h-6 w-6 text-emerald" />
                <h3 className="mt-5 text-lg font-semibold text-onyx">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-steel">{item.description}</p>
              </article>
            ))}
          </div>

          <p className="mt-10 text-center text-base font-semibold text-onyx">
            Your process. Your rules. Automated.
          </p>
        </div>
      </section>

      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Workflow Automation Across Your Business
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Workflow Automation Across Your Business"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-8 text-steel md:text-lg">
            Business process automation software in Dubai and across the UAE can
            connect processes across HR, finance, operations, sales, marketing and
            management. Oglas AI develops customized workflows around existing
            systems, business rules, approvals and team responsibilities.
          </p>

          <div className="mt-12 grid gap-5 lg:grid-cols-5">
            {workflowTeams.map((team) => {
              const Icon = team.icon;
              return (
                <article
                  key={team.number}
                  className="rounded-2xl glass-light p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.16em] text-champagne">
                      {team.number}
                    </span>
                    <Icon className="h-6 w-6 text-emerald" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-onyx">{team.title}</h3>
                  <p className="mt-3 text-sm font-semibold leading-6 text-onyx">
                    {team.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-steel">
                    {team.number === "03" ? (
                      <InlineContentLink
                        text={team.description}
                        phrase="multi-site facility management operations"
                        href="/insights/improve-sla-compliance-multi-site-facility-management-uae"
                      />
                    ) : team.number === "04" ? (
                      <InlineContentLink
                        text={team.description}
                        phrase="marketing automation services"
                        href="/marketing-automation-agency-in-dubai-uae"
                      />
                    ) : team.description}
                  </p>
                </article>
              );
            })}
          </div>

          <p className="mt-10 text-base font-semibold text-onyx">
            From everyday requests to business-critical processes, automate the work
            that keeps your teams moving.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <h2 className="max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Office Automation Services in Dubai & UAE"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-8 text-steel md:text-lg">
            Streamline everyday office operations with custom office automation solutions from Oglas AI. We help businesses automate document management, employee requests, internal approvals, task assignments, invoice processing and routine administrative workflows. Reduce manual work, improve productivity and keep your office operations running smoothly.
          </p>

          <p className="pill mt-10">
            How Oglas AI Builds It
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"How Oglas AI Builds Workflow Automation"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-8 text-steel md:text-lg">
            Every business has different processes, systems and rules. Our workflow
            automation services in the UAE start by understanding how your business
            operates, then designing and integrating workflows around those
            requirements.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {workflowSteps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-brand/10 bg-pearl p-6"
              >
                <span className="text-xs font-semibold tracking-[0.16em] text-champagne">
                  {step.number}
                </span>
                <h3 className="mt-5 text-2xl font-semibold text-onyx">{step.title}</h3>
                <p className="mt-3 text-sm font-semibold leading-6 text-onyx">
                  {step.subtitle}
                </p>
                <p className="mt-3 text-sm leading-7 text-steel">{step.description}</p>
              </article>
            ))}
          </div>

          <p className="mt-10 text-base font-semibold text-onyx">
            From process discovery to deployment, every workflow is designed around how
            your business operates.
          </p>
        </div>
      </section>

      <section className="bg-bloom py-20 md:py-24">
        <div className="mx-auto w-full max-w-[1160px] px-4">
          <p className="pill">
            Why Custom Workflow Automation
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Why Choose Custom Workflow Automation?"}</SplitTitle>
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-8 text-steel md:text-lg">
            Generic automation tools can work well for straightforward processes. But
            when workflows involve multiple teams, complex approval rules, existing
            business systems or exceptions, standard automation software may not fit
            the way your business operates. As a workflow automation company serving
            Dubai and the wider UAE, Oglas AI designs custom workflows around your
            existing processes, systems, approval structures and business rules.
          </p>
          <p className="mt-5 max-w-4xl text-base leading-8 text-steel md:text-lg">
            AI workflow automation in Dubai can further enhance business processes by
            helping teams process documents, extract data, classify information and
            support decision-making. Oglas AI combines AI-powered workflow automation
            with business rules and existing systems where intelligent processing
            adds value.
          </p>
          <p className="mt-5 max-w-4xl text-base leading-8 text-steel md:text-lg">
            For broader business applications, ERP and CRM systems, portals and integrations, explore our{" "}
            <Link className="content-link" href="/custom-software-development-services-in-dubai-uae">
              custom software development services.
            </Link>
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {workflowBenefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article
                  key={benefit.number}
                  className="rounded-2xl glass-light p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.16em] text-champagne">
                      {benefit.number}
                    </span>
                    <Icon className="h-6 w-6 text-emerald" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold leading-7 text-onyx">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-sm font-semibold leading-6 text-onyx">
                    {benefit.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-steel">
                    {benefit.description}
                  </p>
                </article>
              );
            })}
          </div>

          <p className="mt-10 text-base font-semibold text-onyx">
            For businesses seeking workflow automation services in Dubai and across
            the UAE, Oglas AI designs customized solutions around existing processes,
            systems and operational requirements.
          </p>
        </div>
      </section>

      <RelatedInsights
        intro="Explore practical guides on business process automation, intelligent workflows and improving operational efficiency."
        items={[
          {
            title: "1. AI Automation: 10 Business Processes You Can Automate in 2026",
            description: "Discover practical opportunities to automate repetitive business processes and improve efficiency.",
            href: "/insights/ai-automation-business-processes",
          },
          {
            title: "2. AI Workflow Automation: How Businesses Can Automate Operations, Reduce Manual Work, and Scale Faster",
            description: "Learn how connected workflows simplify approvals, document processing and business operations.",
            href: "/insights/ai-workflow-automation-business-operations",
          },
          {
            title: "3. What UAE Companies Should Automate Before Investing Heavily in AI",
            description: "Understand which core business processes should be automated before investing in advanced AI solutions.",
            href: "/insights/what-uae-companies-should-automate-before-ai",
          },
        ]}
      />

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto w-full max-w-[960px] px-4">
          <p className="pill">
            Frequently Asked Questions
          </p>
          <h2 className="mt-6 text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">
            <SplitTitle>{"Frequently Asked Questions"}</SplitTitle>
          </h2>

          <div className="mt-10 divide-y divide-black/10 rounded-xl border border-black/10">
            {workflowFaqs.map((faq) => (
              <details key={faq.question} className="group p-6">
                <summary className="cursor-pointer list-none pr-8 text-lg font-semibold text-onyx marker:hidden">
                  {faq.question}
                </summary>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-steel">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mesh overflow-hidden py-16 md:py-20">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="pill-glass">
              Oglas AI
            </p>
            <h2 className="mt-5 text-4xl leading-[1.05] text-white md:text-[3.2rem]">
              <SplitTitle>{"Ready to automate the work slowing your team down?"}</SplitTitle>
            </h2>
          </div>
          <TalkToOglas
            className="btn btn-light"
            defaultProjectType="Workflow Automation"
          >
            Automate Your Workflow
            <ArrowRight className="h-4 w-4" />
          </TalkToOglas>
        </div>
      </section>
    </>
  );
}

// Services live at the site root; any other
// top-level path that isn't a real page stays a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return {};
  }

  const seo = serviceSeo[service.slug];

  return pageMetadata({
    title: seo?.title || `${service.title} | Oglas AI`,
    description: seo?.description || service.summary,
    path: `/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  if (slug === "custom-software-development-services-in-dubai-uae") {
    return <CustomSoftwarePage />;
  }

  if (slug === "workflow-automation-in-dubai-uae") {
    return <WorkflowAutomationPage />;
  }

  if (slug === "ai-powered-dashboards-in-dubai-uae") {
    return <AiDashboardsPage />;
  }

  if (slug === "erp-software-company-in-dubai-uae") {
    return <ErpPayrollPage />;
  }

  if (slug === "payroll-software-development-in-dubai-uae") {
    return <PayrollSoftwarePage />;
  }

  if (slug === "marketing-automation-agency-in-dubai-uae") {
    return <MarketingAutomationPage />;
  }

  if (slug === "industrial-iot-companies-in-dubai-uae") {
    return <IndustrialIotPage />;
  }

  if (slug === "computer-vision-solutions-in-dubai-uae") {
    return <ComputerVisionPage />;
  }

  if (slug === "employee-self-service-in-dubai-uae") {
    return <EssHrPortalsPage />;
  }

  if (slug === "ai-powered-document-processing-in-dubai-uae") {
    return <DocumentProcessingPage />;
  }

  if (slug === "ai-chatbot-development-in-dubai-uae") {
    return <ChatbotsKnowledgePage />;
  }

  return (
    <>
      <section className="bg-mesh -mt-20 overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
        <HeroBackdrop />
        <div className="mx-auto grid w-full max-w-[1160px] gap-10 px-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <service.icon className="h-10 w-10 text-emerald" />
            <p className="pill-glass mt-6">
              {service.eyebrow}
            </p>
            <h1 className="mt-6 text-[2.6rem] text-white sm:text-5xl md:text-6xl lg:text-[4.1rem]">
              <SplitTitle>{service.title}</SplitTitle>
            </h1>
          </div>
          <p className="text-lg leading-8 text-white/85"><ServiceMention text={service.description} exclude={`/${service.slug}`} /></p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid w-full max-w-[1160px] gap-10 px-4 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="bg-mesh overflow-hidden rounded-[1.75rem] p-8 text-white">
            <h2 className="text-2xl font-semibold">Best fit</h2>
            <p className="mt-5 text-sm leading-7 text-white/70">{service.fit}</p>
            <Link
              href="/contact"
              className="btn btn-light btn-sm mt-8"
            >
              Book a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold text-onyx">Expected outcomes</h2>
              <div className="mt-6 grid gap-3">
                {service.outcomes.map((outcome) => (
                  <div
                    key={outcome}
                    className="flex gap-3 rounded-md border border-black/10 bg-pearl p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald" />
                    <span className="text-sm leading-6 text-steel">{outcome}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-onyx">Capabilities</h2>
              <div className="mt-6 grid gap-3">
                {service.capabilities.map((capability) => (
                  <div
                    key={capability}
                    className="rounded-md border border-black/10 bg-pearl p-4 text-sm font-semibold text-onyx"
                  >
                    {capability}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
