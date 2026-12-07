import ScrollToTop from '@/containers/ScrollToTop';
import Footer from '@/layouts/Footer';
import Header from '@/layouts/Header';

export default function Main({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Header />
            <main className="flex-1 overflow-y-auto">{children}</main>
            <Footer />
            <ScrollToTop />
        </>
    );
}
