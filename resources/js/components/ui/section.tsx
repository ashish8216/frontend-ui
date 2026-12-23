import * as React from "react";
import { cn } from "@/lib/utils";

type SectionProps = React.HTMLAttributes<HTMLElement> & {
    variant?: "container" | "containerfluid";
};

export function Section({ className, variant = "container", ...props }: SectionProps) {
    const base = "w-full py-6";
    const variants = {
        container: "mx-auto w-full px-4 sm:max-w-135 md:max-w-180 lg:max-w-240 xl:max-w-285 2xl:max-w-330",
        containerfluid: "mx-auto w-full px-4",
    };

    return (
        <section className={cn(base, variants[variant], className)} {...props} />
    );
}
