export interface ExperienceEntry {
  title: string
  duration: string
  location?: string
  highlights: string[]
}

export interface ExperienceCategory {
  category: string
  entries: ExperienceEntry[]
}

export const experience: ExperienceCategory[] = [
  {
    category: 'Internships',
    entries: [
      {
        title: 'Technology Program Intern - Wells Fargo International',
        duration: 'May 2026 – Jul 2026',
        location: 'Hyderabad, India',
        highlights: [
          'Built an autonomous generative AI system to digitize a manual banking inquiry workflow',
          'Reduced turnaround time from 2+ hours to 20 minutes, optimized existing workflows by reducing total token consumption per LLM call and updating system architecture',
        ],
      },
      {
        title: 'Software Engineer Intern - Ciranta IT Services (formerly Aspirant Labs)',
        duration: 'Oct 2023 – Apr 2024',
        location: 'Chennai, India',
        highlights: [
          'Developed and customized Odoo ERP modules across HR, CRM, and marketing domains',
          'Built an Employee Portal for attendance tracking, replacing a third-party tool (100% internal adoption)',
          'Designed a Custom Appraisal System to digitize manual processes',
          'Integrated Zoom API and exposed custom REST APIs for Odoo module data',
        ],
      },
    ],
  },
  {
    category: 'Freelance',
    entries: [
      {
        title: 'Graphic Designer - Lose Kilo',
        duration: 'Sep 2024 – Nov 2024',
        highlights: [
          'Developed workout and nutrition guides',
          'Designed branding templates for digital services',
        ],
      },
      {
        title: 'Graphic Designer - Lose Kilo',
        duration: 'Mar 2023 – May 2023',
        highlights: [
          'Designed logo, ad creatives, and digital manuals',
          'Worked remotely with a fitness startup',
        ],
      },
      {
        title: 'Graphic Designer - Being Assured',
        duration: 'Aug 2022 – Jan 2023',
        highlights: [
          'Designed social media posts and ad creatives',
          'Created landing page designs and performed market research',
        ],
      },
    ],
  },
]
