import { FC } from "react";

import { Box, Flex, Link, Stack, Text } from "@chakra-ui/react";

import { configs } from "shared/content/Content";
import { PageHeader } from "shared/page-header/PageHeader";
import { Socials } from "shared/socials/Socials";

const { common } = configs;

export const Footer: FC = () => {
    return (
        <>
            <Box as="section" id="contact" aria-labelledby="contact-title">
                <PageHeader id="contact-title" title="Let's talk" />
                <Stack spacing="6" maxW="44rem">
                    <Text fontSize="lg" lineHeight="1.7">
                        I'm open to full-stack, backend, and software engineering roles, including product-minded and early-stage
                        teams. Email is the fastest way to reach me.
                    </Text>
                    <Link
                        href={`mailto:${common.email}`}
                        fontFamily="heading"
                        fontSize={{ base: "xl", sm: "2xl", md: "3xl" }}
                        fontWeight="500"
                        color="inherit"
                        transition="color 0.2s ease-in-out"
                        _hover={{ color: "accent" }}
                        wordBreak="break-all"
                    >
                        {common.email}
                    </Link>
                    <Socials exclude={["mail"]} extra={[{ label: "Résumé", href: common.resume }]} />
                </Stack>
            </Box>
            <Flex
                as="footer"
                mt="24"
                py="8"
                fontSize="sm"
                color="fgSubtle"
                justifyContent="space-between"
                direction={{ base: "column", sm: "row" }}
                gap="2"
            >
                <Text>
                    © {new Date().getFullYear()} {common.name}
                </Text>
                <Text>{common.location}</Text>
            </Flex>
        </>
    );
};
