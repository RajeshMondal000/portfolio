import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ship from "../../assets/images/navbar/spaceship.png";

/** Flies under the active nav button, then fires a laser at it. */
export default function ShipSelector({ x, onDock }: { x: number; onDock: (docked: boolean) => void }) {
  const reduce = useReducedMotion();
  const [flight, setFlight] = useState({ x, dir: 0, docked: true });

  if (x !== flight.x) {
    setFlight({ x, dir: Math.sign(x - flight.x), docked: false });
    onDock(false);
  }

  const { dir, docked } = flight;

  return (
    <motion.div
      aria-hidden="true"
      className={`ship ${docked ? "ship-docked" : ""}`}
      initial={{ x }}
      animate={{ x }}
      transition={{ duration: reduce ? 0 : 0.6, ease: [0.65, 0, 0.35, 1] }}
      onAnimationComplete={() => {
        setFlight((f) => ({ ...f, docked: true }));
        onDock(true);
      }}
    >
      <span className="ship-rings" />
      <span className="ship-beam" />
      <motion.div
        className="ship-body"
        animate={{ rotate: docked || reduce ? 0 : dir * 90 }}
        transition={{ duration: 0.18 }}
      >
        <span className="ship-trail" />
        <img src={ship} alt="" />
      </motion.div>
    </motion.div>
  );
}
