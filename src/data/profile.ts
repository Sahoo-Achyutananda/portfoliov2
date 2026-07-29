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
    'Software engineer pursuing an M.Tech in CSIS at IIIT-Hyderabad (GATE CS 2025 AIR 1814). Most recently built an autonomous agentic AI system at Wells Fargo using Google ADK, LangChain, and LangGraph to digitize a manual banking workflow, cutting turnaround time from hours to minutes. Also works across ML (FAISS, sentence-transformers), backend (Python, TypeScript, PostgreSQL), and occasionally freelances as a graphic designer.',
}
