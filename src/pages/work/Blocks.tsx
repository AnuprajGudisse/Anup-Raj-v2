import { FC } from "react";

import { Box, Heading, Image, ListItem, SimpleGrid, Stack, Text, UnorderedList, useBreakpointValue } from "@chakra-ui/react";

// Long case studies are lists of blocks in JSON; each block has exactly one of these keys.
export interface Figure {
    image: string;
    jpg?: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
}

interface Item {
    term: string;
    text: string;
}

export interface Block {
    p?: string;
    h3?: string;
    quote?: string;
    figure?: Figure;
    items?: Item[];
    grid?: Item[];
    list?: Item[];
    table?: { head: string[]; rows: string[][] };
    pending?: { title: string; text: string };
}

export const TEXT_WIDTH = "46rem";

const H3: FC = ({ children }) => (
    <Heading as="h3" fontFamily="body" fontSize="lg" fontWeight="600" letterSpacing="0">
        {children}
    </Heading>
);

// Unlike Shot, keeps the picture's own shape. Screenshots match the text column; diagrams (SVG, no jpg) are wider for their labels. On phones the picture scrolls sideways so its labels stay readable.
export const WideFigure: FC<{ figure: Figure; eager?: boolean }> = ({ figure, eager }) => {
    // Only a picture that scrolls needs a keyboard stop.
    const scrolls = useBreakpointValue({ base: true, md: false });

    return (
        <Box as="figure" m="0" py="3" maxW={figure.jpg ? TEXT_WIDTH : "56rem"}>
            <Box
                overflowX="auto"
                borderRadius="lg"
                bg="#F5F7F3"
                {...(scrolls ? { tabIndex: 0, role: "group", "aria-label": "Figure, scrolls sideways" } : {})}
                _focusVisible={{ outline: "2px solid", outlineColor: "primary.400", outlineOffset: "3px" }}
            >
                <picture>
                    {figure.jpg && <source type="image/webp" srcSet={figure.image} />}
                    <Image
                        src={figure.jpg ?? figure.image}
                        alt={figure.alt}
                        htmlWidth={figure.width}
                        htmlHeight={figure.height}
                        w="100%"
                        minW={{ base: "44rem", md: "0" }}
                        h="auto"
                        loading={eager ? "eager" : "lazy"}
                        decoding="async"
                    />
                </picture>
            </Box>
            <Text as="figcaption" mt="3" fontSize="sm" lineHeight="1.6" color="fgMuted" maxW={TEXT_WIDTH}>
                {figure.caption}
            </Text>
        </Box>
    );
};

// Two-column tables stack into label-and-text rows on phones. The explicit roles keep them
// tables for screen readers, because `display: block` drops the built-in ones.
const DataTable: FC<{ head: string[]; rows: string[][] }> = ({ head, rows }) => {
    const stacks = head.length === 2;
    const cell = stacks ? { base: "block", md: "table-cell" } : "table-cell";

    return (
        <Box as="table" role="table" w="100%" maxW="56rem" display={stacks ? { base: "block", md: "table" } : "table"}>
            <Box as="thead" role="rowgroup" display={stacks ? { base: "none", md: "table-header-group" } : undefined}>
                <Box as="tr" role="row">
                    {head.map((label, idx) => (
                        <Box
                            as={label ? "th" : "td"}
                            role={label ? "columnheader" : "cell"}
                            key={idx}
                            textAlign="left"
                            fontSize="sm"
                            fontWeight="500"
                            color="fgMuted"
                            pb="2"
                            pr="6"
                        >
                            {label}
                        </Box>
                    ))}
                </Box>
            </Box>
            <Box as="tbody" role="rowgroup" display={stacks ? { base: "block", md: "table-row-group" } : undefined}>
                {rows.map((row) => (
                    <Box
                        as="tr"
                        role="row"
                        key={row[0]}
                        display={stacks ? { base: "block", md: "table-row" } : undefined}
                        borderTop="1px solid"
                        borderColor="borderSubtle"
                        py={{ base: 4, md: 0 }}
                    >
                        {row.map((text, idx) => (
                            <Box
                                as="td"
                                role="cell"
                                key={idx}
                                display={cell}
                                verticalAlign="top"
                                w={stacks && idx === 0 ? { md: "40%" } : undefined}
                                py={stacks ? { base: 1, md: 4 } : 3}
                                pr={{ base: stacks ? 0 : 3, md: 6 }}
                                lineHeight="1.65"
                                fontWeight={idx === 0 ? "500" : undefined}
                            >
                                {text}
                            </Box>
                        ))}
                    </Box>
                ))}
            </Box>
        </Box>
    );
};

const BlockView: FC<{ block: Block }> = ({ block }) => {
    if (block.h3) {
        return (
            <Box pt="4">
                <H3>{block.h3}</H3>
            </Box>
        );
    }
    if (block.figure) return <WideFigure figure={block.figure} />;
    if (block.table) return <DataTable {...block.table} />;
    if (block.quote) {
        return (
            <Text
                as="blockquote"
                fontFamily="heading"
                fontSize={{ base: "xl", md: "2xl" }}
                lineHeight="1.45"
                maxW={TEXT_WIDTH}
                py="3"
            >
                {block.quote}
            </Text>
        );
    }
    if (block.items) {
        return (
            <Stack spacing="4" maxW={TEXT_WIDTH}>
                {block.items.map((item) => (
                    <Text key={item.term} lineHeight="1.7">
                        <Box as="strong" fontWeight="600">
                            {item.term}
                        </Box>{" "}
                        {item.text}
                    </Text>
                ))}
            </Stack>
        );
    }
    if (block.grid) {
        return (
            <SimpleGrid columns={{ base: 1, lg: 2 }} spacingX="14" spacingY="9" pt="3">
                {block.grid.map((item) => (
                    <Box key={item.term}>
                        <H3>{item.term}</H3>
                        <Text mt="2" lineHeight="1.7">
                            {item.text}
                        </Text>
                    </Box>
                ))}
            </SimpleGrid>
        );
    }
    if (block.list) {
        return (
            <UnorderedList spacing="2" pl="5" lineHeight="1.7" maxW={TEXT_WIDTH}>
                {block.list.map((item) => (
                    <ListItem key={item.term}>
                        <Box as="strong" fontWeight="600">
                            {item.term}
                        </Box>{" "}
                        {item.text}
                    </ListItem>
                ))}
            </UnorderedList>
        );
    }
    if (block.pending) {
        return (
            <Box border="1px dashed" borderColor="fgSubtle" borderRadius="lg" p="5" maxW={TEXT_WIDTH}>
                <Text fontWeight="600">{block.pending.title}</Text>
                <Text mt="1" lineHeight="1.7" color="fgMuted">
                    {block.pending.text}
                </Text>
            </Box>
        );
    }
    return (
        <Text lineHeight="1.7" maxW={TEXT_WIDTH}>
            {block.p}
        </Text>
    );
};

export const Blocks: FC<{ blocks: Block[] }> = ({ blocks }) => (
    <Stack spacing="5">
        {blocks.map((block, idx) => (
            <BlockView key={idx} block={block} />
        ))}
    </Stack>
);
