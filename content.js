// EDIT THIS FILE to update the portfolio. Content follows the Dec 2026 résumé.
window.PORTFOLIO = {
  profile: {
    name: 'Kaf Abbas',
    role: 'Software Engineer, AI/ML',
    email: 'kafabbas24@gmail.com',
    github: 'https://github.com/Kaf-Abbas-10',
    linkedin: '',   // add the LinkedIn URL to show the link
    leetcode: '',   // add the LeetCode URL to show the link
    resume: 'assets/Kaf-Abbas-Resume.pdf',
    location: 'Pakistan · Remote',
    timezone: 'Asia/Karachi',
    education: { degree: 'BS Computer Science', school: 'FAST, NUCES', place: 'Pakistan', dates: '2018 – 2022' }
  },

  // Scrolling strip under the hero
  marquee: ['QuantX', 'DevSinc', 'Systems Limited', 'NETSOL', 'FAST-NUCES', 'Python', 'FastAPI', 'Three.js', 'CUDA', 'OpenCV', 'LangChain', 'AWS', 'Docker'],

  // start / end are 'YYYY-MM'. end: null = no end date on the résumé.
  experience: [
    {
      company: 'QuantX', role: 'Lead AI Engineer', dates: 'Sep 2025', start: '2025-09', end: null,
      points: [
        'Built evaluation datasets now used as a base accuracy benchmark for upcoming SOTA models.',
        'Designed pipelines for cleaning, normalization, annotation and validation.',
        'Generated OS-World datasets to evaluate vision-language models on environment tasks.'
      ]
    },
    {
      company: 'DevSinc', role: 'Software Engineer, AI/ML', dates: 'Sep 2024 – Nov 2025', start: '2024-09', end: '2025-11',
      points: [
        'GenAI review analytics platform for patient feedback across 200+ clinics.',
        'Multi-threaded ingestion with automated scheduling for high-volume data.',
        'Adversarial and edge-case eval sets, RLHF-style workflows to catch hallucinations.'
      ]
    },
    {
      company: 'Systems Limited', role: 'Associate Software Engineer', dates: 'May 2023 – Aug 2024', start: '2023-05', end: '2024-08',
      points: [
        'Document intelligence platform: extraction, classification and summarization.',
        'NLP experiments, preprocessing pipelines and model evaluation with the ML team.'
      ]
    },
    {
      company: 'NETSOL Technologies', role: 'Junior Software Engineer', dates: 'Aug 2023 – May 2024', start: '2023-08', end: '2024-05',
      points: [
        'Image and video pipelines for a classroom attention monitoring system.',
        'Real-time detection of facial features, head pose and eye movement.'
      ]
    }
  ],

  // Featured projects. visual: 'stageai' or 'ezdrive' (drawn in app.js).
  projects: [
    {
      id: 'stageai', title: 'StageAI', kicker: 'Photo-to-3D room design', dates: 'Nov – Dec 2026', visual: 'stageai',
      summary: 'Upload a room photo, get an editable 3D room, then furnish it by chatting with an AI designer.',
      points: [
        'MoGe-2 depth and UperNet segmentation rebuild the empty room with photo textures.',
        'AI furniture designer on Groq or Ollama, with a model catalogue.',
        'Image-to-3D turns a furniture photo into a textured model placed in the room.',
        'Move, rotate, resize, walkthrough and undo/redo.'
      ],
      tags: ['Python', 'FastAPI', 'Three.js'],
      links: []
    },
    {
      id: 'ezdrive', title: 'EZ-Drive', kicker: 'Night vision & glare reduction', dates: 'Oct 2025 – May 2026', visual: 'ezdrive',
      summary: 'Finds oncoming headlights in night driving video and dims only the glare, so the road stays visible.',
      points: [
        'Headlight and glare-region detection on night-time video.',
        'Capture, frame processing and reconstruction in OpenCV and C++.',
        'CUDA and OpenMP parallelism for real-time speed.'
      ],
      tags: ['C++', 'OpenCV', 'CUDA'],
      links: []
    }
  ],

  // Small file-style cards under the projects. Set visible: false to hide one.
  more: [
    { title: 'Snappy', file: 'face_filters.py', text: 'Real-time face filters', url: 'https://github.com/Kaf-Abbas-10/Snappy', art: 'face' },
    { title: 'MNIST CUDA', file: 'train.cu', text: 'CPU → GPU training', url: 'https://github.com/Kaf-Abbas-10/MNIST-CUDA-Optimization', art: 'grid' },
    { title: 'Parallel Contraction', file: 'contract.cu', text: 'Tensor contraction on GPU', url: 'https://github.com/Kaf-Abbas-10/Parallel-Contraction', art: 'tensor' },
    // Kept from the earlier site, hidden: not on the résumé and no public link.
    { title: 'HelpDesk Agent', file: 'agent.py', text: 'Cited support answers', url: '', art: 'grid', visible: false },
    { title: 'InvoiceLens', file: 'extract.py', text: 'Invoice extraction', url: '', art: 'grid', visible: false },
    { title: 'LeadFlow', file: 'graph.py', text: 'Research + outreach drafts', url: '', art: 'grid', visible: false }
  ],

  skills: [
    { group: 'AI & ML', items: ['LLMs', 'Generative AI', 'RAG', 'Prompt engineering', 'RLHF evaluation', 'VLM evaluation', 'TBench / OS-World', 'Embeddings', 'Dataset curation', 'Model calibration'] },
    { group: 'Languages', items: ['Python', 'FastAPI', 'Flask', 'JavaScript', 'TypeScript', 'React', 'SQL'] },
    { group: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Vector databases', 'Large-scale pipelines', 'Multi-threading'] },
    { group: 'Cloud & DevOps', items: ['AWS', 'Docker', 'CI/CD', 'Cron & automation', 'Monitoring & logging'] },
    { group: 'Backend', items: ['REST APIs', 'Microservices', 'Real-time systems', 'Auth'] },
    { group: 'Tools', items: ['Git', 'Bash', 'Postman', 'JIRA', 'LangChain'] }
  ]
};
