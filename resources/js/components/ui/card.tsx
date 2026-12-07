import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className, children, ...props }: CardProps) {
    return (
        <div className={cn(
            "w-full max-w-md rounded-2xl bg-white p-8 shadow-xl",
            className)} {...props} >
            {children}
        </div>
    );
}