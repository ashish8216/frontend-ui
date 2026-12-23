import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";
import { Div } from "./div";

type CardProps = HTMLAttributes<HTMLDivElement> & {
    variant?: "default" | "bordered" | "outline";
};

export function Card({ className, children, variant = "default", ...props }: CardProps) {
    const base = "max-w-md rounded-2xl p-8";
    const variants = {
        default: "bg-white shadow-xl",
        bordered: "border border-gray-200 bg-white shadow-sm",
        outline: "border border-gray-300 bg-transparent",
    };

    return (
        <Div variant="default" className={cn(base, variants[variant], className)}{...props} >
            {children}
        </Div>
    );
}