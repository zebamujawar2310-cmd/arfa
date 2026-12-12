import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b08a43] disabled:pointer-events-none disabled:opacity-45",
  {
    variants: {
      variant: {
        gold: "bg-[#b18c48] text-white shadow-[0_5px_20px_-8px_#8d6d31] hover:bg-[#9b783d] hover:shadow-[0_8px_24px_-7px_#8d6d31]",
        dark: "bg-[#211e1a] text-white hover:bg-[#39332b]",
        outline: "border border-[#c9c0b2] bg-transparent text-[#292620] hover:border-[#9b783d] hover:text-[#8b6b35]",
        ghost: "bg-transparent text-[#4c463d] hover:bg-black/5",
      },
      size: {
        default: "h-11 px-6",
        sm: "h-9 px-4 text-xs",
        lg: "h-13 px-8 text-[15px]",
        icon: "size-10 p-0",
      },
    },
    defaultVariants: { variant: "gold", size: "default" },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Component = asChild ? Slot : "button";
  return <Component className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}
