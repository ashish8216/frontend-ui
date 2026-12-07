import ScrollToTop from '@/containers/ScrollToTop';
import Footer from '@/layouts/Footer';
import Header from '@/layouts/Header';

type MainProps = {
    children: React.ReactNode;
};

export default function Main({ children }: MainProps) {
    return (
        <>
            <Header />
            <main className="flex-1 overflow-y-auto">{children}</main>
            <Footer />
            <ScrollToTop />
        </>
    );
}
