import { FC } from "react";

import { AspectRatio, Box, Image, Link, LinkProps, Text, VisuallyHidden } from "@chakra-ui/react";

import { external } from "utils/Functions";

interface ThumbProps {
    image: string;
    jpg: string;
    alt: string;
    eager?: boolean;
}

// Every project image sits in the same 16:10 frame. A faint inset line keeps light screenshots
// from dissolving into the off-white page, without a visible border or shadow.
export const Thumb: FC<ThumbProps> = ({ image, jpg, alt, eager }) => (
    <AspectRatio
        ratio={16 / 10}
        borderRadius="lg"
        overflow="hidden"
        bg="bgSubtle"
        sx={{
            "&::after": {
                content: "''",
                position: "absolute",
                inset: 0,
                borderRadius: "inherit",
                boxShadow: "inset 0 0 0 1px rgba(0, 0, 0, 0.06)",
                pointerEvents: "none",
            },
            ".chakra-ui-dark &::after": { boxShadow: "inset 0 0 0 1px rgba(255, 255, 255, 0.06)" },
        }}
    >
        <picture>
            <source type="image/webp" srcSet={image} />
            <Image
                src={jpg}
                alt={alt}
                htmlWidth="1440"
                htmlHeight="900"
                w="100%"
                h="100%"
                objectFit="cover"
                objectPosition="top"
                loading={eager ? "eager" : "lazy"}
                decoding="async"
            />
        </picture>
    </AspectRatio>
);

// Muted inline stack list instead of a row of pills.
export const TechList: FC<{ tags: string[] }> = ({ tags }) => (
    <Text fontSize="sm" color="fgMuted">
        <VisuallyHidden>Built with: </VisuallyHidden>
        {tags.join(" · ")}
    </Text>
);

// Text link in the accent color; external links open in a new tab and say so with ↗.
export const ArrowLink: FC<LinkProps & { href: string }> = ({ href, children, ...rest }) => {
    const isExternal = /^https?:/.test(href);

    return (
        <Link href={href} {...(isExternal ? external : {})} fontSize="sm" fontWeight="500" {...rest}>
            {children} {isExternal ? "↗" : "→"}
        </Link>
    );
};

// A screenshot with its credit line underneath.
export const Shot: FC<ThumbProps & { caption: string }> = ({ caption, ...thumb }) => (
    <Box as="figure" m="0">
        <Thumb {...thumb} />
        <Text as="figcaption" mt="3" fontSize="xs" color="fgMuted">
            {caption}
        </Text>
    </Box>
);

const GAP = "1.25rem";
const LG = "@media screen and (min-width: 62em)";

// Each step is a hairline box; a thin connector with a small arrowhead leads to the next one.
// Vertical by default; `rowOnLarge` lays the steps out left to right on wide screens.
const connector = (row: boolean) => ({
    "& > li": { position: "relative" },
    "& > li:not(:last-of-type)::after": row
        ? {
              content: "''",
              position: "absolute",
              top: "50%",
              left: "100%",
              width: GAP,
              borderTop: "1px solid",
              borderColor: "fgSubtle",
              height: 0,
          }
        : {
              content: "''",
              position: "absolute",
              left: "50%",
              top: "100%",
              height: GAP,
              borderLeft: "1px solid",
              borderColor: "fgSubtle",
              width: 0,
          },
    "& > li:not(:last-of-type)::before": row
        ? {
              content: "''",
              position: "absolute",
              top: "50%",
              left: `calc(100% + ${GAP} - 5px)`,
              transform: "translateY(-50%)",
              borderLeft: "5px solid",
              borderY: "3.5px solid transparent",
              borderLeftColor: "fgSubtle",
          }
        : {
              content: "''",
              position: "absolute",
              left: "calc(50% - 3px)",
              top: `calc(100% + ${GAP} - 5px)`,
              borderTop: "5px solid",
              borderX: "3.5px solid transparent",
              borderTopColor: "fgSubtle",
          },
});

// A dot travels each connector in turn, so data appears to move through the pipeline.
// Each connector gets a slot of the cycle via its animation delay.
const SLOT = 0.55; // seconds per connector
// Keyframes flow-pulse-x / flow-pulse-y live in index.scss (they move by the same 1.25rem gap).

export const FlowDiagram: FC<{ steps: string[]; note: string; rowOnLarge?: boolean }> = ({
    steps,
    note,
    rowOnLarge,
}) => (
    <Box as="figure" m="0">
        <Box
            as="ol"
            listStyleType="none"
            m="0"
            display="flex"
            flexDirection="column"
            gap={GAP}
            sx={{
                ...connector(false),
                "& .flow-pulse": { left: "50%", top: "100%", animationName: "flow-pulse-y" },
                ...(rowOnLarge
                    ? {
                          [LG]: {
                              flexDirection: "row",
                              ...connector(true),
                              "& .flow-pulse": { left: "100%", top: "50%", animationName: "flow-pulse-x" },
                          },
                      }
                    : {}),
                "@media (prefers-reduced-motion: reduce)": {
                    "& .flow-pulse": { display: "none" },
                    "& > li, & > li:hover": { transition: "none", transform: "none" },
                },
            }}
        >
            {steps.map((step, idx) => (
                <Box
                    as="li"
                    key={step}
                    sx={rowOnLarge ? { [LG]: { flex: "1" } } : undefined}
                    display="flex"
                    alignItems="center"
                    bg="bgPage"
                    border="1px solid"
                    borderColor="borderSubtle"
                    borderRadius="md"
                    px="4"
                    py="2"
                    fontSize="sm"
                    lineHeight="1.4"
                    cursor="default"
                    transition="background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease"
                    _hover={{
                        bg: "primary.600",
                        borderColor: "primary.600",
                        color: "white",
                        transform: "translateY(-2px)",
                        boxShadow: "0 6px 16px -6px rgba(184, 36, 36, 0.55)",
                    }}
                >
                    {step}
                    {idx < steps.length - 1 && (
                        <Box
                            as="span"
                            className="flow-pulse"
                            aria-hidden="true"
                            position="absolute"
                            w="7px"
                            h="7px"
                            borderRadius="full"
                            bg="accent"
                            boxShadow="0 0 8px 1px var(--hp-colors-primary-400)"
                            zIndex="1"
                            opacity="0"
                            sx={{
                                animationDuration: `${SLOT * (steps.length - 1)}s`,
                                animationDelay: `${SLOT * idx}s`,
                                animationIterationCount: "infinite",
                                animationTimingFunction: "ease-in-out",
                            }}
                        />
                    )}
                </Box>
            ))}
        </Box>
        <Text as="figcaption" mt="4" fontSize="xs" color="fgMuted">
            {note}
        </Text>
    </Box>
);
