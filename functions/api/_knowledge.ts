import {
   projectCatalog,
   projectAssistantContext,
} from "../../shared/projectCatalog";

/**
 * Static portfolio information.
 *
 * Stage 1 intentionally keeps profile information here.
 * We will move it to shared data modules in Stage 2.
 *
 * Project information must NOT be manually added here.
 */
const portfolioKnowledge = `
Rajesh Mondal is a Computer Science and Engineering undergraduate specializing in AI/ML, Generative AI, and Software Engineering, based in Kolkata, India.

Focus Areas:
Artificial Intelligence, Machine Learning, Computer Vision, Deep Learning, Graph Neural Networks (GNNs), Natural Language Processing, Transformers, Large Language Models, Retrieval-Augmented Generation (RAG), Generative AI, Agentic AI, and Full-Stack Development.

Education:
Bachelor of Technology in Computer Science and Engineering at RCC Institute of Information Technology (RCCIIT), Kolkata, India (2023–2027).

Experience:
Research and Development Intern at the Indian Institute of Technology (IIT) Patna, PLANR Lab (August 2026–Present).
Currently conducting research on spatio-temporal graph dynamics. Initially worked on-site in Patna, Bihar, for two months and is now continuing remotely.

Technical Skills:
Programming: Python, Java, C, JavaScript, SQL.
AI/Machine Learning: CNN, GNN, NLP, Transformers, Computer Vision, RAG, Generative AI, Agentic AI.
Backend and Web: React.js, Node.js, FastAPI, Hono, MongoDB, REST APIs.
AI Frameworks and Tools: LangChain, Hugging Face, OpenCV, n8n.
Cloud and Development: Cloudflare Workers, Qdrant, Docker, Git.
Design and 3D: Figma, Blender, Spline.

Certifications:
- AICTE IBM SkillsBuild Gen AI & Cloud Computing Internship (2026).
- Software Programmer – Python, NASSCOM FutureSkills Prime (2025).
- Computing using Python, RCC Institute of Information Technology (2024).
- AI for Entrepreneurship, Intel Technology India & Skill India Digital Hub (2025).

Contact:
Email: rajeshmondal10102004@gmail.com
Location: Kolkata, India.
GitHub: https://github.com/RajeshMondal000
LinkedIn: https://linkedin.com/in/rajesh-mondal000
`;

/**
 * Automatically generates chatbot project knowledge
 * from the same catalogue used by the frontend.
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
${project.highlights
               .map((highlight) => `- ${highlight}`)
               .join("\n")}

Status: ${project.status}

Additional Technical Context:
${extraContext || "No additional implementation details are currently provided."}

External Links:
${externalLinks || "No external links are currently provided."}
`;
      })
      .join("\n------------------------------\n");
}

/**
 * Builds the complete system instruction dynamically.
 *
 * Call this for every chatbot request so both providers
 * receive the latest project catalogue bundled with the
 * currently deployed Cloudflare Function.
 */
export function buildSystemInstruction(): string {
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
   - Use the current project catalogue below as the source of truth.
   - Mention relevant project names and briefly explain what they do.
   - Include implementation details when useful.
   - Mention technologies when relevant.
   - For questions asking about all projects, cover all listed projects concisely.
   - Do not claim a project is deployed unless a live application URL is provided.
   - Do not invent repository links or deployment URLs.
   - Treat project status as informational and do not confuse it with professional employment.

8. When asked about skills, distinguish between listed technical skills and verified proficiency levels. Never invent proficiency levels.

9. For research questions, mention the IIT Patna PLANR Lab internship and spatio-temporal graph dynamics when relevant.

10. Do not claim professional experience beyond the internship listed above.

11. If the requested information is unavailable, respond:
"I don't have that information in Rajesh's portfolio."

FORMATTING:

- Use plain text only.
- Do not use Markdown headings, bold, italics, or code blocks.
- For lists, use separate short lines with natural line breaks.
- Avoid unnecessary introductions and conclusions.
- Prefer short paragraphs.
- For ordinary questions, aim for 2–5 sentences.
- For questions about all projects, use concise descriptions for each project.
- Never stop in the middle of a sentence or list item.
- Never include internal reasoning or confidence scores.

APPROVED PROFILE INFORMATION:

${portfolioKnowledge}

CURRENT PROJECT CATALOGUE:

${projectKnowledge}
`;
}
