import { FC } from "react";

import { Button, Wrap, WrapItem } from "@chakra-ui/react";

import { external } from "utils/Functions";
import { ArrowRightIcon, GitHubIcon } from "utils/Icons";

export interface ProjectLink {
    label: string;
    href: string;
    github?: boolean;
}

interface Props {
    links: ProjectLink[];
    subtle?: boolean;
}

// First link is the primary call to action; the rest are secondary.
export const ProjectCardFooter: FC<Props> = ({ links, subtle = false }) => {
    return (
        <Wrap spacing="3" pt="4">
            {links.map((link, idx) => (
                <WrapItem key={link.href}>
                    <Button
                        as="a"
                        href={link.href}
                        {...external}
                        variant={idx === 0 && !subtle ? "solid" : "secondary"}
                        size={subtle ? "sm" : "md"}
                        py={subtle ? undefined : "5"}
                        leftIcon={link.github ? <GitHubIcon aria-hidden /> : undefined}
                        rightIcon={link.github ? undefined : <ArrowRightIcon aria-hidden />}
                    >
                        {link.label}
                    </Button>
                </WrapItem>
            ))}
        </Wrap>
    );
};
