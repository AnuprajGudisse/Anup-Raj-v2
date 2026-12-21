import { FC } from "react";

import { Box, Container, Flex, HStack, Link } from "@chakra-ui/react";

import { configs } from "shared/content/Content";
import { LogoType } from "shared/navbar/logo-type/LogoType";
import { ColorModeButton } from "shared/color-mode-button/ColorModeButton";
import { external } from "utils/Functions";
import { Sections, sectionHref, useScroll } from "utils/useScroll";
import { MenuDrawer, navLinkStyles } from "./drawer/Drawer";

export const Navbar: FC = () => {
    const currentPage = useScroll();

    return (
        <Box as="header" bg="bgPage" position="fixed" top="0" left="0" w="100%" zIndex="10">
            <Container py="3" px={{ base: 6, lg: 4 }}>
                <Flex as="nav" aria-label="Primary" justifyContent="space-between" alignItems="center">
                    <Link href="/#top" aria-label="Anup Raj Gudisse, home" color="inherit" _hover={{ color: "accent" }}>
                        <LogoType text={configs.common.logoType} />
                    </Link>
                    <Flex alignItems="center" display={{ base: "none", md: "flex" }}>
                        <HStack as="ul" listStyleType="none" spacing="7" mr="5">
                            {Sections.map((section) => (
                                <li key={section.id}>
                                    <Link
                                        href={section.href ?? sectionHref(section.id)}
                                        {...(section.href ? external : {})}
                                        aria-current={currentPage === section.id ? "true" : undefined}
                                        {...navLinkStyles(currentPage === section.id)}
                                    >
                                        {section.label}
                                    </Link>
                                </li>
                            ))}
                        </HStack>
                        <ColorModeButton />
                    </Flex>

                    <MenuDrawer currentPage={currentPage} display={{ base: "block", md: "none" }} />
                </Flex>
            </Container>
        </Box>
    );
};
