import { FC } from "react";

import { Box, Container, Heading } from "@chakra-ui/react";

import { NavbarHeight } from "theme";
import { Navbar } from "shared/navbar/Navbar";
import { PageHeader } from "shared/page-header/PageHeader";
import { Footer } from "shared/footer/Footer";
import { Landing } from "pages/landing/Landing";
import { FeaturedProjects } from "pages/featured-projects/FeaturedProjects";
import { Experience } from "pages/about/experience/Experience";
import { OtherProjects } from "pages/other-projects/OtherProjects";
import { Skills } from "pages/about/skills/Skills";
import { About } from "pages/about/About";
import { Testimonials } from "pages/testimonials/Testimonials";
import { NotFound, WorkPage, findProject } from "pages/work/WorkPage";
import { currentPath } from "utils/route";

import "./App.scss";

// ponytail: one small page, so sections are imported statically (no lazy chunks or spinner).
const Home: FC = () => (
    <>
        <Landing />

        <Box as="section" id="work" aria-labelledby="work-title">
            <PageHeader id="work-title" title="Selected work" />
            <FeaturedProjects />
        </Box>

        <Box as="section" id="experience" aria-labelledby="experience-title">
            <PageHeader id="experience-title" title="Professional experience" />
            <Experience />
        </Box>

        <Box as="section" id="research" aria-labelledby="research-title">
            <PageHeader id="research-title" title="Research and other projects" />
            <OtherProjects />
        </Box>

        <Box as="section" id="about" aria-labelledby="about-title">
            <PageHeader id="about-title" title="About me" />
            <About />
            <Heading as="h3" fontSize="2xl" mt="12" mb="5">
                Skills
            </Heading>
            <Skills />
        </Box>

        <Testimonials />
    </>
);

// /work/<id> is a project case study; any other path besides "/" is not found.
const Page: FC = () => {
    const path = currentPath();

    if (path === "/") return <Home />;
    const project = findProject(path.match(/^\/work\/([\w-]+)$/)?.[1] ?? "");

    return project ? <WorkPage project={project} /> : <NotFound />;
};

export const App: FC = () => {
    return (
        <>
            <a className="skip-link" href="#main">
                Skip to content
            </a>
            <Navbar />
            <Container as="main" id="main" px={{ base: 6, lg: 4 }} pt={{ base: "88px", md: NavbarHeight }}>
                <Page />
                <Footer />
            </Container>
        </>
    );
};
