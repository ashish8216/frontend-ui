import * as React from "react";
import { cn } from "@/lib/utils";

type AsideProps = React.HTMLAttributes<HTMLElement> & {
    variant?: "default" | "bordered" | "card";
};

export function Aside({ className, variant = "default", ...props }: AsideProps) {
    const css = "w-full";
    const variants = {
        default: "text-gray-700",
        bordered: "border-l-4 border-green-600 pl-4",
        card: "rounded-xl border bg-white p-5 shadow-sm",
    };

    return (
        <aside className={cn(css, variants[variant], className)} {...props} />
    );
}