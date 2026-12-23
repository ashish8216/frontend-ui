
import type { ChangeEvent, InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "checked" | "onChange"> & {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
};

export function Checkbox({ className, checked, onCheckedChange, ...props }: CheckboxProps) {
    const onwee = (e: ChangeEvent<HTMLInputElement>) => onCheckedChange(e.target.checked);
    const base = "rounded border-gray-300 text-green-600 shadow-md";

    return (
        <input type="checkbox" checked={checked} onChange={onwee} className={cn(base, className)}{...props} />
    );
}
