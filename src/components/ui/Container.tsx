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

export default function Container({ children }: ContainerProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  );
}
