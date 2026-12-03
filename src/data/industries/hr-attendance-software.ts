import type { ServicePage } from "@/data/servicePages";

export const page: ServicePage = {
  slug: "hr-attendance-software",
  name: "HR & workforce",
  metaTitle: "Custom HR Software & Attendance Management System | Owlsey",
  metaDescription:
    "Custom HR software and attendance management systems by Owlsey: employee records, leave, punch data and payroll inputs in one place, built around your rules.",
  kicker: "HR & attendance software",
  heading: { before: "HR and attendance software that follows your", accent: "rules" },
  intro:
    "Employee records, attendance, leave and the inputs payroll needs, held in one system shaped around how your team actually works. We have built a combined HR and project workspace, and an attendance system that turns raw punches into records people can trust.",
  statement: {
    label: "Records you can trace",
    text: "Attendance is only useful if people trust it. Missing punches, manual corrections and leave kept in a separate sheet are where the arguments start. A good system keeps the original event, shows what needs a decision, and records every change.",
  },
  fits: [
    "Attendance, leave and employee details live in separate sheets and tools",
    "Device punches have to be checked and corrected by hand every day",
    "Corrections get made, but nobody can see who changed what or why",
    "Managers cannot see who is available when they plan the work",
  ],
  offers: [
    {
      title: "Employee records & leave",
      text: "One record per employee holding role, attendance, leave and payroll inputs, with leave requests and approvals handled inside the system.",
      href: "/services/internal-tools-development",
    },
    {
      title: "Attendance from devices",
      text: "Punch events read from your attendance devices, run through your attendance rules and kept as the original trail behind every record.",
      href: "/services/integration-automation-services",
    },
    {
      title: "Exceptions & corrections",
      text: "Missing punches and records that break the rules listed for review, fixed through controlled corrections with an audit history.",
    },
    {
      title: "People and projects together",
      text: "Attendance and leave linked to projects, sprints and task boards, with role-aware access so each person sees what their job needs.",
      href: "/services/custom-software-development",
    },
  ],
  projects: ["hr-project-workspace", "barrierflow"],
  faqs: [
    {
      q: "Can you connect our attendance devices?",
      a: "Often, yes. If a device or its software offers a way to read punch data, we can bring it into your system. We have built barrier punch ingestion for an attendance system, and eSSL and ZKTeco biometric check-ins for our own gym SaaS. During the free discovery we check what your devices allow and tell you plainly if a connection is not possible.",
    },
    {
      q: "Does it handle payroll?",
      a: "We have built systems that hold the inputs payroll needs, such as attendance and leave, next to each employee record. How far payroll itself should go inside the system is something we agree during discovery and write into the scope before any build work begins.",
    },
    {
      q: "Can we start with one workflow?",
      a: "Yes. Many teams start with the part that hurts most, such as attendance corrections or leave approvals, and add more once it is in use. You see the work in weekly demos, so the first part can be checked against real use early.",
    },
    {
      q: "How do you handle employee data?",
      a: "Access is role-aware, so HR records stay with the people who need them while other parts of the system stay visible to the team. We sign an NDA whenever you need one, and the source code and IP belong to you.",
    },
    {
      q: "How much does it cost?",
      a: "It depends on the workflows, devices and integrations involved. We start with a free discovery, then give you a written scope and a fixed estimate before any build work begins — no open-ended billing.",
    },
  ],
};
