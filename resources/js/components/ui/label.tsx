import * as React from "react";
import { cn } from "@/lib/utils";

type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

export function Label({ className, ...props }: LabelProps) {
    const base = "mb-1 block font-medium text-gray-700";

    return (
        <label className={cn(base, className)} {...props} />
    );
}
