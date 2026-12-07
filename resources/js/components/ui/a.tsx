
import * as React from "react";
import { Link } from "@inertiajs/react";
import { cn } from "@/lib/utils";

type AnchorProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    inertia?: false;
};

type InertiaAnchorProps = React.ComponentProps<typeof Link> & {
    inertia: true;
    className?: string;
};

type AProps = AnchorProps | InertiaAnchorProps;

export function A(props: AProps) {
    const baseClass = cn("font-medium transition-colors hover:text-(--gold)", props.className);

    if (props.inertia) {
        const { inertia, ...linkProps } = props;

        return (
            <Link {...linkProps} className={baseClass} />
        );
    }

    const { inertia, ...anchorProps } = props;

    return (
        <a {...anchorProps} className={baseClass} />
    );
}
