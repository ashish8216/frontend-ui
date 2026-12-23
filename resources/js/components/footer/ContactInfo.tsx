
import { faPhone, faEnvelope, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Li, Div, A } from '@/components/ui';

export default function ContactInfo() {
    const contact = [
        { label: '+977-01-5436519', icon: faPhone, href: 'tel:+977015436519' },
        { label: 'bindabasinikrishicompany@gmail.com', icon: faEnvelope, href: 'mailto:bindabasinikrishicompany@gmail.com' },
        { label: 'Kupondole, Lalitpur, Nepal', icon: faMapMarkerAlt, href: 'https://www.google.com/maps/search/?api=1&query=Kupondole%2C+Lalitpur%2C+Nepal', external: true }
    ];

    return (
        <Div>
            <h3 className="mb-1 text-xl font-semibold text-white sm:mb-4 sm:text-2xl">
                Contact Info
            </h3>

            <ul className="space-y-3">
                {contact.map((item) => (
                    <Li
                        key={item.label}
                        className="flex items-start gap-3 text-base text-white"
                    >
                        <FontAwesomeIcon
                            icon={item.icon}
                            className="mt-1 shrink-0"
                        />

                        <A
                            href={item.href}
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noopener noreferrer' : undefined}
                            className="leading-relaxed transition-colors hover:text-amber-300"
                        >
                            {item.label}
                        </A>
                    </Li>
                ))}
            </ul>
        </Div>
    );
}
