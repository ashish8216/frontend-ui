import ContactInfo from '@/components/footer/ContactInfo';
import CopyRight from '@/components/footer/CopyRigth';
import FooterLogo from '@/components/footer/FooterLogo';
import QuickLinks from '@/components/footer/QuickLinks';
import { Div } from '@/components/ui';

export default function Footer() {
    return (
        <>
            <footer className="hidden bg-gray-700 pt-12 text-white md:block">
                <Div variant="container">
                    <Div variant="grid" className='sm:grid-cols-3'>
                        <FooterLogo />
                        <QuickLinks />
                        <ContactInfo />
                    </Div>
                </Div>
                <CopyRight />
            </footer>
        </>
    );
}
