export interface SlotTransformConfig {
    /** Extra X offset in px (negative = shift left, positive = shift right) */
    x: number;
    /** Extra Y offset in px (negative = shift up, positive = shift down) */
    y: number;
    /** Absolute Z offset in px (negative = push deeper into screen, positive = pull closer) */
    z: number;
    /** Extra X-axis tilt in degrees */
    rotateX: number;
    /** Extra Y-axis tilt in degrees */
    rotateY: number;
    /** Extra Z-axis roll in degrees */
    rotateZ: number;
    /** Card scale multiplier at this slot (1 = 100%) */
    scale: number;
    /** Card opacity at this slot (0 to 1) */
    opacity: number;
}

export interface CylinderCarouselConfig {
    card: {
        /** Card width in px */
        width: number;
        /** Total card height in px (header + screenshot) */
        height: number;
        /** Top title bar height in px */
        headerHeight: number;
        /** Outer corner radius in px */
        borderRadius: number;
        /** Global card size multiplier (e.g., 1.1 = 10% larger across all slots) */
        globalScale: number;
    };

    drum: {
        /** Absolute X position of the entire rotating drum in px */
        x: number;
        /** Absolute Y position of the entire rotating drum in px */
        y: number;
        /** Absolute Z position of the cylinder axis in px (usually negative, around -radius) */
        z: number;
        /** Drum pitch angle around X-axis in degrees */
        rotateX: number;
        /** Drum yaw angle around Y-axis in degrees (positive tilts the curve toward the left) */
        rotateY: number;
        /** Drum roll angle around Z-axis in degrees */
        rotateZ: number;
    };

    cylinder: {
        /** Radius of the imaginary vertical cylinder in px (larger = wider vertical spread) */
        radius: number;
        /** Angular height of each card wrapped onto the cylinder in degrees (higher = stronger bend) */
        cardArcDeg: number;
        /** Angular distance between top (-1), middle (0), and bottom (+1) cards in degrees */
        slotAngleDeg: number;
        /** Number of horizontal mesh slices per card (14–20 gives smooth curvature) */
        strips: number;
        /** Extra leftward pull in px as cards move toward top and bottom */
        leftCurveShiftX: number;
        /** Curve steepness exponent (1 = linear, 1.45 = smooth arc) */
        leftCurveExponent: number;
        /** Visibility cutoff in slot units (1.45 keeps strictly 3 cards visible at a time) */
        visibleCutoff: number;
    };

    camera: {
        /** CSS 3D perspective in px (lower = stronger top/bottom distortion, higher = milder distortion) */
        perspective: number;
        /** Horizontal vanishing point (e.g., "55%") */
        perspectiveOriginX: string;
        /** Vertical vanishing point (e.g., "50%") */
        perspectiveOriginY: string;
    };

    /**
     * Fine-tune each of the 3 visible slots independently.
     * Values interpolate smoothly as cards rotate between Top -> Middle -> Bottom.
     */
    slots: {
        top: SlotTransformConfig;
        middle: SlotTransformConfig;
        bottom: SlotTransformConfig;
    };

    physics: {
        /** Default centered project index on initial load (0-based) */
        initialIndex: number;
        /** Mouse wheel scroll sensitivity */
        wheelSensitivity: number;
        /** Click-and-drag sensitivity (higher px = slower drag) */
        dragPixelsPerSlot: number;
        /** How fast cards follow scroll input */
        followSpeed: number;
        /** Magnetic snap speed when wheel/drag stops */
        snapSpeed: number;
        /** Momentum decay factor (smaller = stops faster) */
        damping: number;
    };

    guides: {
        /** Show subtle curved cyan rails behind the cards */
        showArcGuides: boolean;
        /** SVG path for the left curved guide rail */
        leftArcPath: string;
        /** SVG path for the right curved guide rail */
        rightArcPath: string;
    };
}

export const CYLINDER_CAROUSEL_CONFIG: CylinderCarouselConfig = {
    card: {
        width: 560,
        height: 295,
        headerHeight: 44,
        borderRadius: 12,
        globalScale: 1.4,
    },

    drum: {
        x: 12,
        y: 0,
        z: -360,
        rotateX: 0,
        rotateY: 14,
        rotateZ: 0,
    },

    cylinder: {
        radius: 360,
        cardArcDeg: 46,
        slotAngleDeg: 52,
        strips: 16,
        leftCurveShiftX: 42,
        leftCurveExponent: 1.45,
        visibleCutoff: 1.45,
    },

    camera: {
        perspective: 860,
        perspectiveOriginX: "56%",
        perspectiveOriginY: "50%",
    },

    slots: {
        top: {
            x: -10,
            y: -6,
            z: -15,
            rotateX: 4,
            rotateY: -4,
            rotateZ: -1.5,
            scale: 0.97,
            opacity: 0.84,
        },
        middle: {
            x: 8,
            y: 0,
            z: 18,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: 1.03,
            opacity: 1.0,
        },
        bottom: {
            x: -10,
            y: 6,
            z: -15,
            rotateX: -4,
            rotateY: -4,
            rotateZ: 1.5,
            scale: 0.97,
            opacity: 0.84,
        },
    },

    physics: {
        initialIndex: 1,
        wheelSensitivity: 150,
        dragPixelsPerSlot: 190,
        followSpeed: 15,
        snapSpeed: 11,
        damping: 0.04,
    },

    guides: {
        showArcGuides: true,
        leftArcPath: "M 72 14 C 10 175, 10 465, 72 626",
        rightArcPath: "M 336 14 C 358 175, 358 465, 336 626",
    },
};