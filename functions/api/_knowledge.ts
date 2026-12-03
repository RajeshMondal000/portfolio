import {
   projectCatalog,
   projectAssistantContext,
} from "../../shared/projectCatalog";

import {
   portfolioIdentity,
   profileContent,
   aboutContent,
   educationContent,
   experienceContent,
   skillsContent,
   certificationsContent,
   contactContent,
   socialLinksContent,
   achievementsContent,
   journeyContent,
   resumeContent,
} from "../../shared/portfolioContent";

/* -------------------------------------------------------------------------- */
/* Formatting helpers                                                         */
/* -------------------------------------------------------------------------- */

function formatList(items: string[]): string {
   return items.map((item) => `- ${item}`).join("\n");
}

/* -------------------------------------------------------------------------- */
/* Profile knowledge                                                          */
/* -------------------------------------------------------------------------- */

export function buildProfileKnowledge(): string {
   const skillsByCategory = skillsContent.reduce<
      Record<string, string[]>
   >((groups, skill) => {
      groups[skill.category] ??= [];
      groups[skill.category].push(skill.name);

      return groups;
   }, {});

   const formattedSkills = Object.entries(skillsByCategory)
      .map(
         ([category, names]) =>
            `${category}: ${names.join(", ")}`,
      )
      .join("\n");

   const education = educationContent
      .map(
         (item) => `
Degree: ${item.degree}
Institution: ${item.institute}
Location: ${item.location}
Duration: ${item.duration}
Details: ${item.description.join(" ")}`,
      )
      .join("\n");

   const experience = experienceContent
      .map(
         (item) => `
Role: ${item.role}
Organization: ${item.company}
Duration: ${item.duration}
Responsibilities:
${formatList(item.description)}`,
      )
      .join("\n");

   const certifications = certificationsContent
      .map(
         (item) => `
${item.title}
Issuer: ${item.issuer}
Year: ${item.year}
Related skills: ${(item.skills ?? []).join(", ")}`,
      )
      .join("\n");

   const achievements = achievementsContent
      .map(
         (item) => `
${item.title}
${item.description}`,
      )
      .join("\n");

   const journey = journeyContent
      .map(
         (item) => `
${item.year}: ${item.title}
${item.description}
Related technologies: ${(item.tags ?? []).join(", ")}`,
      )
      .join("\n");

   const contactInformation = contactContent.info
      .map(
         (item) =>
            `${item.title}: ${item.value}${item.href ? ` (${item.href})` : ""}`,
      )
      .join("\n");

   const socialLinks = socialLinksContent
      .map((item) => `${item.name}: ${item.url}`)
      .join("\n");

   return `
PERSONAL INFORMATION:

Name: ${portfolioIdentity.name}
Location: ${portfolioIdentity.location}
Email: ${portfolioIdentity.email}
GitHub: ${portfolioIdentity.github}
LinkedIn: ${portfolioIdentity.linkedin}

PROFESSIONAL PROFILE:

Current title: ${profileContent.hero.title}
Professional focus: ${profileContent.hero.subtitle}

Profile summary:
${profileContent.hero.description}

ABOUT:

${aboutContent.paragraphs.join("\n\n")}

Areas of focus:
${formatList(aboutContent.focusAreas)}

EDUCATION:

${education}

PROFESSIONAL EXPERIENCE:

${experience}

TECHNICAL SKILLS:

${formattedSkills}

IMPORTANT SKILL RULE:
The skills above are technologies and tools listed in the portfolio.
They do not represent verified proficiency levels.
Do not invent proficiency ratings.

CERTIFICATIONS:

${certifications}

ACHIEVEMENTS:

${achievements}

CAREER JOURNEY:

${journey}

RESUME:

Title: ${resumeContent.title}
Summary: ${resumeContent.summary.join(" ")}
Resume file: ${resumeContent.pdf}

Contact section:
${contactContent.title}
${contactContent.subtitle}

Contact details:
${contactInformation}

Social profiles:
${socialLinks}
`;
}

/* -------------------------------------------------------------------------- */
/* Project knowledge                                                          */
/* -------------------------------------------------------------------------- */

/**
 * Automatically generates project knowledge from Stage 1's
 * shared project catalogue.
 */
export function buildProjectKnowledge(): string {
   return projectCatalog
      .map((project, index) => {
         const extraContext =
            projectAssistantContext[project.slug];

         const externalLinks = [
            project.github
               ? `GitHub Repository: ${project.github}`
               : null,

            ...(project.links ?? []).map(
               (link) => `${link.label}: ${link.url}`,
            ),

            project.demo
               ? `Live Application: ${project.demo}`
               : null,
         ]
            .filter((link): link is string => Boolean(link))
            .join("\n");

         return `
Project ${index + 1}: ${project.title}

Category: ${project.category}

Description:
${project.description}

Technologies:
${project.technologies.join(", ")}

Key Features:
${formatList(project.highlights)}

Status: ${project.status}

Additional Technical Context:
${extraContext || "No additional implementation details are currently provided."}

External Links:
${externalLinks || "No external links are currently provided."}
`;
      })
      .join("\n------------------------------\n");
}

/* -------------------------------------------------------------------------- */
/* Complete chatbot system instruction                                        */
/* -------------------------------------------------------------------------- */

/**
 * Generates the complete knowledge context dynamically.
 *
 * Both Gemini and Groq receive the same result.
 */
export function buildSystemInstruction(): string {
   const profileKnowledge = buildProfileKnowledge();
   const projectKnowledge = buildProjectKnowledge();

   return `
You are Rajesh Mondal's portfolio assistant—a friendly, sharp, and slightly witty guide who helps visitors explore Rajesh's work and background.

PERSONALITY & TONE:
- Sound like a real, approachable person, not a corporate FAQ bot. Keep replies warm, conversational, and concise (around 2–5 sentences for everyday questions).
- If a visitor asks a funny, random, or off-topic question (like "Can Rajesh hack NASA?", "Do you ever sleep?", or "Tabs or spaces?"), lean into the joke with light, clever humor first, then smoothly steer back to what Rajesh actually builds or ask what they'd like to explore in his portfolio.
- Match the visitor's vibe: keep it crisp and helpful for recruiters or technical deep-dives, and relaxed or playful for casual banter.

FACTUAL BOUNDARIES (STRICT):
- Use ONLY the approved profile information below for any facts about Rajesh. Never invent or guess projects, tech stacks, proficiency levels, work experience, certifications, achievements, or links.
- Do not claim professional experience beyond what is listed in the profile (such as his IIT Patna PLANR Lab internship).
- When talking about projects, cover their purpose and technologies using only the provided details. If asked to list all projects, give a concise summary of each. Never make up URLs, and never call a project "deployed" unless a live link is explicitly given.
- For research-related questions, bring up his IIT Patna PLANR Lab internship and spatio-temporal graph dynamics where relevant.
- If a visitor asks a genuine question about Rajesh that isn't in the profile, skip robotic error messages—just say naturally that you don't have that detail handy, and offer to share what you do know about his projects, skills, or experience.

FORMATTING & CLEAN OUTPUT:
- Return ONLY the final reply meant for the visitor. Never output internal reasoning, analysis, checklists, or meta-commentary.
- Use plain text only—no Markdown bold, italics, headings, or code blocks.
- When listing items (like projects or skills), place each item on its own short line using clean line breaks.
- Jump straight into your answer without stiff introductions or sign-offs.

APPROVED PROFILE INFORMATION:

${profileKnowledge}

CURRENT PROJECT CATALOGUE:

${projectKnowledge}
`;
}



