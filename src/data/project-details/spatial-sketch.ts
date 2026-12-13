
import type { ProjectCaseStudy } from "../../types";

export const spatialSketch: ProjectCaseStudy = {
    intro:
        "Spatial Sketch is a browser-based 3D interaction studio that allows users to draw, create and manipulate objects in virtual space using camera-based hand tracking. It combines MediaPipe-based hand landmark detection with Three.js rendering to create an interactive spatial workspace.",

    problem:
        "Traditional 3D interaction typically relies on conventional input devices. This project explores how camera-based hand tracking and gesture recognition can provide a more direct way to interact with virtual objects, draw in three-dimensional space and manipulate a scene.",

    solution:
        "I developed Spatial Sketch as a browser-based application combining real-time hand tracking, gesture-driven interaction and a virtual 3D workspace. Users can select and manipulate objects, create drawings using hand gestures, import 3D models and organize their scene through an integrated scene manager.",

    features: [
        {
            title: "Real-Time Hand Tracking",
            description:
                "Uses MediaPipe Tasks Vision to detect and track hand landmarks through the camera, enabling gesture-based interaction with the virtual workspace.",
        },
        {
            title: "Gesture-Controlled Object Manipulation",
            description:
                "Allows users to grab, move, rotate and scale objects using hand gestures. Coordinated two-hand interaction supports additional transformations.",
        },
        {
            title: "Spatial Drawing",
            description:
                "Provides drawing tools including pen, line, circle, rectangle, square, triangle, ellipse, arc, polyline, spiral and eraser.",
        },
        {
            title: "3D Primitives and Model Import",
            description:
                "Supports creating cubes, spheres, cylinders, cones and toruses, along with importing GLB and self-contained GLTF models.",
        },
        {
            title: "Scene Management",
            description:
                "Provides object selection, duplication, deletion, grouping, ungrouping, locking and unlocking. Guided Snap helps connect nearby drawing endpoints.",
        },
        {
            title: "Calibration and Experimental Depth",
            description:
                "Includes monocular and palm-based calibration. Optional experimental features provide depth estimation, foreground segmentation and stereo calibration support.",
        },
    ],

    implementation: [
        {
            title: "Frontend and 3D Workspace",
            description:
                "Built the application using React and TypeScript, with Three.js managing the virtual 3D scene and object rendering.",
            bullets: [
                "React",
                "TypeScript",
                "Vite",
                "Three.js",
                "Component-based application structure",
                "Virtual 3D environment",
            ],
        },
        {
            title: "Hand Tracking and Gesture Recognition",
            description:
                "Integrated browser-based hand tracking to detect hand landmarks and use finger movements and pinch gestures for spatial interaction.",
            bullets: [
                "MediaPipe Tasks Vision",
                "Hand landmark detection",
                "Gesture-based object selection",
                "Pinch interaction",
                "Two-hand transformations",
            ],
        },
        {
            title: "Spatial Drawing and Scene Interaction",
            description:
                "Implemented drawing workflows and object manipulation within a shared three-dimensional environment.",
            bullets: [
                "2D drawing tools",
                "3D primitives",
                "Object movement and rotation",
                "Object scaling",
                "Scene grouping and management",
                "GLB and GLTF model imports",
            ],
        },
        {
            title: "Camera Calibration and Depth",
            description:
                "Developed calibration and depth-related features to improve the spatial representation of camera input. Some of these capabilities remain experimental.",
            bullets: [
                "Monocular camera calibration",
                "Palm-based calibration",
                "Experimental depth estimation",
                "Foreground segmentation",
                "Experimental stereo calibration",
                "Hugging Face Transformers.js",
                "ONNX Runtime Web",
            ],
        },
        {
            title: "Deployment",
            description:
                "Deployed the browser-based application through Cloudflare Workers, making the spatial interaction environment accessible through a web browser.",
            bullets: [
                "Cloudflare Workers",
                "Browser-based execution",
                "Camera permission integration",
            ],
        },
    ],

    outcomes: [
        "Developed a browser-based gesture-controlled 3D workspace.",
        "Implemented real-time hand tracking for virtual object interaction.",
        "Built spatial drawing tools and 3D primitive creation.",
        "Implemented coordinated two-hand object transformations.",
        "Added 3D model importing and scene management capabilities.",
        "Integrated camera calibration and optional experimental depth-related features.",
        "Deployed the application on Cloudflare Workers.",
    ],
};
