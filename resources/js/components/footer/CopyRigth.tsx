import { A, Div } from "../ui";

export default function CopyRight() {
    const displayYear = new Date().getFullYear();
    const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

    return (
        <Div className="pt-4 pb-2 text-center">
            <p className="text-sm leading-relaxed opacity-80 md:text-base">
                © {displayYear} {appName}  All rights reserved.
                <span className="mx-1">|</span>
                Designed & Developed by{" "}
                <A
                    href="https://www.tiktok.com/@ashishdahal890"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ashish Dahal on TikTok"
                    className="font-semibold text-yellow-300 hover:underline"
                >
                    Ashish Dahal
                </A>
            </p>
        </Div>
    );
}
