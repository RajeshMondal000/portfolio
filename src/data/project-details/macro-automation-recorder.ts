import macroRecorder from "../../assets/images/project-gallery/aut1.png";
import macroPlayback from "../../assets/images/project-gallery/aut2.png";
import type { ProjectCaseStudy } from "../../types";

export const macroAutomationRecorder: ProjectCaseStudy = {
  intro:
    "A Python-based Windows automation tool that records mouse and keyboard actions and replays them with configurable timing and playback speed. It includes input filtering, click-target verification, emergency abort controls and an optional graphical interface.",

  problem:
    "Repeated desktop workflows often require performing the same mouse and keyboard actions multiple times. Simple macro recorders can be unreliable when they capture excessive mouse movement, replay actions at unsuitable speeds or execute clicks when the interface has changed.",

  solution:
    "I developed a record-and-replay automation utility with timing controls and safety features. It captures mouse and keyboard events, filters unnecessary movement, stores the sequence in JSON and replays the actions with configurable speed and verification controls.",

  features: [
    {
      title: "Mouse and keyboard recording",
      description:
        "Captures user input events for later playback, including mouse movement, clicks and keyboard actions.",
    },
    {
      title: "Noise-filtered mouse movement",
      description:
        "Uses distance and interval thresholds to filter unnecessary mouse movement events.",
    },
    {
      title: "Configurable playback speed",
      description:
        "Supports speed multipliers and timing controls for adjusting how recorded actions are replayed.",
    },
    {
      title: "JSON macro storage",
      description:
        "Saves recorded macro sequences in JSON format for later reuse.",
    },
    {
      title: "Safe-click verification",
      description:
        "Captures a small snapshot around recorded click locations and checks the target before replaying the click.",
    },
    {
      title: "Replay safety controls",
      description:
        "Supports aborting playback using F8 or moving the mouse to the top-left corner.",
    },
    {
      title: "Optional graphical interface",
      description:
        "Provides a GUI mode with recording controls, countdown buffer and configurable stop hotkeys.",
    },
    {
      title: "Sensitive-key masking",
      description:
        "Offers an option to mask sensitive key combinations such as the Windows key and Alt+Tab during recording.",
    },
  ],

  implementation: [
    {
      title: "Input event capture",
      description:
        "Implemented mouse and keyboard event recording to capture the sequence of desktop interactions.",

      bullets: [
        "Mouse movement and click capture",
        "Keyboard event capture",
        "Event sequence tracking",
        "Configurable recording controls",
      ],
    },
    {
      title: "Movement filtering and timing",
      description:
        "Added filtering logic to reduce unnecessary mouse movement events while retaining the timing information required for replay.",

      bullets: [
        "Minimum movement distance threshold",
        "Minimum movement interval threshold",
        "Accurate event timing",
        "Configurable playback speed multiplier",
      ],
    },
    {
      title: "Macro persistence",
      description:
        "Uses JSON files to store recorded macro sequences so they can be loaded and replayed later.",

      bullets: [
        "JSON-based macro storage",
        "Configurable output filename",
        "Replay configuration",
        "Support for repeated playback",
      ],
    },
    {
      title: "Click verification",
      description:
        "Added a verification mechanism that compares a recorded snapshot around a click location with the current interface before executing the action.",

      bullets: [
        "Local snapshot capture around click targets",
        "Replay-time target verification",
        "Retry, skip or abort options when a target does not match",
      ],
    },
    {
      title: "GUI and safety controls",
      description:
        "Implemented optional graphical controls and emergency stop mechanisms to make automation easier to manage.",

      bullets: [
        "Optional GUI mode",
        "Recording countdown buffer",
        "Configurable stop hotkey",
        "F8 emergency abort",
        "PyAutoGUI top-left fail-safe",
        "Optional sensitive-key masking",
      ],
    },
  ],

  outcomes: [
    "Created a reusable mouse and keyboard record-and-replay utility.",
    "Added movement filtering and configurable playback timing.",
    "Implemented click-target verification to reduce accidental interactions.",
    "Added emergency abort mechanisms and optional GUI controls.",
    "Enabled persistence of recorded automation sequences through JSON files.",
  ],

  gallery: [
    {
      src: macroRecorder,
      alt: "Macro recorder graphical interface",
    },
    {
      src: macroPlayback,
      alt: "Recorded mouse and keyboard action playback",
    },
  ],
};
