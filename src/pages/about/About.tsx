import { FC } from "react";

import { Box, Flex, Heading, Image, SimpleGrid, Stack, Text } from "@chakra-ui/react";

import { configs } from "shared/content/Content";

const { common, about } = configs;

export const About: FC = () => {
    return (
        <Box>
            <Flex gap={{ base: 8, md: 12, lg: 16 }} direction={{ base: "column", md: "row" }} alignItems="flex-start">
                <Box flex={{ md: "0.4" }} w={{ base: "60%", sm: "45%", md: "auto" }}>
                    <picture>
                        <source type="image/webp" srcSet={common.mainPicture} />
                        <Image
                            src={common.mainPictureJPG}
                            alt={common.mainPictureAlt}
                            htmlWidth="900"
                            htmlHeight="900"
                            w="100%"
                            h="auto"
                            borderRadius="xl"
                            loading="lazy"
                        />
                    </picture>
                </Box>
                <Stack flex="1" spacing="4" fontSize="lg" lineHeight="1.7" maxW="44rem">
                    <Text color="fgMuted" fontSize="md">
                        {common.name} · pronounced {common.pronunciation}
                    </Text>
                    {about.bio.map((paragraph) => (
                        <Text key={paragraph.slice(0, 24)}>{paragraph}</Text>
                    ))}
                </Stack>
            </Flex>

            <Heading as="h3" fontSize="2xl" mt="12" mb="3">
                Education
            </Heading>
            <Box as="ul" listStyleType="none">
                {about.educations.map((edu) => (
                    <SimpleGrid
                        as="li"
                        key={edu.id}
                        columns={{ base: 1, md: 4 }}
                        spacing={{ base: 1, md: 10 }}
                        py="4"
                    >
                        <Text fontSize="sm" color="fgMuted" sx={{ fontVariantNumeric: "tabular-nums" }}>
                            {edu.duration}
                        </Text>
                        <Box gridColumn={{ md: "span 3" }}>
                            <Text fontWeight="500" fontSize="lg">
                                {edu.degree}
                            </Text>
                            <Text color="fgMuted">{edu.school}</Text>
                            {edu.detail && (
                                <Text mt="2" fontSize="sm" color="fgMuted">
                                    {edu.detail}
                                </Text>
                            )}
                        </Box>
                    </SimpleGrid>
                ))}
            </Box>
        </Box>
    );
};
