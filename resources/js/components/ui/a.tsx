import * as React from "react";
import { Link } from "@inertiajs/react";
import { cn } from "@/lib/utils";

type AnchorProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    inertia?: false;
};

type InertiaAnchorProps = React.ComponentProps<typeof Link> & {
    inertia: true;
};

type AProps = AnchorProps | InertiaAnchorProps;

export function A(props: AProps) {
    const base = "font-medium transition-colors hover:text-(--gold)";

    if (props.inertia === true) {
        const { inertia, className, ...linkProps } = props;

        return (
            <Link {...linkProps} className={cn(base, className)} />
        );
    }

    const { inertia, className, ...anchorProps } = props;

    return (
        <a {...anchorProps} className={cn(base, className)} />
    );
}
