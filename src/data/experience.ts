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
        title: 'Software Engineer Intern - Ciranta IT Services (formerly Aspirant Labs)',
        duration: 'Oct 2023 – Apr 2024',
        location: 'Chennai, India',
        highlights: [
          'Customized Odoo ERP systems for clients',
          'Built custom modules like Appraisal System and Employee Portal',
          'Integrated APIs and customized CRM, Sales, and Marketing modules',
          'Created dynamic Email and SMS templates',
          'Received Rising Star Award',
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
