/**
 * ORBITAL PROJECTS - TUNING PANEL
 * Change a number, save, and the page reloads. Everything about alignment lives here.
 */
export const ORBIT = {
  ship: {
    /** 1 = fills the section height. 1.2 = 20% bigger (may crop at the edges). */
    scale: 1.1,
  },

  cards: {
    /** Centre of the card zone as a fraction of the SHIP image (0 = left edge, 1 = right edge / top to bottom). */
    centerX: 0.50, //  <- move cards left (smaller) / right (bigger)
    centerY: 0.48, //  <- move cards up (smaller) / down (bigger)
    /** Card width as a fraction of the ship width (desktop / phone). */
    width: 0.58,
    mobileWidth: 0.5,
    /** Card width / height. */
    aspect: 1.65,
    /** Tilt of the card cylinder in degrees. Negative: left side goes back, right side comes forward. 0 = no tilt. */
    tiltDeg: -25,
    /**
     * Angle between neighbouring cards in degrees.
     * null = spread evenly around the whole cylinder (360 / number of cards) - no big gap between first and last.
     * Or type a number, e.g. 60. (Smaller = closer together.)
     */
    spacingDeg: null as number | null,
    /** Cylinder radius = card height x this. Bigger = flatter cylinder, smaller = rounder. */
    radiusFactor: 1.3,
    /** Number of horizontal strips each card is cut into (more = smoother bend). */
    strips: 14,
    /** 3D perspective strength in px (smaller = stronger perspective). */
    perspective: 1400,
  },

  selected: {
    /** Ship position when a project is open: % of the ship's own width. Negative = left. */
    shipShiftX: -25,
    /** Ship size when a project is open (1 = normal). */
    shipScale: 0.6,
    /** What the clicked card does: "fade" = stays on the ship and fades out, "lens" = shrinks into the ship's lens. */
    cardBehavior: "fade" as "fade" | "lens",
    /** Only for "lens": card scale inside the lens. */
    lensScale: 0.3,
  },
};
