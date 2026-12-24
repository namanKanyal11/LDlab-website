/* ==========================================================================
   Learning and Decisions Lab (LDL) — Central Content Store
   --------------------------------------------------------------------------
   EDITING GUIDE FOR FUTURE LAB STUDENTS (works right in GitHub's web editor):
   1. Keep quotes ("..."), colons (:), and commas (,) between items intact.
   2. Use lowercase filenames for any images you drop inside assets/.
   3. Leave optional links as "" if not available yet — buttons hide cleanly.
   4. After saving changes, press Ctrl + Shift + R in your browser to refresh.
   ========================================================================== */

const LAB_DATA = {
  /* ---------------- Lab Metadata (Navbar, Footer, Contact) ---------------- */
  meta: {
    labName: "Learning and Decisions Lab",
    shortName: "LDL",
    tagline: "Reinforcement Learning, Sequential Decision-Making & Adaptive Control",
    institute: "Indian Institute of Science Education and Research, Bhopal",
    instituteShort: "IISER Bhopal",
    email: "pi@iiserb.ac.in", // Replace with official PI email
    locationLines: [
      "[Room XXX, Academic Building]",
      "Bhopal Bypass Road, Bhauri",
      "Bhopal, Madhya Pradesh 462066, India"
    ],
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=IISER+Bhopal+Bhauri+Madhya+Pradesh+462066",
    joinFormUrl: "#", // Replace with your Google Form URL
    githubUrl: "#",   // Replace with https://github.com/ldl-iiserb once created
    instituteUrl: "https://www.iiserb.ac.in/",
    lastUpdated: "December 2026"
  },

  /* ---------------- About the Lab & Vision (Home Page) ---------------- */
  about: {
    heading: "About the Lab",
    paragraphs: [
      "The Learning and Decisions Lab at IISER Bhopal studies how agents learn to make reliable sequential decisions under uncertainty. Our work sits at the intersection of reinforcement learning, online learning, probability, and control, pairing mathematical analysis with focused empirical experiments.",
      "Members of the group work across theoretical and applied questions—from regret guarantees in structured bandits and safe offline policy learning to decentralized coordination among interacting agents—supported by weekly reading groups and open discussions."
    ],
    vision: {
      heading: "Our Vision",
      paragraphs: [
        "We aim to build decision-making methods whose behavior is understandable, provably sound, and dependable outside controlled simulations. Rather than treating theory and practice as separate tracks, we use careful analysis to guide algorithm design and honest testing to see where assumptions break down.",
        "Long term, the lab seeks to train independent researchers who ask sharp questions, write clearly, and contribute lasting ideas to both foundational machine learning and real-world scientific and engineering systems."
      ]
    }
  },

  /* ---------------- Home Snapshot Strip ---------------- */
  stats: [
    { value: "5", label: "Research Themes" },
    { value: "8+", label: "Selected Publications (Placeholder)" },
    { value: "9", label: "Active Lab Members (Placeholder)" }
  ],

  /* ---------------- Recent News (Top 5 shown on Home) ---------------- */
  news: [
    {
      date: "Dec 2026",
      tag: "Paper",
      text: "[Placeholder] One paper accepted at a leading ML conference on constrained offline RL.",
      link: "publications/"
    },
    {
      date: "Oct 2026",
      tag: "Welcome",
      text: "[Placeholder] Two new BS-MS thesis students joined the lab for Fall 2026.",
      link: "people/"
    },
    {
      date: "Aug 2026",
      tag: "Talk",
      text: "[Placeholder] Reading group launched its new series on bandits and sequential exploration.",
      link: "research/"
    },
    {
      date: "Jun 2026",
      tag: "Grant",
      text: "[Placeholder] Lab received seed support for safe multi-agent control experiments.",
      link: "research/"
    },
    {
      date: "Mar 2026",
      tag: "Welcome",
      text: "[Placeholder] Summer research internship applications are reviewed via our Contact page.",
      link: "contact/"
    }
  ],

  /* ---------------- Research Topics (Editable! Drives Research + Home) ----------------
     - Research page alternates Left/Right rows automatically from array order.
     - Set featured: true to display a topic card on the Home page.
     - visual.type can be:
         "svg"   -> built-in theme-aware diagram ("offline-safe" | "multi-agent" | "bandits" | "control")
         "image" -> path to your own diagram/photo, e.g. "assets/research/my-diagram.webp"
  ----------------------------------------------------------------------------------- */
  researchAreas: [
    {
      id: "offline-safe-rl",
      code: "π₁",
      title: "Offline & Safe Reinforcement Learning",
      summary:
        "[Placeholder] Studying how agents learn reliable, constraint-satisfying policies from logged datasets without unsafe online trial-and-error.",
      tags: ["Offline RL", "Safe RL", "Constrained MDPs"],
      keyQuestions: [
        "How do we enforce hard safety bounds under distribution shift?",
        "Can conservative value estimation scale with scarce demonstration data?"
      ],
      visual: {
        type: "svg",
        value: "offline-safe"
      },
      relatedProject: "Constraint-Aware Offline Policy Evaluation",
      featured: true
    },
    {
      id: "multi-agent-rl",
      code: "π₂",
      title: "Multi-Agent Coordination & Game Theory",
      summary:
        "[Placeholder] Investigating decentralized learning, equilibrium computation, and communication protocols among cooperating or competing agents.",
      tags: ["Multi-Agent", "Game Theory", "Decentralized Control"],
      keyQuestions: [
        "When do independent learners converge to socially desirable equilibria?",
        "How can agents coordinate reliably under partial observability and delays?"
      ],
      visual: {
        type: "svg",
        value: "multi-agent"
      },
      relatedProject: "Decentralized MARL Under Communication Budgets",
      featured: true
    },
    {
      id: "bandits-theory",
      code: "π₃",
      title: "Bandits & Theoretical Foundations",
      summary:
        "[Placeholder] Developing finite-sample regret guarantees, exploration strategies, and statistical lower bounds for structured sequential decision problems.",
      tags: ["Bandits", "Theory", "Exploration"],
      keyQuestions: [
        "What exploration bonuses remain optimal under heavy-tailed rewards?",
        "How does problem geometry tighten sample-complexity bounds?"
      ],
      visual: {
        type: "svg",
        value: "bandits"
      },
      relatedProject: "Minimax Rates for Structured Non-Stationary Bandits",
      featured: true
    },
    {
      id: "sequential-control",
      code: "π₄",
      title: "Sequential Control & Decision Systems",
      summary:
        "[Placeholder] Bridging theory and practice in adaptive resource allocation, queueing control, and closed-loop physical or scientific systems.",
      tags: ["Control", "Planning", "Applications"],
      keyQuestions: [
        "How can learned policies stay interpretable for domain practitioners?",
        "How do we adapt swiftly when environment dynamics drift over time?"
      ],
      visual: {
        type: "svg",
        value: "control"
      },
      relatedProject: "Adaptive Scheduling with Feedback-Aware Policies",
      featured: false
    }
  ],

  /* ---------------- Active Projects & Open-Source Codebases ---------------- */
  projects: [
    {
      title: "Constraint-Aware Offline Policy Evaluation",
      areaId: "offline-safe-rl",
      status: "Active",
      summary:
        "[Placeholder] Benchmarking off-policy risk estimators across safety-critical discrete and continuous control tasks.",
      funding: "[Funding Agency Placeholder]",
      repo: "",
      paper: "publications/"
    },
    {
      title: "Decentralized MARL Under Communication Budgets",
      areaId: "multi-agent-rl",
      status: "Active",
      summary:
        "[Placeholder] Lightweight message-passing strategies for teams operating under intermittent bandwidth.",
      funding: "[Institute Seed Grant Placeholder]",
      repo: "",
      paper: ""
    },
    {
      title: "Minimax Rates for Structured Non-Stationary Bandits",
      areaId: "bandits-theory",
      status: "Active",
      summary:
        "[Placeholder] Theoretical study of sliding-window and change-point detection algorithms in drifting reward settings.",
      funding: "[Funding Agency Placeholder]",
      repo: "",
      paper: "publications/"
    },
    {
      title: "Adaptive Scheduling with Feedback-Aware Policies",
      areaId: "sequential-control",
      status: "Upcoming",
      summary:
        "[Placeholder] Combining Lyapunov stability ideas with lightweight RL for dynamic allocation problems.",
      funding: "[Open for Student Theses]",
      repo: "",
      paper: ""
    }
  ],

  /* ---------------- Compute & Resources Callout (Research Page) ---------------- */
  resources: {
    title: "Compute & Lab Resources",
    description:
      "[Placeholder] Shared workstations and reproducible experiment workflows supporting theoretical proofs and empirical RL benchmarks.",
    items: [
      "Multi-GPU lab workstation node (update specs once finalized)",
      "Reproducible Python / PyTorch / Gymnasium experiment templates",
      "Weekly RL reading group covering foundational papers and new preprints"
    ]
  },

  /* ---------------- People (Student cards link to their personal webpages) ---------------- */
  people: {
    pi: {
      name: "Dr. [PI Name]",
      role: "Assistant Professor · Principal Investigator",
      department: "Department of [Department Name], IISER Bhopal",
      office: "[Room XXX, Academic Building]",
      email: "pi@iiserb.ac.in",
      photo: "assets/people/avatar-default.svg",
      shortBio:
        "[Placeholder] Research spans reinforcement learning theory, constrained decision-making, and multi-agent systems.",
      bioParagraphs: [
        "[Placeholder] Dr. [PI Name] leads the Learning and Decisions Lab at the Indian Institute of Science Education and Research, Bhopal. Replace this paragraph with the PI's actual biography and research vision.",
        "[Placeholder] Prior to joining IISER Bhopal, [PI Name] worked on sequential decision theory, online learning, and safe control in academic and/or postdoctoral roles."
      ],
      interests: ["Reinforcement Learning", "Bandits", "Safe RL", "Multi-Agent Systems", "Control Theory"],
      scholar: "",
      dblp: "",
      github: "",
      cvUrl: "",
      education: [
        { period: "[YYYY–YYYY]", degree: "Ph.D. in [Field]", institution: "[University Name]" },
        { period: "[YYYY–YYYY]", degree: "M.Tech / M.S. in [Field]", institution: "[Institute Name]" },
        { period: "[YYYY–YYYY]", degree: "B.Tech / B.S. in [Field]", institution: "[Institute Name]" }
      ],
      experience: [
        { period: "[YYYY–Present]", role: "Assistant Professor", place: "IISER Bhopal" },
        { period: "[YYYY–YYYY]", role: "Postdoctoral Fellow", place: "[Institution Name]" }
      ],
      awards: [
        { year: "[YYYY]", title: "[Award / Fellowship Name Placeholder]" },
        { year: "[YYYY]", title: "[Grant / Best Paper Recognition Placeholder]" }
      ],
      selectedPaperIds: [
        "placeholder2026safeoffline",
        "placeholder2025bandits",
        "placeholder2025marl",
        "placeholder2024control"
      ],
      teaching: [
        { code: "[CS/DS XXX]", title: "Introduction to Reinforcement Learning", term: "[Fall / Spring YYYY]" },
        { code: "[CS/DS XXX]", title: "Probability & Sequential Decision Theory", term: "[Fall / Spring YYYY]" },
        { code: "[CS/DS XXX]", title: "Topics in Online Learning & Bandits", term: "[Reading Course]" }
      ],
      prospectiveNote:
        "Interested in PhD, MTech, BS-MS thesis projects, or summer internships? Review the lab's recent papers and submit your details through the Contact page."
    },

    phd: [
      {
        name: "[PhD Student 1]",
        role: "PhD Scholar",
        year: "2024–Present",
        topic: "Safe & Offline RL",
        photo: "assets/people/avatar-default.svg",
        website: "",
        email: ""
      },
      {
        name: "[PhD Student 2]",
        role: "PhD Scholar",
        year: "2025–Present",
        topic: "Multi-Agent Coordination",
        photo: "assets/people/avatar-default.svg",
        website: "",
        email: ""
      },
      {
        name: "[PhD Student 3]",
        role: "PhD Scholar",
        year: "2025–Present",
        topic: "Bandit Theory & Exploration",
        photo: "assets/people/avatar-default.svg",
        website: "",
        email: ""
      }
    ],

    masters: [
      {
        name: "[BS-MS Student 1]",
        role: "BS-MS Thesis Student",
        year: "2026–2027",
        topic: "Offline Policy Evaluation",
        photo: "assets/people/avatar-default.svg",
        website: "",
        email: ""
      },
      {
        name: "[MTech Student 1]",
        role: "MTech Student",
        year: "2025–2027",
        topic: "Constrained Control",
        photo: "assets/people/avatar-default.svg",
        website: "",
        email: ""
      },
      {
        name: "[BS-MS Student 2]",
        role: "BS-MS Thesis Student",
        year: "2026–2027",
        topic: "Non-Stationary Bandits",
        photo: "assets/people/avatar-default.svg",
        website: "",
        email: ""
      }
    ],

    undergrads: [
      {
        name: "[Undergraduate 1]",
        role: "Undergraduate Researcher",
        year: "2026",
        topic: "RL Benchmarks & Demos",
        photo: "assets/people/avatar-default.svg",
        website: "https://namankanyal11.github.io/",
        email: "naman25@iiserb.ac.in"
      },
      {
        name: "[Undergraduate 2]",
        role: "Undergraduate Researcher",
        year: "2026",
        topic: "Gridworld & Planning Tools",
        photo: "assets/people/avatar-default.svg",
        website: "",
        email: ""
      }
    ],

    alumni: [
      {
        name: "[Alumni Name 1]",
        degree: "BS-MS, 2026",
        thesis: "[Placeholder Thesis Title on Offline RL]",
        nowAt: "[Graduate School / Industry]",
        link: ""
      },
      {
        name: "[Alumni Name 2]",
        degree: "MTech, 2025",
        thesis: "[Placeholder Thesis Title on Multi-Agent RL]",
        nowAt: "[Institution / Company]",
        link: ""
      },
      {
        name: "[Alumni Name 3]",
        degree: "Summer Intern, 2025",
        thesis: "[Placeholder Project on Bandit Exploration]",
        nowAt: "[University Name]",
        link: ""
      }
    ]
  },

  /* ---------------- Publications (Year-grouped, searchable, filterable) ---------------- */
  publications: [
    {
      id: "placeholder2026safeoffline",
      year: 2026,
      title: "[Placeholder] Finite-Sample Guarantees for Constraint-Aware Offline Reinforcement Learning",
      authors: "[Author A], [Author B], [PI Name]",
      venue: "Conference Placeholder 2026",
      type: "conference",
      tags: ["Offline RL", "Safe RL", "Theory"],
      featured: true,
      doi: "",
      arxiv: "",
      pdf: "",
      code: "",
      bibtex: `@inproceedings{placeholder2026safeoffline,
  title     = {Finite-Sample Guarantees for Constraint-Aware Offline Reinforcement Learning},
  author    = {Author A and Author B and PI Name},
  booktitle = {Proceedings of Conference Placeholder},
  year      = {2026}
}`
    },
    {
      id: "placeholder2026preprint",
      year: 2026,
      title: "[Placeholder] Adaptive Exploration Under Delayed Bandit Feedback",
      authors: "[Author C], [PI Name]",
      venue: "arXiv Preprint 2026",
      type: "preprint",
      tags: ["Bandits", "Theory"],
      featured: false,
      doi: "",
      arxiv: "",
      pdf: "",
      code: "",
      bibtex: `@article{placeholder2026preprint,
  title   = {Adaptive Exploration Under Delayed Bandit Feedback},
  author  = {Author C and PI Name},
  journal = {arXiv preprint arXiv:0000.00000},
  year    = {2026}
}`
    },
    {
      id: "placeholder2025marl",
      year: 2025,
      title: "[Placeholder] Communication-Efficient Decentralized Coordination in Cooperative MDPs",
      authors: "[Author B], [Author D], [PI Name]",
      venue: "Conference Placeholder 2025",
      type: "conference",
      tags: ["Multi-Agent", "Safe RL"],
      featured: true,
      doi: "",
      arxiv: "",
      pdf: "",
      code: "",
      bibtex: `@inproceedings{placeholder2025marl,
  title     = {Communication-Efficient Decentralized Coordination in Cooperative MDPs},
  author    = {Author B and Author D and PI Name},
  booktitle = {Proceedings of Conference Placeholder},
  year      = {2025}
}`
    },
    {
      id: "placeholder2025bandits",
      year: 2025,
      title: "[Placeholder] Minimax Regret Bounds for Structured Non-Stationary Bandits",
      authors: "[Author A], [PI Name]",
      venue: "Journal Placeholder 2025",
      type: "journal",
      tags: ["Bandits", "Theory"],
      featured: true,
      doi: "",
      arxiv: "",
      pdf: "",
      code: "",
      bibtex: `@article{placeholder2025bandits,
  title   = {Minimax Regret Bounds for Structured Non-Stationary Bandits},
  author  = {Author A and PI Name},
  journal = {Journal Placeholder},
  year    = {2025}
}`
    },
    {
      id: "placeholder2024workshop",
      year: 2024,
      title: "[Placeholder] Empirical Diagnostics for Off-Policy Evaluation in Safety-Critical Benchmarks",
      authors: "[Author E], [Author A], [PI Name]",
      venue: "Workshop Placeholder 2024",
      type: "workshop",
      tags: ["Offline RL", "Safe RL"],
      featured: false,
      doi: "",
      arxiv: "",
      pdf: "",
      code: "",
      bibtex: `@inproceedings{placeholder2024workshop,
  title     = {Empirical Diagnostics for Off-Policy Evaluation in Safety-Critical Benchmarks},
  author    = {Author E and Author A and PI Name},
  booktitle = {Workshop Placeholder},
  year      = {2024}
}`
    },
    {
      id: "placeholder2024control",
      year: 2024,
      title: "[Placeholder] Stability-Preserving Policy Learning for Constrained Sequential Control",
      authors: "[Author D], [PI Name]",
      venue: "Conference Placeholder 2024",
      type: "conference",
      tags: ["Safe RL", "Theory"],
      featured: false,
      doi: "",
      arxiv: "",
      pdf: "",
      code: "",
      bibtex: `@inproceedings{placeholder2024control,
  title     = {Stability-Preserving Policy Learning for Constrained Sequential Control},
  author    = {Author D and PI Name},
  booktitle = {Proceedings of Conference Placeholder},
  year      = {2024}
}`
    },
    {
      id: "placeholder2023marl",
      year: 2023,
      title: "[Placeholder] Equilibrium Selection with Independent Policy Gradient Learners",
      authors: "[Author B], [PI Name]",
      venue: "Journal Placeholder 2023",
      type: "journal",
      tags: ["Multi-Agent", "Theory"],
      featured: false,
      doi: "",
      arxiv: "",
      pdf: "",
      code: "",
      bibtex: `@article{placeholder2023marl,
  title   = {Equilibrium Selection with Independent Policy Gradient Learners},
  author  = {Author B and PI Name},
  journal = {Journal Placeholder},
  year    = {2023}
}`
    },
    {
      id: "placeholder2023offline",
      year: 2023,
      title: "[Placeholder] Conservative Value Iteration with Partial Trajectory Coverage",
      authors: "[Author C], [Author E], [PI Name]",
      venue: "Conference Placeholder 2023",
      type: "conference",
      tags: ["Offline RL", "Theory"],
      featured: false,
      doi: "",
      arxiv: "",
      pdf: "",
      code: "",
      bibtex: `@inproceedings{placeholder2023offline,
  title     = {Conservative Value Iteration with Partial Trajectory Coverage},
  author    = {Author C and Author E and PI Name},
  booktitle = {Proceedings of Conference Placeholder},
  year      = {2023}
}`
    }
  ],

  /* ---------------- Gallery (Strictly photo + one-line caption only) ----------------
     When you add real photos to assets/gallery/, set src: "assets/gallery/photo-name.webp".
     While src is "", the gallery page renders a clean editorial SVG placeholder.
  ----------------------------------------------------------------------------------- */
  gallery: [
    {
      src: "",
      visualKey: "retreat",
      alt: "Lab retreat scene placeholder",
      caption: "Annual lab retreat near Upper Lake, Bhopal."
    },
    {
      src: "",
      visualKey: "poster",
      alt: "Conference poster presentation placeholder",
      caption: "Poster presentation at an international ML conference."
    },
    {
      src: "",
      visualKey: "reading",
      alt: "Reading group session placeholder",
      caption: "Friday afternoon reinforcement learning reading group."
    },
    {
      src: "",
      visualKey: "whiteboard",
      alt: "Whiteboard brainstorming placeholder",
      caption: "Whiteboard brainstorming on safe exploration bounds."
    },
    {
      src: "",
      visualKey: "cluster",
      alt: "GPU workstation setup placeholder",
      caption: "Setting up the new multi-GPU workstation rack."
    },
    {
      src: "",
      visualKey: "defense",
      alt: "Thesis defense celebration placeholder",
      caption: "Celebrating BS-MS and PhD thesis defense milestones."
    },
    {
      src: "",
      visualKey: "workshop",
      alt: "Visiting scholar workshop placeholder",
      caption: "Workshop on sequential decision-making with visiting scholars."
    },
    {
      src: "",
      visualKey: "coffee",
      alt: "Evening campus coffee break placeholder",
      caption: "Late-evening coffee break outside the academic block."
    }
  ]
};