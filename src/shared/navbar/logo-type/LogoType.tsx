import { FC } from "react";

import { Box, Text, useBreakpointValue } from "@chakra-ui/react";

interface Props {
    text: {
        mobile: string;
        desktop: string;
    };
}

export const LogoType: FC<Props> = ({ text }) => {
    const variant = useBreakpointValue({ base: text.mobile, md: text.desktop });

    return (
        <Box>
            <Text fontSize={{ base: "3xl", md: "3xl" }} lineHeight="1.2" fontFamily="Signature" mb={{ base: 0, md: -2 }}>
                {variant}
            </Text>
        </Box>
    );
};
