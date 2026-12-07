import BottomNav from '@/components/footer/BottomNav';
import ContactInfo from '@/components/footer/ContactInfo';
import CopyRight from '@/components/footer/CopyRigth';
import FooterLogo from '@/components/footer/FooterLogo';
import QuickLinks from '@/components/footer/QuickLinks';

export default function Footer() {
    return (
        <>
            <footer className="hidden bg-gray-700 pt-12 text-white md:block">
                <div className="container">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {/* Logo + About */}
                        <FooterLogo />

                        {/* Quick Links */}
                        <QuickLinks />

                        {/* Contact */}
                        <ContactInfo />
                    </div>
                </div>

                {/* Copyright */}
                <CopyRight />
            </footer>
            <div className="mb-20 md:mb-0"></div>
            <BottomNav />
        </>
    );
}
