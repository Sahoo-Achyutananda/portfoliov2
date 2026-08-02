export interface Project {
  title: string
  major: boolean
  association: string | false
  description: string
  tech: string
  special: string[] | false
  github: string | false
  demo: string | false
  thumbnail: string | false
}

export const projects: Project[] = [
  {
    title: 'mygit',
    major: true,
    association: false,
    description:
      "Implementing Git's core object model (blob/tree/commit) with SHA-1 content-addressed storage and zlib compression, including a staging area, refs, and 7 core commands. Building push/pull/clone over a custom JSON/HTTP protocol with compare-and-swap for non-fast-forward rejection. Also implemented diff (using Myers' diff algorithm) and merge (3-way merge algorithm).",
    tech: 'TypeScript, Node.js, PostgreSQL',
    special: ['Ongoing', 'Diff & Merge'],
    github: 'https://github.com/Sahoo-Achyutananda/mygit',
    demo: false,
    thumbnail: false,
  },
  {
    title: 'Personalised Indian Recipe Recommender',
    major: true,
    association: false,
    description:
      'A content-based recommender over 6,865 Indian recipes using sentence-transformer embeddings (all-MiniLM-L6-v2) and FAISS-accelerated cosine similarity search. A hybrid semantic + keyword scoring formula fixes ingredient-dilution issues; FAISS reduced query latency from 18ms to under 1ms. Shipped as a multi-page Streamlit app with live parameter tuning, favourites, and explainable recommendations.',
    tech: 'Python, Sentence-Transformers, FAISS, Streamlit',
    special: ['6,865 Recipes', 'Explainable Recs'],
    github: false,
    demo: false,
    thumbnail: false,
  },
  {
    title: 'P2P File Transfer System',
    major: false,
    association: false,
    description: "A BitTorrent-style peer-to-peer file sharing system with a central tracker for coordination and direct peer-to-peer piece transfer. Supports multi-tracker fault tolerance via Primary-Secondary replication with automatic failover, SHA1-verified chunked file transfer, and concurrent downloads via a custom thread pool. Built with raw POSIX sockets and pthreads for full control over the networking and concurrency layers.",
    tech: 'C++, STL',
    special: false,
    github: false,
    demo: false,
    thumbnail: false,
  },
  {
    title: 'Mini POSIX Shell',
    major: false,
    association: false,
    description:
      'A terminal REPL supporting commands (cd, ls, echo, pinfo), I/O redirection, and pipelining.',
    tech: 'C++, STL',
    special: false,
    github: false,
    demo: false,
    thumbnail: false,
  },
  {
    title: 'SORT IT OUT',
    major: true,
    association: false,
    description:
      "A smarter, faster, and more reactive version of the classic sorting visualizer. Built with React and Tailwind, this app includes a Race Mode (algorithms compete in real-time) and Play Mode (you become the algorithm). Accidentally clicking 'Quick Sort' too many times may cause an existential crisis. Also includes speed controls, reset buttons, and enough color transitions to keep you awake at 3AM.",
    tech: 'React, Tailwind CSS, Vite',
    special: ['Play Mode', 'Race Mode'],
    github: 'https://github.com/Sahoo-Achyutananda/sort_it_out_v4',
    demo: 'https://sort-it-out-v4.netlify.app/',
    thumbnail: '/projects/sortv4.png',
  },
  {
    title: 'Snake Game (C++)',
    major: false,
    association: false,
    description:
      "Back to the classics! A console-based snake game written in C++, no graphics, no UI, just pure terminal fun. The snake grows, the fruit runs, and sometimes... the walls feel a bit too close. This game might not support dark mode, but it will support your childhood nostalgia. Pro tip: don't eat yourself. Bonus bug: occasionally crashes if you press all arrow keys at once (but that's on you, not the code).",
    tech: 'C++, Console',
    special: ['Loop Based View', 'No Graphics'],
    github: 'https://github.com/yourusername/snake-game-cpp',
    demo: false,
    thumbnail: '/projects/snake.png',
  },
  {
    title: 'Detection of Customer Churn in the Banking Sector',
    major: true,
    association: 'Saveetha School of Engineering',
    description:
      'Built and benchmarked ML models for churn prediction with Target Driven Encoding on categorical features. Random Forest achieved 86.14% accuracy, outperforming XGBoost (85.25%), SVM (79.81%), Logistic Regression (79.81%), and Decision Tree (78.62%). Validated with independent-sample T-tests (p=0.001) across 30 randomized train-test splits.',
    tech: 'Python, Scikit-learn, XGBoost, Pandas',
    special: false,
    github: false,
    demo: false,
    thumbnail: false,
  },
]
