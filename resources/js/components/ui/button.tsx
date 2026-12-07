import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "default" | "outline";
};

export function Button({ className, variant = "default", ...props }: ButtonProps) {
    return (
        <button className={cn(
            "rounded-lg px-6 py-2 font-medium transition",
            variant === "default" && "bg-green-600 text-white hover:bg-green-700",
            variant === "outline" && "border border-gray-300 bg-white hover:bg-gray-50",
            className
        )}
            {...props}
        />
    );
}
