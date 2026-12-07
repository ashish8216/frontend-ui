import * as React from "react";
import { cn } from "@/lib/utils";

type DivProps = React.HTMLAttributes<HTMLDivElement> & {
    variant?: "default" | "card" | "container" | "flex" | "grid";
};

export function Div({ className, variant = "default", ...props }: DivProps) {
    return (
        <div
            className={cn(
                variant === "default" && "w-full",
                variant === "card" && "rounded-xl border bg-white p-5 shadow-sm",
                variant === "container" && "mx-auto w-full max-w-7xl px-4",
                variant === "flex" && "flex items-center gap-4",
                variant === "grid" && "grid grid-cols-1 gap-4 sm:grid-cols-2",
                className
            )}
            {...props}
        />
    );
}
