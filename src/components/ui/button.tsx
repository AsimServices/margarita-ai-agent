import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
    "inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-petrol-500 disabled:pointer-events-none disabled:opacity-50",
    {
        variants: {
            variant: {
                default: "bg-gradient-to-r from-petrol-600 to-accent text-white shadow-petrol hover:-translate-y-0.5 hover:shadow-petrol-lg",
                destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                outline: "border border-petrol-600 bg-transparent text-petrol-600 hover:bg-petrol-600 hover:text-white",
                secondary: "bg-white text-petrol-600 border border-petrol-600 hover:bg-petrol-600 hover:text-white",
                ghost: "hover:bg-petrol-50 text-petrol-600",
                link: "text-petrol-600 underline-offset-4 hover:underline",
                coral: "bg-gradient-to-r from-coral-500 to-coral-200 text-white shadow-coral hover:-translate-y-0.5 hover:shadow-md",
            },
            size: {
                default: "h-10 px-4 py-2",
                sm: "h-9 rounded-md px-3",
                lg: "h-12 rounded-lg px-8",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button";
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        );
    }
);

Button.displayName = "Button";

export { Button, buttonVariants };