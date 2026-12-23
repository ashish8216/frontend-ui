import * as React from "react";
import { cn } from "@/lib/utils";

type DivProps = React.HTMLAttributes<HTMLDivElement> & {
    variant?: "default" | "container" | "containerfluid" | "flex" | "grid";
};

export function Div({ className, variant = "default", ...props }: DivProps) {
    const variants = {
        default: "w-full",
        container: "mx-auto w-full px-4 sm:max-w-135 md:max-w-180 lg:max-w-240 xl:max-w-285  2xl:max-w-330",
        containerfluid: "mx-auto w-full px-4",
        flex: "flex items-center gap-4",
        grid: "grid grid-cols-1 gap-4 sm:grid-cols-2",
    };

    return (
        <div className={cn(variants[variant], className)} {...props} />
    );
}