import { faFacebookF, faLinkedin, faTiktok } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { A, Div, Image } from '@/components/ui';

export default function FooterLogo() {
    const socialLinks = [
        { name: 'Facebook', href: '#', icon: faFacebookF },
        { name: 'LinkedIn', href: '#', icon: faLinkedin },
        { name: 'TikTok', href: '#', icon: faTiktok },
    ];

    return (
        <Div className="text-center">
            <Image src="/logo.webp" alt="logo" fallback="/logo.webp" fetchPriority="high" width={200} height={80} className="mx-auto max-w-50 object-contain" />

            <Div variant="flex" className="mt-4 justify-center text-lg sm:text-2xl">
                {socialLinks.map((social) => (
                    <A key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name} className="duration-200">
                        <FontAwesomeIcon icon={social.icon} />
                    </A>
                ))}
            </Div>
        </Div>
    );
}
