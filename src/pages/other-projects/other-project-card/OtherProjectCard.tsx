import { FC } from "react";

import { Box, Heading, Text } from "@chakra-ui/react";

import { Tags } from "shared/tags/Tags";
import { ProjectCardFooter, ProjectLink } from "shared/project-card-footer/ProjectCardFooter";

interface Props {
    id: string;
    title: string;
    year: string;
    github?: string;
    readMore?: string;
    tags: string[];
    description: string;
}

// Compact text card: research sits below featured work, so no thumbnails.
export const OtherProjectCard: FC<Props> = ({ id, title, year, github, readMore, tags, description }) => {
    const links: ProjectLink[] = [];

    if (readMore) links.push({ label: "Project report", href: readMore });
    if (github) links.push({ label: "GitHub", href: github, github: true });

    return (
        <Box as="article" aria-labelledby={`${id}-title`} h="100%" borderTop="1px solid" borderColor="borderSubtle" pt="5">
            <Heading as="h3" id={`${id}-title`} fontSize="xl" lineHeight="1.25">
                {title}
            </Heading>
            <Text mt="1" fontSize="sm" color="fgMuted">
                {year}
            </Text>
            <Text mt="3" color="fgMuted" lineHeight="1.6">
                {description}
            </Text>
            <Box mt="3">
                <Tags tags={tags} id={id} size="xs" />
            </Box>
            <ProjectCardFooter links={links} subtle />
        </Box>
    );
};
