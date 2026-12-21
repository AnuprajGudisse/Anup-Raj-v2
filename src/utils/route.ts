import { useEffect } from "react";

// ponytail: three kinds of page (home, /work/<id>, not found), so the path is read once instead of using a router.
// Vercel's CRA preset serves index.html for every path; links between pages are plain <a href>.
export const currentPath = () => window.location.pathname.replace(/\/+$/, "") || "/";

export const isHome = () => currentPath() === "/";

export const workPath = (id: string) => `/work/${id}`;

const SITE = "https://anup-raj.vercel.app";

// Per-page title, description, and canonical URL (index.html carries the home page's values).
export const usePageMeta = (title: string, description: string) => {
    useEffect(() => {
        document.title = title;
        document.querySelector('meta[name="description"]')?.setAttribute("content", description);
        document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE + currentPath());
    }, [title, description]);
};
