import { ThemeConfig, extendTheme, withDefaultColorScheme } from "@chakra-ui/react";

import { PrimaryColors, PrimaryDarkColors } from "theme/colors/Colors";
import { components } from "theme/component-styles/ComponentStyles";

const config: ThemeConfig = {
    cssVarPrefix: "hp",
    initialColorMode: "light",
};

const fonts = {
    body: "'Inter', system-ui, sans-serif",
    heading: "'Playfair Display', serif",
};

const colors = {
    primary: {
        ...PrimaryColors,
    },
    gray: {
        ...PrimaryDarkColors,
    },
};

// Light/dark pairs used across sections, so components don't repeat useColorModeValue.
const semanticTokens = {
    colors: {
        fgMuted: { default: "gray.600", _dark: "gray.300" },
        fgSubtle: { default: "gray.400", _dark: "gray.300" },
        borderSubtle: { default: "gray.100", _dark: "gray.700" },
        bgSubtle: { default: "gray.50", _dark: "gray.700" },
        bgPage: { default: "#FBFAF8", _dark: "gray.800" },
        accent: { default: "primary.600", _dark: "primary.200" },
    },
};

const styles = {
    global: (props: any) => ({
        html: { scrollBehavior: "smooth" },
        "section[id], article[id]": { scrollMarginTop: "80px" },
        body: {
            bg: "bgPage",
            color: props.colorMode === "dark" ? "gray.100" : "gray.800",
            // Swap colors instantly on theme toggle; an animated background briefly put light text on light bg.
            transition: "none",
        },
        // Balanced headings and no orphan words in paragraphs (ignored where unsupported).
        "h1, h2, h3, h4": { textWrap: "balance" },
        p: { textWrap: "pretty" },
        "a:focus-visible, button:focus-visible": {
            outline: "2px solid var(--hp-colors-primary-400)",
            outlineOffset: "3px",
            boxShadow: "none",
        },
        ".fade-in": { animation: "fadeIn 0.35s ease-out both" },
        "@keyframes fadeIn": { from: { opacity: 0, transform: "translateY(6px)" }, to: { opacity: 1, transform: "none" } },
        "@media (prefers-reduced-motion: reduce)": {
            html: { scrollBehavior: "auto" },
            ".fade-in": { animation: "none" },
        },
    }),
};

export const NavbarHeight = "112px";

export const theme = extendTheme(
    {
        config,
        colors,
        fonts,
        shadows: { outline: "0 0 0 3px var(--hp-colors-primary-50)" },
        semanticTokens,
        styles,
        components,
    },
    withDefaultColorScheme({ colorScheme: "primary" }),
);
