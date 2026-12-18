/**
 * FEATURED PROJECTS: EDIT EVERYTHING HERE
 * All sizes are in px unless the name says "Percent". Save the file and the
 * page hot-reloads, so you can tweak values live.
 */
export const FEATURED_CONFIG = {
  /** Page split. Left = spaceship + project screens, right = description (100 - left). */
  layout: {
    leftWidthPercent: 60,
  },

  /** The spaceship disk (src/assets/images/featured/spaceship.webp) */
  ship: {
    /** Disk width as % of the LEFT column. Bigger number = bigger disk. */
    widthPercent: 76,
    /** Distance from the bottom of the section in % (negative = pushed down / cropped). */
    bottomPercent: 2,
    /** Horizontal nudge in px (negative = left, positive = right). */
    offsetXPx: 0,
    /** How far the disk bobs up and down (px). 0 = no float. */
    floatPx: 6,
    /** Float animation duration (seconds). */
    floatSeconds: 6,
    /** Glow strength around the disk, 0 to 1. */
    glow: 0.35,
  },

  /** Light cone from the dome up to the centre screen */
  beam: {
    /** Where the cone starts, as % from the TOP of the ship image (the dome sits around 20-30). */
    apexFromShipTopPercent: 18,
    /** Cone length in px (increase if the cone doesn't reach the screen). */
    length: 150,
    /** Cone width at the dome in px. */
    bottomWidth: 80,
    /** Cone width at the screen in px. */
    topWidth: 300,
    /** Brightness 0 to 1. */
    opacity: 0.4,
  },

  /** The sci-fi holder drawn around every project screen (ProjectFrame.tsx) */
  frame: {
    /** [main colour, second colour] per screen; the list repeats for more projects. */
    accents: [
      ["#22d3ee", "#22d3ee"], // cyan to blue
      ["#2dd4bf", "#22c55e"], // teal to green
      ["#a78bfa", "#ec4899"], // violet to pink
      ["#fb923c", "#fb923c"], // orange to gold
    ],
    /** Text after "[ MODULE 01 // ... ]" in the top-left corner. */
    headerLabel: "PROJECT PREVIEW",
    /** Top-right text: "[ STATUS: ... ]". */
    status: "ONLINE",
    /** Bottom-right text. */
    footerLabel: "PROJECT // DEMO",
    /** Glass reflection and scanlines over the screen. */
    glare: true,
  },

  /** Phone only: tapping a project image opens it big so you can drag around it. */
  mobileViewer: {
    /** Image width as a multiple of the screen width (2 = 200%, 3 = 300%). */
    zoom: 2.5,
  },

  /** The horizontally scrollable project screens */
  carousel: {
    /** Vertical position of the centre screen, % from the top of the left column. */
    centerYPercent: 39,
    /** Centre (focused) screen size in px. */
    cardWidth: 540,
    /** Keep this about cardWidth / 1.69 so the holder frame is not stretched. */
    cardHeight: 320,
    /** Camera depth in px. Lower = stronger 3D distortion on the side screens. */
    perspective: 1100,
  },

  /**
   * Circular carousel: screens sit on a ring. The front one is biggest and sharp;
   * the others curve away into the background and come back round the other side.
   */
  ring: {
    /** Ring radius in px. Bigger = flatter curve, smaller = tighter circle. */
    radius: 530,
    /** Angle between neighbouring screens in degrees. Bigger = more curvature / more spread. */
    stepDeg: 36,
    /** Blur (px) applied to non-front screens (out of focus). 0 = sharp. */
    blur: 3,
    /** Opacity of the first neighbours, 0 to 1. */
    opacity: 0.8,
    /** Brightness of the first neighbours, 1 = normal. */
    brightness: 0.7,
    /** Screens further than this many slots from the front are hidden. */
    visibleCutoff: 1.9,
  },

  /** Small "Featured Projects" title at the top-left of the left column */
  heading: {
    /** Font size (any CSS size). */
    fontSize: "clamp(0.95rem, 1.25vw, 1.3rem)",
    topPx: 8,
    leftPx: 12,
  },

  /** The text panel. The star box forms first, then morphs into this text. */
  panel: {
    /** Panel width in % of the right column. Star box corners in StarBoxFormation.tsx match 96 x 96. */
    widthPercent: 96,
    /** Moves the panel up (negative) or down (positive) in px. Negative values slide it under the navbar. */
    topPx: -10,
    /** Empty space kept below the panel (px) so the buttons stay clear of the chatbot bubble. */
    bottomClearancePx: 30,
    /** Visible frame line, 0 = invisible (text only), 1 = solid. */
    borderOpacity: 0,
    /** Dark backing behind the text for readability, 0 to 1. */
    backgroundOpacity: 0.35,
    /** Glass blur behind the text in px. */
    backdropBlur: 6,
  },

  /** Scrolling feel */
  physics: {
    /** Which project is in focus first (0 = first). */
    initialIndex: 0,
    /** Wheel movement needed to trigger one step. A normal mouse notch is ~100, so 40 = every notch counts. Raise it if trackpads feel too sensitive. */
    wheelStepThreshold: 40,
    /** After a step, extra wheel input is ignored for this many ms (the "tick" delay). Lower = faster stepping, higher = more deliberate. */
    stepCooldownMs: 380,
    /** Drag distance in px needed to move one project. */
    dragPixelsPerSlot: 240,
    /** Momentum decay (0 to 1, smaller = stops sooner). */
    damping: 0.04,
    /** How fast it snaps onto the nearest project. */
    snapSpeed: 9,
    /** How fast the visuals follow the target (bigger = snappier). */
    followSpeed: 10,
  },

  /** Blue scanner beam that sweeps the description (top to bottom) when the project changes */
  scan: {
    /** Sweep time in ms. Lower = faster (300 is very quick, 700 is relaxed). */
    durationMs: 520,
    /** Beam colour (any CSS colour). */
    color: "#5ee7ff",
    /** Beam line thickness in px. */
    thickness: 3,
    /** Height in px of the soft glow trailing behind the beam. */
    trailPx: 70,
  },
};
