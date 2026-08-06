import DotField from "../ui/DotField";

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <DotField
        dotRadius={1.5}
        dotSpacing={24}
        bulgeStrength={45}
        glowRadius={100}
        sparkle={false}
        waveAmplitude={5}
        cursorRadius={500}
        cursorForce={0.1}
        bulgeOnly={false}
        gradientFrom="rgba(34,211,238,.30)"
        gradientTo="rgba(59,130,246,.18)"
        glowColor="#000404"
      />
    </div>
  );
}