import type { Ref } from "react";
import { Button } from "../../components/ui";
import { resume } from "../../data/resume";
import page from "../../assets/images/resume/resume.webp";

// The page is an image of public/resume.pdf so it displays on every phone.
// If the PDF changes, re-export the image and update these link positions (percentages).
const links = [{ "url": "mailto:rajeshmondal10102004@gmail.com", "left": 3.88, "top": 32.33, "width": 21.41, "height": 1.09 }, { "url": "https://github.com/RajeshMondal000", "left": 3.88, "top": 34.3, "width": 4.68, "height": 1.13 }, { "url": "https://www.linkedin.com/in/rajeshmondal000/", "left": 10.24, "top": 34.3, "width": 5.41, "height": 1.13 }, { "url": "https://rajesh-mondal.pages.dev/", "left": 17.33, "top": 34.3, "width": 5.57, "height": 1.13 }, { "url": "https://modelops-platform-web.rjmn.workers.dev", "left": 36.26, "top": 28.79, "width": 46.77, "height": 1.34 }, { "url": "https://multimodal-rag.pages.dev", "left": 36.26, "top": 38.65, "width": 18.5, "height": 1.32 }, { "url": "https://github.com/RajeshMondal000/Smart-Attendance-System", "left": 36.26, "top": 48.51, "width": 34.71, "height": 1.32 }, { "url": "https://github.com/RajeshMondal000/LoRA-Training-Notebook-for-Z-Image-Turbo", "left": 36.26, "top": 58.36, "width": 25.23, "height": 1.34 }, { "url": "https://movie-hunt.rjmn.workers.dev", "left": 36.26, "top": 68.22, "width": 40.3, "height": 1.32 }];

/** pageRef marks the page image, so the full-screen open/close motion can scale just the page. */
export default function ResumeViewer({ pageRef }: { pageRef?: Ref<HTMLDivElement> }) {
  return (
    <div className="mx-auto max-w-4xl">
      <div ref={pageRef} className="relative">
        <img src={page} alt="Rajesh Mondal's one-page resume. Download the PDF for a text version." width={1819} height={2573} loading="lazy" className="block h-auto w-full" />
        {links.map(({ url, ...box }) => (
          <a key={url} href={url} target="_blank" rel="noopener noreferrer" aria-label={url.replace("mailto:", "Email ")} className="absolute"
            style={{ left: `${box.left}%`, top: `${box.top}%`, width: `${box.width}%`, height: `${box.height}%` }} />
        ))}
      </div>

      <div className="resume-actions flex flex-wrap justify-center gap-3 pt-6">
        <Button href={resume.pdf} download="Rajesh-Mondal-Resume.pdf">
          Download Resume
        </Button>
        <Button href={resume.pdf} variant="secondary" newTab>
          Open in New Tab
        </Button>
      </div>
    </div>
  );
}
