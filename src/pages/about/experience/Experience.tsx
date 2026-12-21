import { FC } from "react";

import { Box, Heading, Link, ListItem, SimpleGrid, Stack, Text, UnorderedList, Wrap, WrapItem } from "@chakra-ui/react";

import { configs } from "shared/content/Content";
import { external } from "utils/Functions";

const { experiences, otherExperiences } = configs.about;

export const Experience: FC = () => {
    return (
        <Box>
            <Stack as="ol" listStyleType="none" spacing="0">
                {experiences.map((exp) => {
                    return (
                        <SimpleGrid
                            as="li"
                            key={exp.id}
                            columns={{ base: 1, md: 4 }}
                            spacing={{ base: 3, md: 10 }}
                            py={{ base: 6, md: 8 }}
                           
                        >
                            <Box>
                                <Text color="fgMuted" fontSize="sm" sx={{ fontVariantNumeric: "tabular-nums" }}>
                                    {exp.duration}
                                </Text>
                            </Box>
                            <Box gridColumn={{ md: "span 3" }}>
                                <Heading as="h3" fontSize="2xl">
                                    {exp.company}
                                </Heading>
                                <Text mt="1" fontWeight="500" color="accent">
                                    {exp.position}
                                </Text>
                                <UnorderedList mt="3" spacing="2" ml="5" lineHeight="1.6" color="fgMuted">
                                    {exp.description.map((point) => (
                                        <ListItem key={point}>{point}</ListItem>
                                    ))}
                                </UnorderedList>
                                {(exp.caseStudy || exp.links) && (
                                    <Wrap spacing="5" mt="3">
                                        {exp.caseStudy && (
                                            <WrapItem>
                                                <Link href={exp.caseStudy}>Read the Trossen Cloud case study →</Link>
                                            </WrapItem>
                                        )}
                                        {exp.links?.map((link) => (
                                            <WrapItem key={link.href}>
                                                <Link href={link.href} {...external}>
                                                    {link.label} ↗
                                                </Link>
                                            </WrapItem>
                                        ))}
                                    </Wrap>
                                )}
                            </Box>
                        </SimpleGrid>
                    );
                })}
            </Stack>

            <SimpleGrid columns={{ base: 1, md: 4 }} spacing={{ base: 3, md: 10 }} py="8">
                <Heading as="h3" fontSize="2xl">
                    Other experience
                </Heading>
                <Stack as="ul" listStyleType="none" spacing="3" gridColumn={{ md: "span 3" }}>
                    {otherExperiences.map((exp) => (
                        <Text as="li" key={exp.id}>
                            <Text as="span" fontWeight="500">
                                {exp.position}
                            </Text>
                            <Text as="span" color="fgMuted">
                                {" "}
                                · {exp.company}
                                {exp.duration && ` · ${exp.duration}`}
                            </Text>
                        </Text>
                    ))}
                </Stack>
            </SimpleGrid>
        </Box>
    );
};
