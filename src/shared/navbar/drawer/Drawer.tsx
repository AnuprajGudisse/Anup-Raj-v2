import { FC, useRef } from "react";

import {
    Box,
    Drawer,
    DrawerBody,
    DrawerHeader,
    DrawerOverlay,
    DrawerContent,
    DrawerCloseButton,
    useDisclosure,
    IconButton,
    StyleProps,
    Flex,
    Link,
    VStack,
} from "@chakra-ui/react";

import { ColorModeButton } from "shared/color-mode-button/ColorModeButton";
import { Socials } from "shared/socials/Socials";
import { external } from "utils/Functions";
import { MenuIcon } from "utils/Icons";
import { Sections, sectionHref } from "utils/useScroll";

export const navLinkStyles = (active: boolean) => ({
    fontWeight: "500",
    color: active ? "accent" : "fgMuted",
    textDecoration: "underline",
    textUnderlineOffset: "6px",
    textDecorationThickness: "2px",
    textDecorationColor: active ? "currentColor" : "transparent",
    _hover: { color: "accent", textDecorationColor: "currentColor" },
});

interface Props extends StyleProps {
    currentPage: string;
}

export const MenuDrawer: FC<Props> = ({ currentPage, ...props }) => {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const btnRef = useRef<HTMLButtonElement>(null);

    // The drawer locks scrolling while open, so close it first, then scroll.
    // On other pages the section isn't here, so the link just navigates home.
    const goTo = (id: string) => (e: React.MouseEvent) => {
        const target = document.getElementById(id);

        if (!target) return;
        e.preventDefault();
        onClose();
        setTimeout(() => target.scrollIntoView(), 250);
    };

    return (
        <Box {...props}>
            <IconButton
                ref={btnRef}
                onClick={onOpen}
                aria-label="Open menu"
                variant="ghost"
                fontSize="xl"
                color="fgMuted"
                icon={<MenuIcon />}
            />
            <Drawer isOpen={isOpen} placement="right" onClose={onClose} finalFocusRef={btnRef}>
                <DrawerOverlay />
                <DrawerContent>
                    <DrawerHeader px="4">
                        <Flex justifyContent="space-between">
                            <ColorModeButton />
                            <DrawerCloseButton position="relative" top="0" right="0" />
                        </Flex>
                    </DrawerHeader>

                    <DrawerBody>
                        <VStack as="nav" aria-label="Mobile" spacing="6" my="12" fontSize="2xl">
                            {Sections.map((section) => (
                                <Link
                                    key={section.id}
                                    href={section.href ?? sectionHref(section.id)}
                                    {...(section.href ? external : { onClick: goTo(section.id) })}
                                    {...navLinkStyles(currentPage === section.id)}
                                >
                                    {section.label}
                                </Link>
                            ))}
                        </VStack>
                        <Flex justifyContent="center" mt="8">
                            <Socials />
                        </Flex>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>
        </Box>
    );
};
