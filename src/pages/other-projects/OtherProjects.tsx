import { FC } from "react";

import { Box, Link, SimpleGrid, Text } from "@chakra-ui/react";

import { configs } from "shared/content/Content";
import { OtherProjectCard } from "pages/other-projects/other-project-card/OtherProjectCard";
import { external } from "utils/Functions";

export const OtherProjects: FC = () => {
    return (
        <Box>
            <SimpleGrid as="ul" listStyleType="none" columns={{ base: 1, md: 2 }} spacingX="10" spacingY="8">
                {configs.otherProjects.map((project) => (
                    <li key={project.id}>
                        <OtherProjectCard {...project} />
                    </li>
                ))}
            </SimpleGrid>
            <Text pt="8" color="fgMuted">
                Earlier coursework and side projects are on{" "}
                <Link href={configs.common.github} {...external}>
                    GitHub
                </Link>
                .
            </Text>
        </Box>
    );
};
