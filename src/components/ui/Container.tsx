import type { ReactNode } from "react";

/**
 * Container keeps every section aligned
 * to the same maximum width.
 *
 * This prevents inconsistent layouts.
 */

interface ContainerProps {
  children: ReactNode;
}

export default function Container({
  children,
}: ContainerProps) {
  return (
    <div className="mx-auto max-w-7xl px-6">
      {children}
    </div>
  );
}