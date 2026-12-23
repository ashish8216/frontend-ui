import * as React from "react";
import { cn } from "@/lib/utils";
import { Div } from "@/components/ui/div";

type TableProps = React.TableHTMLAttributes<HTMLTableElement>;
type TableHeaderProps = React.HTMLAttributes<HTMLTableSectionElement>;
type TableBodyProps = React.HTMLAttributes<HTMLTableSectionElement>;
type TableRowProps = React.HTMLAttributes<HTMLTableRowElement>;
type TableHeadProps = React.ThHTMLAttributes<HTMLTableCellElement>;
type TableCellProps = React.TdHTMLAttributes<HTMLTableCellElement>;

export function Table({ className, ...props }: TableProps) {
    const base = "w-full border-collapse text-sm";

    return (
        <Div variant="default" className="overflow-x-auto">
            <table className={cn(base, className)} {...props} />
        </Div>
    );
}

export function TableHeader({ className, ...props }: TableHeaderProps) {
    const base = "bg-gray-50";

    return (
        <thead className={cn(base, className)} {...props} />
    );
}

export function TableBody({ className, ...props }: TableBodyProps) {
    const base = "divide-y divide-gray-200";

    return (
        <tbody className={cn(base, className)} {...props} />
    );
}

export function TableRow({ className, ...props }: TableRowProps) {
    const base = "border-b border-gray-200 transition-colors hover:bg-gray-50";

    return (
        <tr className={cn(base, className)} {...props} />
    );
}

export function TableHead({ className, ...props }: TableHeadProps) {
    const base = "px-4 py-3 text-left font-semibold text-gray-700";

    return (
        <th className={cn(base, className)} {...props} />
    );
}

export function TableCell({ className, ...props }: TableCellProps) {
    const base = "px-4 py-3 text-gray-600";

    return (
        <td className={cn(base, className)} {...props} />
    );
}
