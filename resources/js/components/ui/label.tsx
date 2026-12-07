import * as React from "react";

export function Label(props: React.LabelHTMLAttributes<HTMLLabelElement>) {
    return (
        <label className="mb-1 block font-medium text-gray-700" {...props} />
    );
}
