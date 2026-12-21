import { ComponentStyleConfig } from "@chakra-ui/react";

const TextStyles: ComponentStyleConfig = {
    baseStyle: {
        fontWeight: 400,
    },
};

// One restrained scale: serif headings at a single medium weight, tight tracking.
const HeadingStyles: ComponentStyleConfig = {
    baseStyle: {
        fontWeight: 500,
        letterSpacing: "-0.015em",
    },
};

const ContainerStyles: ComponentStyleConfig = {
    baseStyle: {
        maxW: "container.xl",
    },
};

const ButtonStyles: ComponentStyleConfig = {
    baseStyle: {
        fontWeight: 500,
        borderRadius: "lg",
    },
    variants: {
        // White text on the red passes contrast in both modes.
        solid: {
            bg: "primary.600",
            color: "white",
            _hover: { bg: "primary.700" },
            _active: { bg: "primary.800" },
        },
        secondary: (props: any) => {
            return {
                color: props.colorMode === "dark" ? "gray.100" : "gray.800",
                backgroundColor: "transparent",
                border: "1px solid",
                borderColor: props.colorMode === "dark" ? "gray.600" : "gray.200",
                _hover: {
                    borderColor: props.colorMode === "dark" ? "gray.300" : "gray.400",
                },
                _active: {
                    backgroundColor: props.colorMode === "dark" ? "gray.700" : "gray.50",
                },
            };
        },
        icon: (props: any) => {
            return {
                color: props.colorMode === "dark" ? "white" : "gray.900",
                background: "transparent",
                _hover: {
                    background: "transparent",
                    color: "primary.500",
                },
                _focus: {
                    background: "transparent",
                },
                _active: {
                    background: "transparent",
                },
            };
        },
    },
    defaultProps: {
        variant: "solid",
    },
};

const LinkStyles: ComponentStyleConfig = {
    baseStyle: (props) => {
        let color = "primary.600";

        if (props.colorMode === "dark") color = "primary.200";

        return {
            fontWeight: 500,
            color,
        };
    },
};

export const components = {
    Text: { ...TextStyles },
    Heading: { ...HeadingStyles },
    Container: { ...ContainerStyles },
    Link: { ...LinkStyles },
    Button: { ...ButtonStyles },
};
