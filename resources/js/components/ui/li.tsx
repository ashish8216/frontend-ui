
import * as React from "react";
import { cn } from "@/lib/utils";

type LiProps = React.LiHTMLAttributes<HTMLLIElement>;

export function Li({ className, ...props }: LiProps) {
    return (
        <li className={cn(
            "mb-2 text-gray-700",
            className)} {...props} />
    );
}
