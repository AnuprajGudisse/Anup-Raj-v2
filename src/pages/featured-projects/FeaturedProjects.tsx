import { FC } from "react";

import { Box, Flex, Heading, Link, SimpleGrid, Text } from "@chakra-ui/react";

import { configs } from "shared/content/Content";
import { ArrowLink, FlowDiagram, TechList, Thumb } from "shared/project/ProjectBits";
import { workPath } from "utils/route";

type Project = (typeof configs.featuredProjects)[number];

const Flagship: FC<{ project: Project }> = ({ project }) => {
    const caseStudy = project.caseStudy!;
    const github = project.links.find((link) => link.github);

    return (
        <Box
            as="article"
            id={project.id}
            aria-labelledby={`${project.id}-title`}
            bg="bgSubtle"
            borderRadius="xl"
            p={{ base: 6, md: 10 }}
        >
            <Flex direction={{ base: "column", lg: "row" }} gap={{ base: 8, lg: 14 }}>
                <Box flex="1.2">
                    <Text fontSize="sm" color="fgMuted">
                        Trossen Robotics · {project.year}
                    </Text>
                    <Heading as="h3" id={`${project.id}-title`} mt="2" fontSize={{ base: "2xl", md: "3xl" }}>
                        <Link
                            href={workPath(project.id)}
                            color="inherit"
                            fontWeight="inherit"
                            _hover={{ color: "accent" }}
                        >
                            {project.title}
                        </Link>
                    </Heading>
                    <Text mt="3" lineHeight="1.7" maxW="38rem">
                        {project.summary}
                    </Text>

                    <SimpleGrid as="ul" listStyleType="none" columns={{ base: 1, sm: 3 }} spacing="5" mt="7">
                        {caseStudy.outcomes.map((metric) => (
                            <Box as="li" key={metric.value} borderTop="1px solid" borderColor="borderSubtle" pt="3">
                                <Text fontFamily="heading" fontSize={{ base: "3xl", md: "4xl" }} lineHeight="1">
                                    {metric.value}
                                </Text>
                                <Text mt="1" fontSize="sm" color="fgMuted" lineHeight="1.5">
                                    {metric.short}
                                </Text>
                            </Box>
                        ))}
                    </SimpleGrid>

                    <Box mt="7">
                        <TechList tags={project.tags} />
                    </Box>
                    <Flex wrap="wrap" columnGap="6" rowGap="2" mt="4">
                        <ArrowLink href={workPath(project.id)}>Read case study</ArrowLink>
                        {github && <ArrowLink href={github.href}>{github.label}</ArrowLink>}
                    </Flex>
                </Box>
                {/* Conceptual flow as the visual: Trossen Cloud screenshots aren't approved for publishing. */}
                <Box flex="0.8" alignSelf={{ lg: "center" }}>
                    <FlowDiagram steps={caseStudy.flow} note={caseStudy.flowNote} />
                </Box>
            </Flex>
        </Box>
    );
};

const ProjectPreview: FC<{ project: Project }> = ({ project }) => {
    const live = project.links.find((link) => !link.github);
    const href = workPath(project.id);

    return (
        <Box as="article" id={project.id} aria-labelledby={`${project.id}-title`}>
            {/* The title link carries the name; the image link is a duplicate target, so it's hidden from keyboard and AT. */}
            <Link href={href} tabIndex={-1} aria-hidden="true" display="block">
                {project.image && <Thumb image={project.image} jpg={project.jpg!} alt="" />}
            </Link>
            <Text mt="5" fontSize="sm" color="fgMuted">
                {project.year} · {project.statusShort}
            </Text>
            <Heading as="h3" id={`${project.id}-title`} mt="1" fontSize="2xl">
                <Link href={href} color="inherit" fontWeight="inherit" _hover={{ color: "accent" }}>
                    {project.title}
                </Link>
            </Heading>
            <Text mt="2" lineHeight="1.65">
                {project.summary}
            </Text>
            <Box mt="3">
                <TechList tags={project.tags} />
            </Box>
            <Flex wrap="wrap" columnGap="6" rowGap="2" mt="3">
                <ArrowLink href={workPath(project.id)}>Read case study</ArrowLink>
                {live && <ArrowLink href={live.href}>{live.label}</ArrowLink>}
            </Flex>
        </Box>
    );
};

// Photographs is image-led: a full-width feature below the grid instead of a fifth card.
const FEATURE_ID = "photographs";

const ImageFeature: FC<{ project: Project }> = ({ project }) => {
    const live = project.links.find((link) => !link.github);
    const href = workPath(project.id);

    return (
        <Flex
            as="article"
            id={project.id}
            aria-labelledby={`${project.id}-title`}
            direction={{ base: "column", lg: "row" }}
            gap={{ base: 5, lg: 12 }}
            alignItems={{ lg: "center" }}
        >
            <Link href={href} tabIndex={-1} aria-hidden="true" display="block" flex={{ lg: "1.9" }}>
                <Thumb image={project.image!} jpg={project.jpg!} alt="" />
            </Link>
            <Box flex={{ lg: "1" }}>
                <Text fontSize="sm" color="fgMuted">
                    {project.kind} · {project.year}
                </Text>
                <Heading as="h3" id={`${project.id}-title`} mt="1" fontSize={{ base: "2xl", md: "3xl" }}>
                    <Link href={href} color="inherit" fontWeight="inherit" _hover={{ color: "accent" }}>
                        {project.title}
                    </Link>
                </Heading>
                <Text mt="2" lineHeight="1.65">
                    {project.summary}
                </Text>
                <Box mt="3">
                    <TechList tags={project.tags} />
                </Box>
                <Flex wrap="wrap" columnGap="6" rowGap="2" mt="3">
                    <ArrowLink href={href}>Read case study</ArrowLink>
                    {live && <ArrowLink href={live.href}>{live.label}</ArrowLink>}
                </Flex>
            </Box>
        </Flex>
    );
};

export const FeaturedProjects: FC = () => {
    const [flagship, ...independent] = configs.featuredProjects;
    const feature = independent.find((project) => project.id === FEATURE_ID);

    return (
        <Box>
            <Flagship project={flagship} />
            <SimpleGrid
                columns={{ base: 1, md: 2 }}
                spacingX={{ md: 10, lg: 14 }}
                spacingY={{ base: 14, md: 16 }}
                mt={{ base: 14, md: 16 }}
            >
                {independent
                    .filter((project) => project !== feature)
                    .map((project) => (
                        <ProjectPreview key={project.id} project={project} />
                    ))}
            </SimpleGrid>
            {feature && (
                <Box mt={{ base: 14, md: 20 }}>
                    <ImageFeature project={feature} />
                </Box>
            )}
        </Box>
    );
};
