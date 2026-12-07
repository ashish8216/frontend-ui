import HeaderLogo from '@/components/header/HeaderLogo';
import NavBar from '@/components/header/NavBar';
import TopBar from '@/components/header/TopBar';

export default function Header() {
    return (
        <header className="sticky top-0 z-50 bg-white shadow">
            {/* Top Bar */}
            <TopBar />

            {/* Main Navigation */}
            <HeaderLogo />

            <NavBar />
        </header>
    );
}
