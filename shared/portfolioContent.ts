/**
 * Shared portfolio content.
 *
 * This file contains framework-independent information used by:
 * 1. The React portfolio frontend
 * 2. The Cloudflare Pages chatbot Function
 *
 * Keep images, React components and icon imports outside this file.
 */

/* -------------------------------------------------------------------------- */
/* Identity                                                                    */
/* -------------------------------------------------------------------------- */

export const portfolioIdentity = {
    name: "Rajesh Mondal",
    location: "Kolkata, India",
    email: "rajeshmondal10102004@gmail.com",
    github: "https://github.com/RajeshMondal000",
    linkedin: "https://www.linkedin.com/in/rajesh-mondal000/",
};

/* -------------------------------------------------------------------------- */
/* Profile                                                                     */
/* -------------------------------------------------------------------------- */

export const profileContent = {
    hero: {
        greeting: "Hi, I'm",
        name: portfolioIdentity.name,
        title: "AI/ML Engineer",
        subtitle: "Generative AI • Full Stack Developer",
        description:
            "I build intelligent applications spanning computer vision, deep learning, LLM-powered systems, and scalable backend infrastructure. Currently researching spatio-temporal graph dynamics at IIT Patna's PLANR Lab.",
    },

    contact: {
        email: portfolioIdentity.email,
        location: portfolioIdentity.location,
    },

    buttons: {
        projects: {
            text: "View Projects",
            link: "/projects",
        },
        resume: {
            text: "Download Resume",
            link: "/resume.pdf",
        },
    },

    stats: [
        {
            label: "Projects",
            value: "10+",
        },
        {
            label: "Hackathons",
            value: "5+",
        },
        {
            label: "Certifications",
            value: "3",
        },
    ],
};

/* -------------------------------------------------------------------------- */
/* About                                                                       */
/* -------------------------------------------------------------------------- */

export const aboutContent = {
    title: "About Me",

    paragraphs: [
        "I am a 4th-year Computer Science student at RCC Institute of Information Technology, focused on AI/ML, backend engineering, and frontend experiences that feel polished and useful. Currently working as a Research and Development Intern (remote) at IIT Patna, exploring spatio-temporal graph dynamics.",

        "My work centers on practical AI systems: computer vision pipelines, Retrieval-Augmented Generation workflows, REST APIs, and products that turn raw models into reliable user experiences.",

        "I also like blending technical problem-solving with creative 3D design in tools like Blender and Spline, which helps me build interfaces that feel more immersive and memorable.",
    ],

    focusAreas: [
        "AI/ML systems with computer vision, transformers, and RAG",
        "Backend development with FastAPI, Node.js, Express.js, and MongoDB",
        "Creative product design with Figma, Blender, and Spline",
    ],
};

/* -------------------------------------------------------------------------- */
/* Education                                                                   */
/* -------------------------------------------------------------------------- */

export const educationContent = [
    {
        degree:
            "Bachelor of Technology in Computer Science and Engineering",

        institute:
            "RCC Institute of Information Technology",

        location: "Kolkata, India",

        duration: "2023 – 2027",

        description: [
            "Specializing in Artificial Intelligence, Machine Learning, Full Stack Development, and Software Engineering.",
        ],
    },
];

/* -------------------------------------------------------------------------- */
/* Experience                                                                  */
/* -------------------------------------------------------------------------- */

export const experienceContent = [
    {
        role: "Research and Development Intern",

        company:
            "Indian Institute of Technology (IIT) Patna — PLANR Lab",

        duration: "Aug 2026 – Present",

        description: [
            "Conducting research on spatio-temporal graph dynamics at the PLANR Lab, IIT Patna.",

            "Collaborating with a team of researchers to investigate research challenges, analyze complex problems, and explore effective solutions through computational and data-driven approaches.",

            "Initially worked on-site in Patna, Bihar, for two months; currently continuing the internship remotely.",
        ],
    },

    {
        role: "Open Source & Personal Projects",

        company: "Self Learning",

        duration: "2023 – Present",

        description: [
            "Building AI applications using Computer Vision, Deep Learning, Retrieval-Augmented Generation (RAG), and Full Stack technologies.",

            "Developing production-ready projects while learning cloud deployment, Docker, and modern web development.",
        ],
    },
];

/* -------------------------------------------------------------------------- */
/* Skills                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * React icons are attached later in src/data/skills.ts.
 * Only skill names and categories belong here.
 */
export const skillsContent = [
    // AI & Machine Learning
    {
        name: "Python",
        category: "AI / Machine Learning",
    },
    {
        name: "PyTorch",
        category: "AI / Machine Learning",
    },
    {
        name: "OpenCV",
        category: "AI / Machine Learning",
    },
    {
        name: "LangChain",
        category: "AI / Machine Learning",
    },
    {
        name: "Hugging Face",
        category: "AI / Machine Learning",
    },

    // Backend & Web Engineering
    {
        name: "FastAPI",
        category: "Backend & Web",
    },
    {
        name: "Node.js",
        category: "Backend & Web",
    },
    {
        name: "Express.js",
        category: "Backend & Web",
    },
    {
        name: "React",
        category: "Backend & Web",
    },
    {
        name: "JavaScript",
        category: "Backend & Web",
    },

    // Databases & Cloud
    {
        name: "MongoDB",
        category: "Databases & Tools",
    },
    {
        name: "Supabase",
        category: "Databases & Tools",
    },

    // DevOps & Tools
    {
        name: "Docker",
        category: "Databases & Tools",
    },
    {
        name: "Git",
        category: "Databases & Tools",
    },
    {
        name: "Blender",
        category: "Creative Tech & 3D",
    },
];

/* -------------------------------------------------------------------------- */
/* Certifications                                                             */
/* -------------------------------------------------------------------------- */

/**
 * Certificate images are attached in src/data/certifications.ts.
 */
export const certificationsContent = [
    {
        id: 1,
        title: "AICTE IBM SkillsBuild Gen AI & Cloud Computing Internship",
        issuer: "IBM SkillsBuild & AICTE",
        year: "2026",
        credentialUrl: "",
        skills: [
            "Generative AI",
            "Cloud Computing",
            "IBM SkillsBuild",
            "AICTE",
        ],
    },

    {
        id: 2,
        title: "Software Programmer – Python",
        issuer: "NASSCOM FutureSkills Prime",
        year: "2025",
        credentialUrl: "",
        skills: [
            "Python",
            "Programming",
            "Software Development",
        ],
    },

    {
        id: 3,
        title: "Computing using Python",
        issuer: "RCC Institute of Information Technology (MeitY)",
        year: "2024",
        credentialUrl: "",
        skills: [
            "Python",
            "Programming",
            "Problem Solving",
        ],
    },

    {
        id: 4,
        title: "AI for Entrepreneurship",
        issuer: "Intel Technology India & Skill India Digital Hub",
        year: "2025",
        credentialUrl: "",
        skills: [
            "Artificial Intelligence",
            "Innovation",
            "Entrepreneurship",
        ],
    },

    {
        id: 5,
        title: "Internal Smart India Hackathon 2024",
        issuer: "RCC Institute of Information Technology",
        year: "2024",
        credentialUrl: "",
        skills: [
            "Hackathon",
            "Problem Solving",
            "Teamwork",
            "Innovation",
        ],
    },

    {
        id: 6,
        title: "Smart India Hackathon Participation",
        issuer: "Institution's Innovation Council, RCCIIT",
        year: "2025",
        credentialUrl: "",
        skills: [
            "Hackathon",
            "Innovation",
            "Team Collaboration",
        ],
    },
];

/* -------------------------------------------------------------------------- */
/* Contact                                                                     */
/* -------------------------------------------------------------------------- */

export const contactContent = {
    title: "Let's Work Together",

    subtitle:
        "I'm always interested in discussing AI, Full Stack Development, internships, collaborations, and exciting new opportunities.",

    info: [
        {
            title: "Email",
            value: portfolioIdentity.email,
            href: `gmail:${portfolioIdentity.email}`,
        },

        {
            title: "LinkedIn",
            value: "rajesh-mondal000",
            href: "https://www.linkedin.com/in/rajesh-mondal000",
        },

        {
            title: "Location",
            value: portfolioIdentity.location,
        },
    ],
};

/* -------------------------------------------------------------------------- */
/* Social links                                                                */
/* -------------------------------------------------------------------------- */

/**
 * Social icons are attached in src/data/social.ts.
 */
export const socialLinksContent = [
    {
        name: "GitHub",
        url: portfolioIdentity.github,
    },

    {
        name: "LinkedIn",
        url: portfolioIdentity.linkedin,
    },

    {
        name: "Email",
        url: `mailto:${portfolioIdentity.email}`,
    },
];

/* -------------------------------------------------------------------------- */
/* Achievements                                                                */
/* -------------------------------------------------------------------------- */

export const achievementsContent = [
    {
        title: "Research & Development Intern at IIT Patna",

        description:
            "Conducting research on spatio-temporal graph dynamics at the PLANR Lab, IIT Patna.",
    },

    {
        title: "AIgnite 2025",

        description:
            "Top 10 among 500 participants for Heritage 3D: GenAI-Powered Cultural Preservation.",
    },

    {
        title: "Smart India Hackathon",

        description:
            "Twice selected at the institutional level.",
    },
];

/* -------------------------------------------------------------------------- */
/* Career journey                                                              */
/* -------------------------------------------------------------------------- */

export const journeyContent = [
    {
        year: "2023",

        title: "Started B.Tech & Core Design Fundamentals",

        description:
            "Began Computer Science & Engineering degree at RCCIIT. Explored web development fundamentals and learned Figma for UI/UX prototyping and Blender for 3D modeling.",

        tags: [
            "Java",
            "HTML/CSS",
            "Figma",
            "Blender",
        ],
    },

    {
        year: "2024",

        title: "Computer Vision Systems & SIH Recognition",

        description:
            "Built Attendify, a real-time smart attendance system using OpenCV and ArcFace to automate classroom tracking. Nominated as an institutional candidate for the Smart India Hackathon.",

        tags: [
            "Python",
            "OpenCV",
            "ArcFace",
            "Firebase",
        ],
    },

    {
        year: "2025",

        title: "Full-Stack AI Products & Cloud Deployment",

        description:
            "Fine-tuned custom vision models for pothole detection and crop disease identification. Competed in multiple hackathons, built specialized AI pipelines and end-to-end full-stack AI applications, and explored Docker-based containerization and cloud deployment.",

        tags: [
            "PyTorch",
            "YOLOv8",
            "FastAPI",
            "React",
            "Docker",
            "Hugging Face",
        ],
    },

    {
        year: "2026",

        title: "Research & Development at IIT Patna",

        description:
            "Joined the PLANR Lab at IIT Patna as a Research and Development Intern, conducting research on spatio-temporal graph dynamics. Analyzing complex problems, and developing effective solutions through computational and data-driven approaches.",

        tags: [
            "Research",
            "Spatio-Temporal Graphs",
            "Deep Learning",
            "AI/ML",
        ],
    },
];

/* -------------------------------------------------------------------------- */
/* Resume                                                                      */
/* -------------------------------------------------------------------------- */

export const resumeContent = {
    title: "Resume & Professional Overview",

    subtitle:
        "A summary of my education, technical expertise, certifications, achievements, and project experience.",

    pdf: "/resume.pdf",

    summary: [
        "Computer Science undergrad specializing in AI/ML engineering and scalable full-stack development. Experienced in architecting Retrieval-Augmented Generation (RAG) pipelines, computer vision models, and production-ready REST APIs. Passionate about transforming complex backend logic into seamless, intuitive user experiences.",
    ],

    stats: [
        {
            label: "Projects",
            value: "10+",
        },
        {
            label: "Certifications",
            value: "6+",
        },
        {
            label: "Hackathons",
            value: "15+",
        },
        {
            label: "Tech Stack",
            value: "20+",
        },
    ],
};
