import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#f47c20] text-white",
        hot: "bg-red-500 text-white",
        premium: "bg-yellow-500 text-white",
        new: "bg-green-500 text-white",
        urgent: "bg-red-600 text-white animate-pulse",
        overseas: "bg-blue-500 text-white",
        govt: "bg-indigo-600 text-white",
        outline: "border border-gray-300 text-gray-700",
        deadline: "bg-orange-100 text-orange-800 border border-orange-200",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
