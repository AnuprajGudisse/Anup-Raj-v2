import { FC } from "react";

import { Box, Heading } from "@chakra-ui/react";

interface Props {
    id?: string;
    title: string;
}

// Section heading: one serif h2 per homepage section.
export const PageHeader: FC<Props> = ({ id, title }) => (
    <Box pt={{ base: "14", md: "20" }} pb={{ base: "6", md: "8" }}>
        <Heading as="h2" id={id} fontSize={{ base: "3xl", md: "4xl" }} lineHeight="1.1">
            {title}
        </Heading>
    </Box>
);
