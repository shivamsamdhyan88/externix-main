import {
  Headphones,
  Database,
  Phone,
  Monitor,
  ShieldCheck,
  Mail,
  MessageSquareText,
  type LucideIcon,
} from "lucide-react";

export interface Job {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  salary: string;
  icon: LucideIcon;
  description: string;
  responsibilities: string[];
  requirements: string[];
}

export const jobs: Job[] = [
  {
    slug: "customer-service-executive",
    title: "Customer Service Executive",
    department: "Voice & Chat Process",
    location: "Gurugram, Haryana",
    type: "Full-time",
    experience: "0–2 Years",
    salary: "As per industry standards",
    icon: Headphones,
    description:
      "Handle inbound/outbound customer calls and live chat conversations, resolve queries, and deliver exceptional service to clients across industries. This role combines voice and chat support to provide a seamless customer experience.",
    responsibilities: [
      "Handle inbound and outbound customer calls professionally",
      "Manage live chat conversations with customers in real time",
      "Resolve customer queries and complaints effectively across voice and chat channels",
      "Provide accurate information about products and services via call and chat",
      "Maintain detailed records of all customer interactions (calls and chats)",
      "Ensure chat SLA and response time targets are consistently met",
      "Meet daily and monthly performance targets for both voice and chat",
      "Collaborate with team leads to improve processes and customer satisfaction",
    ],
    requirements: [
      "Excellent verbal and written communication in English and Hindi",
      "Strong typing speed and multitasking ability for chat support",
      "Prior experience in a voice or chat process is a plus",
      "Basic computer knowledge and familiarity with chat/CRM tools",
      "Ability to handle multiple chat conversations simultaneously",
      "Ability to work in rotational shifts",
      "Positive attitude and problem-solving mindset",
    ],
  },
  {
    slug: "chat-support-executive",
    title: "Chat Support Executive",
    department: "Chat Process",
    location: "Gurugram, Haryana",
    type: "Full-time",
    experience: "0–2 Years",
    salary: "As per industry standards",
    icon: MessageSquareText,
    description:
      "Provide real-time customer support through live chat, handle multiple conversations simultaneously, and ensure quick resolution with high customer satisfaction scores.",
    responsibilities: [
      "Respond to customer queries through live chat promptly and professionally",
      "Handle multiple chat conversations simultaneously without compromising quality",
      "Provide accurate product/service information and troubleshooting assistance",
      "Escalate complex issues to the appropriate team or supervisor",
      "Maintain a positive and empathetic tone in all chat interactions",
      "Document chat interactions and update customer records in CRM",
      "Meet chat response time SLAs and customer satisfaction targets",
      "Follow brand communication guidelines and standard operating procedures",
    ],
    requirements: [
      "Excellent written communication skills in English and Hindi",
      "Fast and accurate typing speed (minimum 35 WPM)",
      "Ability to multitask and manage 3–4 chats at once",
      "Basic computer proficiency and familiarity with chat platforms",
      "Strong problem-solving skills and attention to detail",
      "Prior experience in chat support or customer service is a plus",
      "Ability to work in rotational shifts",
      "Positive attitude and customer-first approach",
    ],
  },
  {
    slug: "data-entry-operator",
    title: "Data Entry Operator",
    department: "Non-Voice Process",
    location: "Gurugram, Haryana",
    type: "Full-time",
    experience: "0–1 Year",
    salary: "As per industry standards",
    icon: Database,
    description:
      "Accurately input, update, and manage data records with attention to detail and speed in a non-voice environment.",
    responsibilities: [
      "Enter and update data accurately into company systems",
      "Verify data for accuracy and completeness",
      "Organize and maintain digital files and records",
      "Generate periodic reports as required",
      "Follow data integrity and confidentiality protocols",
    ],
    requirements: [
      "Good typing speed (minimum 30 WPM)",
      "Strong attention to detail",
      "Proficiency in MS Office (Excel, Word)",
      "Basic understanding of data management",
      "Ability to handle repetitive tasks efficiently",
    ],
  },
  {
    slug: "team-lead-outbound-sales",
    title: "Team Lead - Outbound Sales",
    department: "Sales",
    location: "Gurugram, Haryana",
    type: "Full-time",
    experience: "2–5 Years",
    salary: "As per industry standards",
    icon: Phone,
    description:
      "Lead and motivate a team of outbound sales agents to achieve targets, improve conversion rates, and drive revenue growth.",
    responsibilities: [
      "Manage and mentor a team of 10–15 sales agents",
      "Set daily, weekly, and monthly targets for the team",
      "Monitor calls and provide real-time coaching",
      "Analyze team performance and prepare reports",
      "Coordinate with operations for process improvements",
    ],
    requirements: [
      "Minimum 2 years of experience in outbound sales or telecalling",
      "Proven leadership and team management skills",
      "Strong communication and interpersonal skills",
      "Ability to work under pressure and meet deadlines",
      "Experience with CRM tools is preferred",
    ],
  },
  {
    slug: "it-help-desk-analyst",
    title: "IT Help Desk Analyst",
    department: "IT Support",
    location: "Gurugram, Haryana",
    type: "Full-time",
    experience: "1–3 Years",
    salary: "As per industry standards",
    icon: Monitor,
    description:
      "Provide first-level technical support, troubleshoot hardware/software issues, and ensure smooth IT operations for the organization.",
    responsibilities: [
      "Respond to IT support tickets and resolve technical issues",
      "Troubleshoot hardware, software, and network problems",
      "Set up and configure workstations for new employees",
      "Maintain IT asset inventory and documentation",
      "Escalate complex issues to senior IT staff as needed",
    ],
    requirements: [
      "Bachelor's degree in IT or related field",
      "Knowledge of Windows, networking, and basic troubleshooting",
      "Familiarity with ticketing systems",
      "Good communication and problem-solving skills",
      "Certifications like CompTIA A+ or ITIL are a plus",
    ],
  },
  {
    slug: "quality-analyst",
    title: "Quality Analyst",
    department: "Quality Assurance",
    location: "Gurugram, Haryana",
    type: "Full-time",
    experience: "1–3 Years",
    salary: "As per industry standards",
    icon: ShieldCheck,
    description:
      "Monitor and evaluate agent interactions to ensure quality standards, identify areas of improvement, and drive service excellence.",
    responsibilities: [
      "Audit calls, chats, and emails for quality compliance",
      "Provide detailed feedback and coaching to agents",
      "Prepare quality reports and share insights with management",
      "Identify trends and recommend process improvements",
      "Maintain and update quality scorecards",
    ],
    requirements: [
      "Experience in BPO quality assurance",
      "Strong analytical and observation skills",
      "Excellent written and verbal communication",
      "Proficiency in Excel and reporting tools",
      "Attention to detail and objective judgment",
    ],
  },
  {
    slug: "email-support-specialist",
    title: "Email Support Specialist",
    department: "Email Process",
    location: "Gurugram, Haryana",
    type: "Full-time",
    experience: "0–2 Years",
    salary: "As per industry standards",
    icon: Mail,
    description:
      "Handle customer queries through email, draft professional responses, and ensure timely resolution with high customer satisfaction.",
    responsibilities: [
      "Respond to customer emails within the defined SLA",
      "Draft clear, professional, and empathetic responses",
      "Escalate complex issues to the appropriate teams",
      "Maintain logs of all email interactions",
      "Follow brand tone and communication guidelines",
    ],
    requirements: [
      "Excellent written English communication",
      "Good typing speed and grammar skills",
      "Basic computer and email proficiency",
      "Ability to multitask and manage priorities",
      "Prior email support experience is an advantage",
    ],
  },
];

export function getJobBySlug(slug: string): Job | undefined {
  return jobs.find((job) => job.slug === slug);
}
