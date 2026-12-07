import { faArrowUp } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useEffect, useState } from 'react';

export default function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);

        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    if (!isVisible) {
        return null;
    }

    return (
        <div className="hidden md:block">
            <button
                onClick={scrollToTop}
                aria-label="Scroll to top"
                className="fixed right-6 bottom-6 z-50 rounded-lg bg-green-700 p-3 text-white shadow-lg transition hover:bg-green-800"
            >
                <FontAwesomeIcon icon={faArrowUp} />
            </button>
        </div>
    );
}
