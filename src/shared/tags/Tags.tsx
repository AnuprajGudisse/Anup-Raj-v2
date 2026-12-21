import { FC } from "react";

import { Badge, Box, Flex } from "@chakra-ui/react";

interface Props {
    id: string;
    tags: Array<string>;
    label?: string;
    size?: string;
}

export const Tags: FC<Props> = ({ id, tags, label = "Technologies", size = "sm" }) => {
    return (
        // Flex, not Wrap: Wrap inserts a div between <ul> and <li>, which breaks list semantics.
        <Flex as="ul" aria-label={label} wrap="wrap" gap="3" py="2" listStyleType="none">
            {tags.map((tag) => (
                <Box as="li" key={`${id}-tag-${tag}`}>
                    <Badge
                        colorScheme="gray"
                        textTransform="none"
                        whiteSpace="normal"
                        maxW="100%"
                        borderRadius="md"
                        px="8px"
                        py="4px"
                        fontSize={size}
                        fontWeight="500"
                        transition="0.2s ease-in-out"
                        transitionProperty="background, color"
                        _hover={{ color: "white", bg: "primary.600" }}
                    >
                        {tag}
                    </Badge>
                </Box>
            ))}
        </Flex>
    );
};
