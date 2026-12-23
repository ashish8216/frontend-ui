import * as React from "react";
import { cn } from "@/lib/utils";

type ImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
    fallback?: string;
    figureClassName?: string;
};

type handleErrorProps = React.SyntheticEvent<HTMLImageElement>;


export function Image({ className, figureClassName, fallback = "/logo.webp", src, alt = "Image", loading = "lazy", width = 1200, height = 800, onError, ...props }: ImageProps) {
    const [imageSrc, setImageSrc] = React.useState(src || fallback);
    const [hasError, setHasError] = React.useState(false);

    React.useEffect(() => {
        setImageSrc(src || fallback);
        setHasError(false);
    }, [src, fallback]);

    const handleError = (event: handleErrorProps) => {
        onError?.(event);

        if (!hasError && fallback && imageSrc !== fallback) {
            setHasError(true);
            setImageSrc(fallback);
        }
    };

    const base = "block h-auto w-full object-cover";
    const figures = "w-full";

    return (
        <figure className={cn(figures, figureClassName)}>
            <img src={imageSrc} alt={alt} width={width} height={height} loading={loading} onError={handleError} className={cn(base, className)} {...props} />
        </figure>
    );
}
