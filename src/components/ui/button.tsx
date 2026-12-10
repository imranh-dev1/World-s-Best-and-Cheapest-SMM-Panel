import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        // Layers (upor theke niche): semi-transparent gradient -> noise image -> solid gradient
        // Prothom layer er alpha (0.8) barale noise kombe, komale noise bartbe
        default:
          "bg-clip-padding border font-geist text-md border-[#FE6511]/50 bg-[linear-gradient(to_bottom,rgba(255,138,61,0.8),rgba(254,101,17,0.8)),url('/images/button-primary-bg.png'),linear-gradient(to_bottom,#FF8A3D,#FE6511)] bg-cover bg-center text-white shadow-[0px_4px_4px_#FF8A3D29,0px_24.72px_32.26px_#FF8A3D33,inset_0px_1px_4px_2px_#FFEDDB,inset_0px_1px_16px_2px_#FFEDDB] hover:brightness-105",

        outline:
          "bg-clip-padding border-border font-geist text-md bg-background shadow-xs hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",

        secondary:
          "border border-transparent font-geist text-white [background:linear-gradient(rgba(22,22,22,0.85),rgba(22,22,22,0.85))_padding-box,url('/images/button-secondary-bg.png')_center/auto_padding-box,linear-gradient(#161616,#161616)_padding-box,linear-gradient(152.14deg,rgba(253,245,166,0.7)_9.96%,rgba(255,138,61,0.7)_100%)_border-box] [background-origin:border-box] [background-clip:padding-box,padding-box,padding-box,border-box] hover:brightness-125",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-clip-padding bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-14 gap-2 rounded-xl px-6 in-data-[slot=button-group]:rounded-xl",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),8px)] px-2 text-xs",
        sm: "h-8 gap-1 rounded-[min(var(--radius-md),10px)] px-2.5",
        lg: "h-10 gap-1.5 px-2.5",
        icon: "size-9",
        "icon-xs": "size-6",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
