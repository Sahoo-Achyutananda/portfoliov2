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
    title: 'mygit - Git Implementation from Scratch with RAG',
    major: true,
    association: false,
    description:
      "Implementing Git's core object model (blob/tree/commit) with SHA-1 content-addressed storage and zlib compression, including a staging area, refs, and 7 core commands. Building push/pull/clone over a custom JSON/HTTP protocol with compare-and-swap for non-fast-forward rejection. Planning a RAG pipeline to embed code blobs on push and answer natural-language codebase questions via pgvector similarity search and GPT-4o synthesis.",
    tech: 'TypeScript, Node.js, PostgreSQL, pgvector, OpenAI API',
    special: ['Ongoing', 'RAG Pipeline'],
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
    title: 'SORT IT OUT - The Baby Version',
    major: false,
    association: false,
    description:
      "Ever wondered how Bubble Sort bubbles, or why Quick Sort is so... quick? This project visualizes all your favorite sorting algorithms using nothing but raw HTML, CSS, and vanilla JavaScript. Features colorful animations, algorithm explanations, and occasional bugs where bars teleport to another dimension (thanks, async bugs!). Great for understanding time complexities and your own patience.",
    tech: 'HTML, CSS, JavaScript',
    special: ['My First Project'],
    github: 'https://github.com/Sahoo-Achyutananda/Sorting_Algorithm_Visualizer',
    demo: 'https://sorting-visualizer-achyutananda-sahoo.netlify.app/index.html',
    thumbnail: '/projects/sortv1.png',
  },
  {
    title: 'SORT IT OUT - React Version',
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
    title: '2 Colors',
    major: false,
    association: false,
    description:
      "Tired of #000000 and #FFFFFF? Spice up your digital life with 2 random colors, every refresh gives you a brand new shade of 'what color even is this?'. Also shows the Hex and RGB values and allows you to copy colors to clipboard, regret your choices, and start over. Linear, Conic and Radial gradients based off of the two colors are also simultaneously shown. Built with basic frontend tech and zero backend drama. Known bug: sometimes creates colors your eyes aren't biologically prepared for.",
    tech: 'HTML, CSS, JavaScript',
    special: ['Gradient Selection', 'RGB Slider'],
    github: 'https://github.com/Sahoo-Achyutananda/2_Colors',
    demo: 'https://sahoo-achyutananda.github.io/2_Colors/',
    thumbnail: '/projects/2colors.png',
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
