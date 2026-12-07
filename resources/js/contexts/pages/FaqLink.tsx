import { useState, useRef, useEffect } from 'react';
import type { Faq as FaqType } from '@/types';

export default function FaqLink({ Faq }: { Faq: FaqType[] }) {
    const [active, setActive] = useState<number | null>(null);
    const toggle = (id: number) => setActive(active === id ? null : id);

    return (
        <section className="container py-16">
            <div className="mx-auto max-w-3xl space-y-4">
                {Faq.map((faq) => (
                    <FaqItem key={faq.id} id={faq.id} active={active} toggle={toggle} question={faq.question} answer={faq.answer} />
                ))}
            </div>
        </section>
    );
}

function FaqItem({
    id,
    active,
    toggle,
    question,
    answer,
}: {
    id: number;
    active: number | null;
    toggle: (id: number) => void;
    question: string;
    answer: string;
}) {
    const isOpen = active === id;
    const contentRef = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState<string>('0px');

    useEffect(() => {
        if (contentRef.current) {
            setHeight(isOpen ? `${contentRef.current.scrollHeight}px` : '0px');
        }
    }, [isOpen]);

    return (
        <div className="overflow-hidden rounded-xl border-gray-400 bg-white shadow-md transition-all duration-300">
            <button
                onClick={() => toggle(id)}
                className="flex w-full items-center justify-between p-5 text-left font-semibold text-gray-800 transition hover:bg-gray-50"
            >
                <span>{question}</span>

                <svg
                    className={`h-5 w-5 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            <div ref={contentRef} style={{ maxHeight: height }} className="overflow-hidden px-5 text-gray-600 transition-all duration-300">
                <p className="py-3">{answer}</p>
            </div>
        </div>
    );
}
