import { useEffect, useState } from "react";

import { configs } from "shared/content/Content";
import { isHome } from "utils/route";

// Navigation items in display order. Items with `href` leave the page; the rest are in-page sections.
export const Sections: Array<{ id: string; label: string; href?: string }> = [
    { id: "work", label: "Work" },
    { id: "experience", label: "Experience" },
    { id: "research", label: "Research" },
    { id: "about", label: "About" },
    { id: "resume", label: "Résumé", href: configs.common.resume },
    { id: "contact", label: "Contact" },
];

// Section links work from any page: "/#id" scrolls in place on the home page and navigates home elsewhere.
export const sectionHref = (id: string) => `/#${id}`;

// Returns the id of the navigation section currently under the navbar, or "". Case study pages count as Work.
export const useScroll = () => {
    const [page, setPage] = useState<string>(isHome() ? "" : "work");

    useEffect(() => {
        if (!isHome()) return undefined;

        const scrollHandler = () => {
            const marker = window.scrollY + 120;
            let current = "";

            Sections.filter((s) => !s.href).forEach(({ id }) => {
                const el = document.getElementById(id);

                if (el && el.offsetTop <= marker && el.offsetTop + el.offsetHeight > marker) current = id;
            });

            setPage(current);
        };

        scrollHandler();
        document.addEventListener("scroll", scrollHandler, { passive: true });

        return () => document.removeEventListener("scroll", scrollHandler);
    }, []);

    return page;
};
