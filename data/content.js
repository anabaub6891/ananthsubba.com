/**
 * ============================================================================
 * PERSONAL WEBSITE CONTENT — ANANTH SUBBA
 * ============================================================================
 * Edit this single file to update your bio, email, work experience, MND
 * journey milestones, voice notes, videos, journal entries, and links.
 *
 * Notes:
 * - Your uploaded Google Drive audio is saved locally at `media/welcome-audio.mp3`.
 * - Your headshot (`assets/ananth-subba.jpg`) is cropped from your uploaded
 *   portrait photo.
 * - Set `showTemplateBanner: false` once you finish any remaining edits.
 * ============================================================================
 */

window.SITE_CONTENT = {
  showTemplateBanner: false,

  meta: {
    siteTitle: "Ananth Subba — Resume, Work Experience & MND Journey",
    description:
      "Technology entrepreneur, Ex-CTO & Co-Founder of SpaceAge Labs (acquired by Gradiant). Sharing my career, resume, voice note, and journey living with Motor Neurone Disease (MND/ALS).",
  },

  profile: {
    fullName: "Ananth Subba",
    monogram: "AS",
    location: "Australia",
    roleLine: "Technology Entrepreneur · Ex-CTO · Assistive Tech Advocate",
    intro:
      "Technology entrepreneur and former CTO with 15+ years building embedded systems, wireless products, and cloud IoT platforms. Co-founded SpaceAge Labs (acquired by Gradiant in 2023). Diagnosed with MND/ALS in 2022 and quadriplegic since 2024, I continue to contribute using assistive eye-gaze technology (Tobii Dynavox).",
    statusNote: "Reach out via Email, LinkedIn, or Instagram for part-time advisory, mentoring, or MND community conversations.",
    heroImage: "assets/ananth-subba.jpg?v=2",
    heroImageAlt: "Portrait photo of Ananth Subba.",
    email: "ananth.salsg@gmail.com",
    linkedinUrl:
      "https://www.linkedin.com/in/ananth-subba-20398b4b?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    instagramUrl:
      "https://www.instagram.com/ananth.subba?cnvx=MWE3dHZic3dwbmRzbg%3D%3D&utm_source=qr",
    welcomeAudioId: "vn-welcome",
    resumePdfUrl: "",
    socials: [
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/ananth-subba-20398b4b?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      },
      {
        label: "Instagram",
        url: "https://www.instagram.com/ananth.subba?cnvx=MWE3dHZic3dwbmRzbg%3D%3D&utm_source=qr",
      },
    ],
  },

  // Simple Home Page Tab — 4 focused headings, inspired by deepakpitta.com
  homeSections: [
    {
      heading: "Key Professional Experience",
      linkTab: "experience",
      linkLabel: "View full resume →",
      points: [
        {
          lead: "Western Sydney Local Health District (WSLHD)",
          text: "Consumer Representative (Nov 2026–Present). Providing feedback on the new Rouse Hill Hospital construction project across accessibility, patient safety, and privacy.",
        },
        {
          lead: "SpaceAge Labs (acquired by Gradiant)",
          text: "Co-Founder & CTO (2016–2023). Built the remoteEye IoT/AI hardware and SaaS platform used by water utilities across Singapore, the US, and the UK; grew the engineering team from 1 to 25.",
        },
        {
          lead: "Honeywell Technologies",
          text: "Led wireless communications and global product certification for enterprise mobile printers.",
        },
        {
          lead: "NUS-ISS, Singapore",
          text: "Adjunct Faculty teaching executive courses on IoT Cybersecurity.",
        },
      ],
    },
    {
      heading: "My MND Journey",
      linkTab: "journey",
      linkLabel: "Read timeline →",
      points: [
        {
          lead: "Living with MND/ALS",
          text: "Diagnosed in 2022 and quadriplegic since 2024, based in Australia.",
        },
        {
          lead: "Working with Assistive Tech",
          text: "Using Tobii Dynavox eye-gaze technology to write, collaborate, and stay active professionally.",
        },
        {
          lead: "MND Australia — Lived Experience Network",
          text: "Volunteer (2025–Present), reviewing research papers, website modifications, and articles/blog posts.",
        },
      ],
    },
    {
      heading: "Areas of Interest",
      points: [
        {
          lead: "Assistive Technology",
          text: "Eye-gaze interfaces, accessibility, and inclusive design for real-world independence.",
        },
        {
          lead: "IoT, Embedded Systems & Cloud",
          text: "Sensor-to-cloud architectures, low-power wireless networks (LoRa, NB-IoT, LTE-M), and reliable SaaS.",
        },
        {
          lead: "IoT Security & Product Craft",
          text: "Security by design, threat modelling, and mentoring technical founders.",
        },
      ],
    },
    {
      heading: "Connect",
      linkTab: "contact",
      linkLabel: "Contact & links →",
      points: [
        {
          lead: "Part-time Advisory & Mentoring",
          text: "Open to thoughtful conversations with startups, engineers, and accessibility teams.",
        },
        {
          lead: "Get in Touch",
          text: "Message me on LinkedIn, Instagram, or email — I read every note and reply at a comfortable pace.",
        },
      ],
    },
  ],

  resumeSummary: {
    heading: "Resume & Background",
    lead:
      "Over 15 years spanning embedded systems, wireless networking, cloud infrastructure, and product design. Use Print / Save PDF for a clean single-column resume.",
    statement:
      "Technology entrepreneur and former CTO experienced in taking complex hardware and cloud SaaS platforms from concept to certification and international deployment. Patent holder, certified wireless networking & security professional, adjunct faculty at NUS Singapore, and assistive technology practitioner.",
    education: [
      {
        degree: "B.Tech / Engineering",
        institution: "SASTRA University",
        period: "Alumnus",
        notes: "Edit graduation year and major in data/content.js.",
      },
      {
        degree: "Certified Wireless Networking & Security Professional",
        institution: "Industry Certification · Patent Holder",
        period: "Credentials",
        notes: "Wireless communications, RF certification, and IoT cybersecurity.",
      },
    ],
    awards: [
      "SpaceAge Labs acquired by Gradiant (Global Water Tech) — 2023",
      "Seed Funding US$1.25M led by Silicon Solution Partners, SEEDS Capital & Planetspark — 2022",
      "Imagine H2O Water Innovation Accelerator & NUS Enterprise Incubatee",
    ],
  },

  workExperience: [
    {
      id: "role-wslhd",
      role: "Consumer Representative",
      company: "Western Sydney Local Health District (WSLHD)",
      location: "Western Sydney, NSW",
      period: "Nov 2026 – Present",
      focus: "Advisory",
      summary:
        "Contributing patient and lived-experience feedback on the new Rouse Hill Hospital construction project.",
      highlights: [
        "Providing consumer perspective on accessibility across hospital design and patient spaces.",
        "Reviewing proposals through the lens of patient safety, dignity, and privacy.",
      ],
      tags: ["Consumer Representative", "Accessibility", "Patient Safety", "Privacy", "Rouse Hill Hospital"],
    },
    {
      id: "role-mnd-au",
      role: "Lived Experience Network Volunteer",
      company: "MND Australia",
      location: "Australia",
      period: "2025 – Present",
      focus: "Advisory",
      summary:
        "Supporting MND Australia's Lived Experience Network by bringing firsthand perspective to research, communications, and digital updates.",
      highlights: [
        "Reviewing research papers from a lived-experience perspective.",
        "Providing feedback on website modifications, accessibility, and articles/blog posts.",
      ],
      tags: ["MND Australia", "Lived Experience", "Research Review", "Website Accessibility"],
    },
    {
      id: "role-1",
      role: "Co-Founder & Chief Technology Officer (CTO)",
      company: "SpaceAge Labs (acquired by Gradiant)",
      location: "Singapore & Australia",
      period: "2016 – 2023",
      focus: "Leadership",
      summary:
        "Co-founded SpaceAge Labs with Deepak Pitta, Leela Krishna, and Sashikumar Y. Architected the remoteEye IoT/AI hardware and SaaS cloud platform deployed across water, urban greenery, and facilities sectors.",
      highlights: [
        "Grew the engineering team from 1 to 25 across hardware, firmware, and cloud software.",
        "Directed 3 embedded product designs from concept through global certification to nationwide deployment.",
        "Scaled cloud SaaS IoT platform adopted by water utilities across Singapore, the US, and the UK.",
        "Supported international pilots in Australia and the US through to acquisition by Gradiant in 2023.",
      ],
      tags: ["CTO", "Embedded Systems", "IoT Cloud", "Water Tech", "Team Scaling"],
      voiceNoteId: "vn-welcome",
    },
    {
      id: "role-2",
      role: "Adjunct Faculty — IoT Cybersecurity",
      company: "National University of Singapore (NUS-ISS)",
      location: "Singapore",
      period: "Executive Education",
      focus: "Advisory",
      summary:
        "Taught executive courses at the Institute of Systems Science on IoT cybersecurity, threat modelling, and security-by-design across device, network, and cloud layers.",
      highlights: [
        "Delivered practical workshops applying real-world industrial IoT threat modelling.",
        "Spoke on Securing Smart Nation infrastructure from edge sensor to cloud API.",
      ],
      tags: ["Teaching", "IoT Security", "Threat Modelling"],
    },
    {
      id: "role-3",
      role: "Wireless Communications & Certification Lead",
      company: "Honeywell Technologies",
      location: "Singapore / Regional",
      period: "Prior Experience",
      focus: "Engineering",
      summary:
        "Led wireless communications engineering and international certification processes for enterprise mobile printers.",
      highlights: [
        "Managed hardware wireless integration, testing, and regulatory compliance for mobile printer lines.",
        "Built 9+ years of deep foundation in enterprise wireless hardware and software platforms prior to founding SpaceAge Labs.",
      ],
      tags: ["Wireless", "Hardware Certification", "Enterprise Products"],
    },
  ],

  skills: [
    {
      category: "Engineering & Architecture",
      items: [
        "Embedded Systems & Firmware",
        "Cloud IoT & SaaS Platforms",
        "Low-Power Wireless (LoRa, NB-IoT, LTE-M, Sigfox)",
        "IoT Security by Design",
        "Hardware Certification & Compliance",
      ],
    },
    {
      category: "Leadership & Product",
      items: [
        "0-to-1 Technical Founding (CTO)",
        "Scaling Hardware/Software Teams (1 → 25)",
        "Utility & Enterprise Deployments",
        "Executive Teaching & Mentoring",
        "Technical Advisory",
      ],
    },
    {
      category: "Accessibility & Practice",
      items: [
        "Tobii Dynavox Eye-Gaze Workflows",
        "Assistive Technology Advocacy",
        "Asynchronous Collaboration",
        "Accessible Digital Design",
        "Clear Written Storytelling",
      ],
    },
  ],

  // Real uploaded audio from Google Drive saved locally at media/welcome-audio.mp3
  voiceNotes: [
    {
      id: "vn-welcome",
      title: "Personal Audio Message",
      date: "Uploaded Audio",
      duration: "1:21",
      durationSeconds: 81,
      category: "Welcome",
      summary: "My uploaded personal audio note — listen directly using the player below.",
      audioUrl: "media/welcome-audio.mp3",
      driveSourceUrl:
        "https://drive.google.com/file/d/1rnIIU95JLPuquxK4YdcWPvkF9k4qbRDV/view?usp=drivesdk",
      transcript:
        "Add a written transcript of your uploaded audio here in data/content.js for readers who prefer text or captions.",
    },
  ],

  videos: [
    {
      id: "vid-story",
      title: "Living & Working with MND Using Assistive Tech",
      date: "Sample Slot",
      duration: "Add video",
      category: "MND Journey",
      description:
        "Space for a short personal video or screen recording sharing your daily workflow with Tobii Dynavox and life with MND.",
      poster: "assets/video-poster-story.jpg",
      posterAlt: "Warm oak table with a matte-black microphone and linen journal in soft window light.",
      videoUrl: "",
      captionsUrl: "",
      youtubeUrl: "",
      vimeoUrl: "",
      transcript:
        "Drop an MP4 file into media/ or paste a YouTube or Vimeo link inside data/content.js under videos.",
    },
    {
      id: "vid-work",
      title: "IoT Security by Design — Talk / Archive",
      date: "Sample Slot",
      duration: "Add video",
      category: "Career",
      description:
        "Optional archive slot for past speaking sessions, interviews, or SpaceAge Labs demos.",
      poster: "assets/video-poster-work.jpg",
      posterAlt: "Minimalist sunlit studio room with a stone table and warm timber chairs.",
      videoUrl: "",
      captionsUrl: "",
      youtubeUrl: "",
      vimeoUrl: "",
      transcript:
        "Paste any YouTube or Vimeo talk URL inside data/content.js under videos to embed it cleanly here.",
    },
  ],

  mndJourney: {
    heading: "My MND Journey",
    lead:
      "Motor Neurone Disease (MND/ALS) has changed how I move and speak, not my curiosity or desire to contribute. Here is a simple timeline of my journey.",
    bannerImage: "assets/journey-horizon.jpg",
    bannerAlt:
      "Weathered timber boardwalk winding through coastal grasses and eucalyptus trees toward a calm ocean sunrise.",
    bannerCaption: "Quiet steps forward — replace with your own photograph anytime in data/content.js.",
    pullQuote:
      "“With assistive technology and the right people around you, it is still possible to think, build, advocate, and stay connected.”",
    milestones: [
      {
        date: "2022",
        title: "Diagnosed with MND/ALS",
        category: "Diagnosis",
        body:
          "Received my MND/ALS diagnosis while building SpaceAge Labs and supporting international deployments across Australia, Singapore, and beyond.",
      },
      {
        date: "2023",
        title: "SpaceAge Labs acquired by Gradiant",
        category: "Milestone",
        body:
          "Completed the acquisition of SpaceAge Labs by global water-tech leader Gradiant — a proud milestone built alongside an extraordinary founding and engineering team.",
      },
      {
        date: "2024",
        title: "Quadriplegic & transitioning to eye-gaze technology",
        category: "Adaptation",
        body:
          "Adapted to working and communicating full-time using Tobii Dynavox assistive eye-gaze technology, proving accessible tools unlock genuine independence.",
        voiceNoteId: "vn-welcome",
      },
      {
        date: "2025 – Present",
        title: "Volunteer, MND Australia Lived Experience Network",
        category: "Advocacy",
        body:
          "Contributing lived experience for the past year by reviewing research papers, website modifications, and articles/blog posts.",
      },
      {
        date: "Nov 2026 – Present",
        title: "Consumer Representative, Western Sydney Local Health District (WSLHD)",
        category: "Now",
        body:
          "Providing feedback on the new Rouse Hill Hospital construction project, focusing on accessibility, patient safety, and privacy.",
      },
    ],
  },

  journal: [
    {
      id: "j-1",
      date: "December 2026",
      category: "MND Journey",
      readTime: "2 min read",
      title: "Why I put my career, voice, and MND story in one simple place",
      excerpt:
        "A quiet, uncluttered home designed to be easy to read, easy to listen to, and effortless to navigate with eye-gaze or keyboard.",
      content: [
        "I wanted one simple, calm home on the web — inspired by my co-founder Deepak Pitta's site — where anyone can understand my background, hear my audio message, and follow my MND journey without clutter.",
        "Every button and reading option is built with accessibility in mind, including larger target sizes and high-contrast reading modes suitable for assistive technologies like Tobii Dynavox.",
      ],
      voiceNoteId: "vn-welcome",
    },
    {
      id: "j-2",
      date: "Add update",
      category: "Assistive Tech",
      readTime: "Editable",
      title: "Working with Tobii Dynavox eye-gaze technology",
      excerpt:
        "Share your thoughts, setup tips, and lessons learned using eye-gaze tools day to day (edit in data/content.js).",
      content: [
        "Replace this sample reflection inside data/content.js whenever you'd like to share tips, wins, or reflections on assistive technology.",
      ],
    },
  ],

  advocacy: {
    heading: "Advocacy & How to Help",
    lead:
      "Awareness, practical equipment access, and research funding make a tangible difference for families living with MND.",
    fundraiser: {
      eyebrow: "Personal Fundraiser (Editable Link)",
      title: "Supporting MND Research & Assistive Care",
      description:
        "Add your personal fundraising page here, or direct visitors to trusted MND organisations supporting research and patient care across Australia.",
      ctaLabel: "Visit MND Australia",
      url: "https://www.mndaustralia.org.au/",
      note: "Update this URL in data/content.js if you have a personal campaign link.",
    },
    organisations: [
      {
        name: "MND Australia",
        region: "National",
        description:
          "National advocacy, trusted information, state association care services, and research funding for people living with MND.",
        url: "https://www.mndaustralia.org.au/",
      },
      {
        name: "FightMND",
        region: "Australia",
        description:
          "Dedicated to funding world-class medical research into effective treatments and ultimately a cure for Motor Neurone Disease.",
        url: "https://fightmnd.org.au/",
      },
      {
        name: "International Alliance of ALS/MND Associations",
        region: "Global",
        description:
          "Connecting patients, carers, and associations worldwide to share support, rights advocacy, and scientific progress.",
        url: "https://www.als-mnd.org/",
      },
    ],
  },

  contact: {
    heading: "Connect",
    lead:
      "Open to part-time advisory conversations, mentoring founders, assistive-technology collaborations, and connecting with the MND community.",
    responseNote: "I read every message and reply at a comfortable pace.",
  },

  footerNote:
    "Built simply for readability, voice, and accessibility — including eye-gaze and keyboard navigation.",
};
