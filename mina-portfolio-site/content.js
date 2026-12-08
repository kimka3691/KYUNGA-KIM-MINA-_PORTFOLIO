// Edit this file to update the site. Leave a link empty ("") to hide it.
const portfolio = {
  name: "Mina",
  fullName: "Mina (KyungA) Kim",
  email: "kimka7922@gmail.com",
  schoolEmail: "kimka7922@berkeley.edu",
  linkedin: "https://www.linkedin.com/in/minakim420",
  resume: "./resume.pdf",
  resumeImages: ["images/resume-1.png"],
  experience: [
    ["Research Analyst Intern", "The Brain Preservation Foundation", "Jul 2026 – Present", "Turn recent brain preservation and memory research into figures, brochures, and plain-language content. Made figures and brochures for 4 perspective articles in peer-reviewed journals."],
    ["UI/UX Front-end Intern", "Woosh", "Sep – Dec 2025", "Designed Figma prototypes and a design system, and worked with developers to turn designs into HTML/CSS components. Parts of my work were used in the live product."],
    ["Coordinator of College Events", "Ohlone College", "Dec 2023 – Jul 2025", "Ran a bi-weekly flea market, growing it to 250 vendors and 14,000 annual visitors, and designed all flyers and brochures."]
  ],
  projects: [
    {
      id: "woosh",
      layout: "feature",
      logo: "images/logo-woosh.png",
      org: "Woosh",
      title: "Designing a clearer logistics platform",
      role: "UI/UX Front-end Intern",
      period: "Sep – Dec 2025",
      category: "design",
      tags: ["Product design", "Design systems", "Figma", "HTML/CSS"],
      cover: "images/woosh-landing.png",
      coverAlt: "Woosh landing page with the headline “Designing a Logistics Platform Experience”",
      summary: "Simplified order, delivery, and communication flows for local businesses. Several of my designs were used in the live product.",
      body: [
        ["Overview", "Woosh is a logistics platform that helps local businesses manage orders, track deliveries, and talk with customers. I designed parts of the web experience to make these workflows simpler and easier to follow."],
        ["What I did", ["Built interactive Figma prototypes to make user flows and visual hierarchy clearer.", "Set up a design system with a component library, color tokens, and type styles so screens stayed consistent.", "Worked with developers to turn designs into HTML/CSS components for prototypes."]]
      ],
      gallery: [
        ["images/woosh-landing.png", "Landing page", "Clear structure and visual hierarchy so users understand the platform’s value quickly."],
        ["images/woosh-faq.png", "FAQ page and its content structure", "A collapsible layout to reduce cognitive load and make information easier to find."],
        ["images/woosh-login.png", "Login screen", "A simpler login and sign-up flow to make onboarding smoother."]
      ],
      outcome: "These decisions informed the live product, where several elements were adopted and refined by the team.",
      link: ""
    },
    {
      id: "themoa",
      layout: "phones",
      logo: "images/logo-themoa.png",
      org: "TheMoA",
      title: "A product page that tells a story",
      role: "Product Page & Branding Design · Freelance",
      period: "Apr – Aug 2026",
      category: "design",
      tags: ["Branding", "E-commerce", "Visual design"],
      cover: "images/themoa-2.png",
      coverAlt: "TheMoA product page on a phone with feature icons and lifestyle photos",
      summary: "Designed the Amazon product page for a line of precision tweezers, from features to lifestyle visuals.",
      body: [
        ["Overview", "TheMoA sells precision beauty tools, such as tweezers, on Amazon. I designed the product page content to explain each product’s features clearly and help shoppers decide with confidence."],
        ["What I did", ["Created product visuals that show key features like the precise tip, grip, and travel case.", "Organized the page so shoppers move from understanding the product to buying it.", "Kept the branding and visual hierarchy consistent across the page."]]
      ],
      gallery: [
        ["images/themoa-1.png", "Product details and sizes", "Two tweezer types, their sizes, and four core features."],
        ["images/themoa-2.png", "Lifestyle section", "Real-use photos and the collection banner close the story."]
      ],
      outcome: "I structured the page as a story: what the product is, why it works, and how it fits into daily use.",
      link: ""
    },
    {
      id: "tribe",
      layout: "stack",
      logo: "",
      logoText: "TRIBE v2",
      org: "UC Berkeley · PSYCH 115",
      title: "Can an AI brain model read emotion?",
      role: "Research project",
      period: "Oct 2026 – Present",
      category: "research",
      tags: ["Research", "Cognitive science", "Python", "MATLAB"],
      cover: "images/tribe-h1.png",
      coverAlt: "Bar chart of TRIBE v2 predicted responses to video-only and audio-only clips in four brain regions",
      summary: "Tested whether Meta’s TRIBE v2 predicts human-like brain responses to emotional faces and voices.",
      body: [
        ["Question", "TRIBE v2 is Meta’s AI model that predicts fMRI brain activity from video, audio, and text. I tested whether it can predict human-like cortical responses to emotional faces and voices."],
        ["How the question changed", "My first plan was to compare the model’s predictions with published fMRI findings. Faculty feedback pointed out that this can already be done with Neurosynth, so I designed controlled tests instead and kept Neurosynth as a validation step."],
        ["Study design", ["H1, face vs. voice: video-only vs. audio-only clips. Does the model show the expected face and voice regions?", "H2, emotion vs. sensory features: neutral vs. happy, angry, and sad clips, controlling for loudness, pitch, and facial motion.", "H3, emotional conflict: matching vs. mismatching face–voice emotions."]],
        ["Data and methods", "192 RAVDESS emotional face–voice clips from 24 actors (public data, no participants). Regions: FFC, A1, STS, and TPJ. Validation with whole-cortex analysis (FDR-corrected) and Neurosynth maps (13 comparisons, spin test). I ran the analysis in Python, checked the statistics, and made all figures in MATLAB."]
      ],
      stats: [
        ["dz = 1.30", "FFC showed a strong video preference, as expected for a face region."],
        ["54.5% vs. 13.4%", "Vertices favoring video vs. audio. A1 and STS showed no audio preference."],
        ["0.64 SD", "The happy > neutral effect in FFC stayed positive after sensory controls (95% CI [0.11, 1.17])."],
        ["ρ = −.32", "The only significant Neurosynth correlation (multisensory) went the opposite way."]
      ],
      gallery: [
        ["images/tribe-h1.png", "H1: video vs. audio by region", "FFC responded to video but almost not to audio."],
        ["images/tribe-h2.png", "H2: happy effect before and after controls", "The effect got smaller with controls but stayed above zero."]
      ],
      outcome: "TRIBE v2 may capture some face-selective patterns. However, its predictions show a strong visual bias and little evidence of multisensory integration, so they should be interpreted with caution.",
      link: "https://github.com/kimka3691/tribev2-emotion-faces-voices"
    }
  ]
};
