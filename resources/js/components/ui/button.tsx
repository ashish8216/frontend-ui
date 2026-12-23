import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "default" | "outline";
};

export function Button({ className, variant = "default", type = "button", ...props }: ButtonProps) {
    const base = "rounded-lg px-6 py-2 font-medium transition";
    const variants = {
        default: "bg-green-600 text-white hover:bg-green-700",
        outline: "border border-gray-300 bg-white hover:bg-gray-50",
    };

    return (
        <button type={type} className={cn(base, variants[variant], className)}{...props} />
    );
}