import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
    theme: {
        breakpoints: {
            base: "15rem",
            sm: "30rem",
            md: "48rem",
            lg: "62rem",
            xl: "80rem"
        }
    }
})

export default createSystem(defaultConfig, config);