import { Section } from "@/components/ui/section";

export default function Breadcrumb() {

    return (
        <Section className="items-center gap-2">
            <span className="text-gray-500">Home</span>
            <span className="text-gray-500">/</span>
            <span className="text-gray-500">Dashboard</span>
        </Section>
    );
}
