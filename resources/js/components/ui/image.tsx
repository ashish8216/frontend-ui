
import * as React from "react";
import { cn } from "@/lib/utils";

type ImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
    fallback?: string;
};

export function Image({ className, fallback, src, alt = "", loading = "lazy", ...props }: ImageProps) {
    const [imageSrc, setImageSrc] = React.useState(src);

    React.useEffect(() => {
        setImageSrc(src);
    }, [src]);

    return (
        <img
            src={imageSrc || fallback}
            alt={alt}
            loading={loading}
            className={cn(
                "h-auto max-w-full object-cover",
                className
            )}
            onError={() => {
                if (fallback) {
                    setImageSrc(fallback);
                }
            }}
            {...props}
        />
    );
}
