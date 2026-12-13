import { type ComponentPropsWithoutRef } from "react"
import type { ReactNode } from "react";
interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
  /**
   * Optional CSS class name to apply custom styles
   */
  className?: string
  /**
   * Whether to reverse the animation direction
   * @default false
   */
  reverse?: boolean
  /**
   * Whether to pause the animation on hover
   * @default false
   */
  pauseOnHover?: boolean
  /**
   * Content to be displayed in the marquee
   */
  children: ReactNode
  /**
   * Whether to animate vertically instead of horizontally
   * @default false
   */
  vertical?: boolean
  /**
   * Number of times to repeat the content
   * @default 4
   */
  repeat?: number
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ...props
}: MarqueeProps) {
  return (
    <div
      {...props}
      className={`
group
flex
flex-nowrap
items-center
shrink-0
gap-[var(--gap)]
w-max
[--duration:22s]

${vertical ? "flex-col" : "flex-row"}

${className ?? ""}
`}
    >
      {Array(repeat)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            className={`
flex
shrink-0
justify-around
gap-[var(--gap)]

${vertical ? "flex-col animate-marquee-vertical" : "flex-row animate-marquee"}

motion-reduce:[animation-play-state:paused]

${reverse ? "[animation-direction:reverse]" : ""}

${pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""}
`}
          >
            {children}
          </div>
        ))}
    </div>
  )
}
