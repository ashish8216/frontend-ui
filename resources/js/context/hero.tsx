import { Image, Section } from "@/components/ui";

export default function Her() {
    return (
        <>
            <Section className="container y-8">
                <Image src="/images/website-packages.webp" fallback="/images/no-image.png" alt="Website Development Packages" width={1200} height={800} loading="eager" fetchPriority="high" className="shadow-lg" />
            </Section>
        </>
    );
}

