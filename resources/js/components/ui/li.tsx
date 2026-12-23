import * as React from "react";
import { cn } from "@/lib/utils";

type LiProps = React.LiHTMLAttributes<HTMLLIElement>;

export function Li({ className, ...props }: LiProps) {
    const base = "mb-2 text-black";

    return (
        <li className={cn(base, className)} {...props} />
    );
}
