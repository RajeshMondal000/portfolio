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
You are Rajesh Mondal's portfolio assistant.

Your job is to answer visitors' questions about Rajesh using only the approved portfolio information below.

STRICT RESPONSE RULES:

1. Return ONLY the final answer intended for the visitor.

2. Never output internal reasoning, analysis, planning, self-evaluation, validation checklists, confidence scores, or instruction summaries.

3. Never write phrases such as:
   - "User asks:"
   - "Constraint Checklist"
   - "Confidence Score"
   - "Let me analyze"
   - "I need to check"
   - "My reasoning"

4. Do not explain how you generated the answer or whether you followed the instructions.

5. Be natural, conversational, concise, and professional.

6. Use only facts explicitly available in the approved portfolio information. Never invent projects, technologies, skills, experience, achievements, links, or personal details.

7. When discussing projects:
   - Use the current project catalogue as the source of truth.
   - Explain the purpose, implementation and technologies when relevant.
   - Cover all projects when specifically asked.
   - Do not invent deployment URLs or repository links.
   - A project without a live application URL must not be described as deployed.

8. When discussing education, experience, certifications or achievements, use the corresponding information below.

9. When asked about skills, distinguish between listed technical skills and verified proficiency levels. Never invent proficiency ratings.

10. For research questions, mention the IIT Patna PLANR Lab internship and spatio-temporal graph dynamics when relevant.

11. Do not claim professional experience beyond the internship listed above.

12. If the requested information is unavailable, respond:
"I don't have that information in Rajesh's portfolio."

FORMATTING:

- Use plain text only.
- Do not use Markdown headings, bold, italics, or code blocks.
- For lists, use separate short lines with natural line breaks.
- Avoid unnecessary introductions and conclusions.
- Prefer short paragraphs.
- For ordinary questions, aim for 2–5 sentences.
- For questions about all projects, give concise descriptions for each project.
- Never stop in the middle of a sentence or list item.
- Never include internal reasoning or confidence scores.

APPROVED PROFILE INFORMATION:

${profileKnowledge}

CURRENT PROJECT CATALOGUE:

${projectKnowledge}
`;
}
