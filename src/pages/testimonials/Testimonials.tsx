import { FC } from "react";

import { Box, Text } from "@chakra-ui/react";

import { configs } from "shared/content/Content";
import { PageHeader } from "shared/page-header/PageHeader";

// Hidden until `published` is true in testimonials.json. Only add quotes there once approved:
// anything in that file ships in the public JS bundle even while unpublished.
export const Testimonials: FC = () => {
    const { published, items } = configs.testimonials;
    const quotes = items.filter((item) => item.quote);

    if (!published || quotes.length === 0) return null;

    return (
        <Box as="section" aria-labelledby="testimonials-title">
            <PageHeader id="testimonials-title" title="What colleagues say" />
            {quotes.map((item) => (
                <Box as="figure" key={item.id} m="0" maxW="48rem" borderLeft="2px solid" borderColor="primary.400" pl={{ base: 5, md: 8 }}>
                    <Text as="blockquote" fontFamily="heading" fontSize={{ base: "xl", md: "2xl" }} lineHeight="1.5">
                        “{item.quote}”
                    </Text>
                    <Text as="figcaption" mt="4" color="fgMuted" fontWeight="500">
                        {item.name}, {item.role}
                    </Text>
                </Box>
            ))}
        </Box>
    );
};
