
import * as React from "react";
import { cn } from "@/lib/utils";

type AsideProps = React.HTMLAttributes<HTMLElement> & {
    variant?: "default" | "bordered" | "card";
};

export function Aside({ className, variant = "default", ...props }: AsideProps) {
    return (
        <aside
            className={cn(
                "w-full",
                variant === "default" && "text-gray-700",
                variant === "bordered" && "border-l-4 border-green-600 pl-4",
                variant === "card" && "rounded-xl border bg-white p-5 shadow-sm",
                className
            )}
            {...props}
        />
    );
}
