import { FC } from "react";

import { Box, Button, Flex, Heading, HStack, Image, Stack, Text, Wrap, WrapItem } from "@chakra-ui/react";

import { configs } from "shared/content/Content";
import { Socials } from "shared/socials/Socials";
import { external } from "utils/Functions";

const { common, landing } = configs;

// One voice per level: small label, serif greeting, short intro, actions, then quiet metadata.
export const Landing: FC = () => {
    return (
        <Box as="section" id="top" aria-labelledby="hero-title" pt={{ base: 10, md: 16 }} pb={{ base: 4, md: 6 }} className="fade-in">
            <Flex gap={{ base: 8, md: 10, lg: 14 }} alignItems="center" direction={{ base: "column-reverse", md: "row" }}>
                <Box flex="1" maxW="36rem">
                    <Text fontSize="sm" letterSpacing="0.08em" textTransform="uppercase" color="fgMuted">
                        {landing.label}
                    </Text>

                    <Heading as="h1" id="hero-title" mt="4" fontSize={{ base: "4xl", md: "5xl", xl: "6xl" }} lineHeight="1.08">
                        {landing.headline}
                    </Heading>

                    <Stack spacing="3" mt="6" maxW="520px" fontSize={{ base: "md", md: "lg" }} lineHeight="1.65" color="fgMuted">
                        {landing.intro.map((paragraph) => (
                            <Text key={paragraph.slice(0, 24)}>{paragraph}</Text>
                        ))}
                    </Stack>

                    <Wrap spacing="3" mt="8">
                        <WrapItem>
                            <Button as="a" href="#work" size="lg" px="7">
                                View my work
                            </Button>
                        </WrapItem>
                        <WrapItem>
                            <Button as="a" href={common.resume} {...external} size="lg" px="7" variant="secondary">
                                View résumé
                            </Button>
                        </WrapItem>
                    </Wrap>

                    <HStack spacing="2" mt="6" fontSize="sm" color="fgMuted">
                        <Box
                            as="span"
                            w="7px"
                            h="7px"
                            borderRadius="full"
                            bg="green.500"
                            boxShadow="0 0 0 3px var(--hp-colors-green-100)"
                            _dark={{ boxShadow: "0 0 0 3px var(--hp-colors-green-900)" }}
                            aria-hidden="true"
                        />
                        <Text as="span">{common.availability}</Text>
                    </HStack>

                    <Box mt="4">
                        <Socials exclude={["mail"]} extra={[{ label: "Contact", href: "#contact" }]} size="sm" />
                    </Box>
                </Box>

                <Box w={{ md: "30%", lg: "28%" }} display={{ base: "none", md: "block" }} flexShrink={0}>
                    <picture>
                        <source type="image/webp" srcSet={landing.picture} />
                        <Image src={landing.jpg} alt={landing.alt} htmlWidth="675" htmlHeight="900" w="100%" h="auto" borderRadius="xl" loading="eager" />
                    </picture>
                </Box>
            </Flex>
        </Box>
    );
};
