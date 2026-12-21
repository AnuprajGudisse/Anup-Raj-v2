import { FC } from "react";

import { Box, Heading, SimpleGrid, Text } from "@chakra-ui/react";

import { configs } from "shared/content/Content";
import { Tags } from "shared/tags/Tags";

const { skills, coreSkills } = configs.about;

// Grouped by capability. Badges, but no logo walls, ratings, or progress bars.
export const Skills: FC = () => {
    return (
        <Box>
            <Text fontSize={{ base: "lg", md: "xl" }} fontFamily="heading" fontWeight="500">
                {coreSkills.join(" · ")}
            </Text>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacingX="16" spacingY="6" mt="6">
                {skills.map((group) => (
                    <Box key={group.title}>
                        <Heading as="h4" fontFamily="body" fontSize="md" fontWeight="600" letterSpacing="0" mb="1">
                            {group.title}
                        </Heading>
                        <Tags id={`skills-${group.title}`} tags={group.tools} label={group.title} size="xs" />
                    </Box>
                ))}
            </SimpleGrid>
        </Box>
    );
};
