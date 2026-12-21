import { FC } from "react";

import { HStack, Link } from "@chakra-ui/react";

import { configs } from "shared/content/Content";
import { external } from "utils/Functions";
import { GitHubIcon, LinkedInIcon, MailIcon } from "utils/Icons";

const Icons: Record<string, JSX.Element> = {
    linkedin: <LinkedInIcon aria-hidden />,
    github: <GitHubIcon aria-hidden />,
    mail: <MailIcon aria-hidden />,
};

interface Props {
    exclude?: Array<string>;
    extra?: Array<{ label: string; href: string }>;
    size?: "sm" | "md";
}

export const Socials: FC<Props> = ({ exclude = [], extra = [], size = "md" }) => {
    return (
        <HStack as="ul" listStyleType="none" spacing={size === "sm" ? 5 : 6} flexWrap="wrap" alignItems="center" sx={{ "> li": { display: "flex" } }}>
            {configs.common.socials
                .filter((social) => !exclude.includes(social.type))
                .concat(extra.map((item) => ({ type: item.label, label: item.label, link: item.href })))
                .map((social) => (
                    <li key={social.type}>
                        <Link
                            href={social.link}
                            {...(/^http|\.pdf$/.test(social.link) ? external : {})}
                            display="inline-flex"
                            alignItems="center"
                            gap="2"
                            color="fgMuted"
                            fontWeight="400"
                            fontSize={size}
                            _hover={{ color: "accent" }}
                        >
                            {Icons[social.type]}
                            {social.label}
                        </Link>
                    </li>
                ))}
        </HStack>
    );
};
