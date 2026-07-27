import type { Project } from "../types";

import portfolioImage from "../assets/images/projects/portfolio.png";
import attendifyImage from "../assets/images/projects/Smart-Attendance-System.png";
import videoImage from "../assets/images/projects/video-trimmer-compressor.png";
import macroImage from "../assets/images/projects/mouse-keyboard-macro-recorder.png";

export const Projects: Project[] = [

    {
        id: 1,

        githubRepo: "Smart-Attendance-System",

        title: "Attendify: AI Smart Attendance System",

        category: "Computer Vision & AI",

        description:
            "An automated attendance tracking platform utilizing classroom video streams and deep facial recognition to eliminate manual entry and proxy attendance.",

        image: attendifyImage,

        github: "https://github.com/RajeshMondal000/Smart-Attendance-System",

        demo: "",

        technologies: [
            "Python",
            "OpenCV",
            "ArcFace",
            "Firebase",
            "Flask",
        ],

        featured: true,

        status: "Completed",

        highlights: [
            "Real-time multi-face detection & ArcFace embedding match",
            "Cloud-backed student enrollment & analytics dashboard",
            "Saves ~10 minutes per classroom session by eliminating proxies",
        ],
    },

    {
        id: 2,

        githubRepo: "video-trimmer-compressor",

        title: "FFmpeg Video Processor",

        category: "Web Application",

        description:
            "A lightweight video editing web tool for precise time-based trimming, parameter-driven compression, and real-time processing via FFmpeg.",

        image: videoImage,

        github: "https://github.com/RajeshMondal000/video-trimmer-compressor",

        demo: "",

        technologies: [
            "Python",
            "Flask",
            "FFmpeg",
            "HTML5/CSS3",
            "JavaScript",
        ],

        featured: true,

        status: "Completed",

        highlights: [
            "Time-accurate FFmpeg video trimming & clipping",
            "Custom bitrate & resolution compression engine",
            "Asynchronous file handling with clean UI feedback",
        ],
    },

    {
        id: 3,

        githubRepo: "portfolio",

        title: "Modern AI & Developer Portfolio",

        category: "Web Application",

        description:
            "A responsive, modern personal portfolio website built with React, TypeScript, and Tailwind CSS to showcase AI projects, backend architecture, and technical achievements.",

        image: portfolioImage,

        github: "https://github.com/RajeshMondal000/portfolio",

        demo: "", // Add your live deployment URL here (e.g. Cloudflare Pages / Vercel)

        technologies: [
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Web3Forms",
        ],

        featured: false,

        status: "Completed",

        highlights: [
            "Clean component-based architecture & dark theme UI design",
            "Integrated serverless contact form delivery via Web3Forms",
            "Deployed in Cloudflare pages.",
        ],
    },

    {
        id: 4,

        githubRepo: "mouse-keyboard-macro-recorder",

        title: "Macro Automation Recorder",

        category: "Desktop Engineering",

        description:
            "A lightweight desktop automation utility built to record, edit, and replay low-level mouse movements and keystrokes for workflow task automation.",

        image: macroImage,

        github: "https://github.com/RajeshMondal000/mouse-keyboard-macro-recorder",

        demo: "",

        technologies: [
            "Python",
            "PyAutoGUI",
            "Pynput",
            "Tkinter",
        ],

        featured: false,

        status: "Completed",

        highlights: [
            "Low-level hook capture for real-time mouse & keyboard event listener",
            "Configurable replay loops, playback speeds, and event sequence handling",
            "GUI control interface for scriptless desktop task automation",
        ],
    },



];