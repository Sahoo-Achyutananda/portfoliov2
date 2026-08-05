const DOB = new Date(2002, 1, 23) // Feb 23, 2002

export function getAge(): number {
  const today = new Date()
  let years = today.getFullYear() - DOB.getFullYear()
  const beforeBirthday =
    today.getMonth() < DOB.getMonth() ||
    (today.getMonth() === DOB.getMonth() && today.getDate() < DOB.getDate())
  if (beforeBirthday) years -= 1
  return years
}

export interface EducationEntry {
  institution: string
  degree: string
  period: string
  honors?: string
}

export const education: EducationEntry[] = [
  {
    institution: 'International Institute of Information Technology, Hyderabad (IIIT-H)',
    degree: 'M.Tech, Computer Science and Information Security',
    period: '2025 – present',
    honors: 'CGPA 8.76/10 (Combining 1st and 2nd semester)',
  },
  {
    institution: 'Saveetha School of Engineering, Chennai',
    degree: 'B.E., Computer Science and Engineering',
    period: '2020 – 2024',
    honors: 'CGPA 9.44/10, 1st rank (2nd–4th yr), Best Outgoing Student 2024',
  },
  {
    institution: 'Rabindra Vidya Niketan, Keonjhar, Odisha',
    degree: '11th and 12th, CBSE (Science - PCMB)',
    period: 'Apr 2017 – Jul 2019',
    honors: 'Grade: 85.6%',
  },
  {
    institution: 'Atmiya Vidyapeeth, Gandhidham, Gujarat',
    degree: '7th to 10th, CBSE',
    period: 'May 2013 – Mar 2017',
    honors: 'Grade: 10 CGPA',
  },
  {
    institution: 'Mangadu Public School, Kovur, Tamil Nadu',
    degree: '5th and 6th, CBSE',
    period: 'Mar 2011 – Mar 2013',
  },
  {
    institution: "St John's Matriculation Higher Secondary School, Chennai, Tamil Nadu",
    degree: '1st to 4th, State Board (Tamil Nadu)',
    period: 'Mar 2007 – Mar 2011',
  },
]

export const profile = {
  name: 'Achyutananda Sahoo',
  email: 'sahoo.official.work@gmail.com',
  linkedin: 'https://www.linkedin.com/in/achyutananda-sahoo',
  website: 'https://iamsahoo.netlify.app',
  location: 'Kendujhar, Odisha, India',
  currentStatus:
    'Pursuing an M.Tech in Computer Science and Information Security (CSIS) at IIIT-Hyderabad',
  mostRecentRole:
    'Technology Program Intern at Wells Fargo International, Hyderabad (May 2026 – Jul 2026)',
  honors: 'CGPA 9.44/10, 1st rank (2nd–4th yr), Best Outgoing Student 2024 · GATE CS 2025 AIR 1814',
  summary:
    'Software engineer pursuing an M.Tech in CSIS at IIIT-Hyderabad (GATE CS 2025 AIR 1814). Most recently built a generative AI system at Wells Fargo to digitize a manual banking workflow, cutting turnaround time from hours to minutes. Also works across ML (FAISS, sentence-transformers), backend (Python, TypeScript, PostgreSQL), and occasionally freelances as a graphic designer.',
}
