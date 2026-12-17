import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as Badge } from "./Badge.vue"

// shadcn-vue "new-york-v4", aangepast: tekst minimaal 14px en één variant per paginatype.
export const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-pill border border-transparent px-3 py-0.5 text-sm font-semibold tracking-wide w-fit whitespace-nowrap shrink-0 gap-1",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "border-border bg-background text-foreground",
        beste: "bg-badge-beste text-badge-beste-foreground",
        vergelijking: "bg-badge-vergelijking text-badge-vergelijking-foreground",
        koopgids: "bg-badge-koopgids text-badge-koopgids-foreground",
        uitleg: "bg-badge-uitleg text-badge-uitleg-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)
export type BadgeVariants = VariantProps<typeof badgeVariants>
