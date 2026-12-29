import { FC } from "react";

import {
    Box,
    Button,
    Divider,
    Flex,
    Heading,
    Link,
    ListItem,
    SimpleGrid,
    Stack,
    Text,
    UnorderedList,
    Wrap,
    WrapItem,
} from "@chakra-ui/react";

import { configs } from "shared/content/Content";
import { ArrowLink, FlowDiagram, Shot, TechList } from "shared/project/ProjectBits";
import { Blocks, TEXT_WIDTH, WideFigure } from "pages/work/Blocks";
import { external } from "utils/Functions";
import { GitHubIcon } from "utils/Icons";
import { usePageMeta, workPath } from "utils/route";

type Project = (typeof configs.featuredProjects)[number];

const projects = configs.featuredProjects;

export const findProject = (id: string) => projects.find((project) => project.id === id);

const Section: FC<{ title: string }> = ({ title, children }) => (
    <Box as="section">
        <Heading as="h2" fontSize={{ base: "xl", md: "2xl" }} mb="3">
            {title}
        </Heading>
        {children}
    </Box>
);

const Links: FC<{ links: Project["links"] }> = ({ links }) => (
    <Wrap spacing="3">
        {links.map((link, idx) => (
            <WrapItem key={link.href}>
                <Button
                    as="a"
                    href={link.href}
                    {...external}
                    variant={idx === 0 ? "solid" : "secondary"}
                    leftIcon={link.github ? <GitHubIcon aria-hidden /> : undefined}
                >
                    {link.label}
                </Button>
            </WrapItem>
        ))}
    </Wrap>
);

const PageIntro: FC<{ project: Project; meta: string }> = ({ project, meta }) => (
    <Box>
        <Link href="/#work" fontSize="sm" color="fgMuted" fontWeight="400" _hover={{ color: "accent" }}>
            ← Selected work
        </Link>
        <Text mt="8" fontSize="sm" color="fgMuted">
            {meta}
        </Text>
        <Heading as="h1" mt="2" fontSize={{ base: "4xl", md: "5xl" }} lineHeight="1.08">
            {project.title}
        </Heading>
        <Text mt="3" fontSize={{ base: "lg", md: "xl" }} color="fgMuted">
            {project.subtitle}
        </Text>
    </Box>
);

// Cycles through the featured projects so every page ends somewhere useful.
const NextProject: FC<{ id: string }> = ({ id }) => {
    const next = projects[(projects.findIndex((p) => p.id === id) + 1) % projects.length];

    return (
        <Box mt={{ base: 16, md: 20 }}>
            <Divider borderColor="borderSubtle" />
            <Flex justifyContent="space-between" alignItems="baseline" gap="4" pt="6" wrap="wrap">
                <ArrowLink href="/#work" color="fgMuted">
                    All work
                </ArrowLink>
                <Link
                    href={workPath(next.id)}
                    fontFamily="heading"
                    fontSize={{ base: "xl", md: "2xl" }}
                    fontWeight="500"
                    color="inherit"
                    _hover={{ color: "accent" }}
                >
                    Next: {next.title} →
                </Link>
            </Flex>
        </Box>
    );
};

const TrossenCaseStudy: FC<{ project: Project }> = ({ project }) => {
    const caseStudy = project.caseStudy!;
    const [prLink, ...otherLinks] = project.links;

    return (
        <Box as="article">
            <PageIntro project={project} meta={`${project.kind} · ${project.year}`} />
            <Text mt="6" fontSize="lg" lineHeight="1.7" maxW="46rem">
                {project.summary}
            </Text>
            <Button as="a" href={prLink.href} {...external} mt="6" leftIcon={<GitHubIcon aria-hidden />}>
                {prLink.label}
            </Button>

            <Stack spacing={{ base: 12, md: 14 }} mt={{ base: 12, md: 16 }}>
                <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={{ base: 10, lg: 14 }}>
                    <Section title="The problem">
                        <Text lineHeight="1.7">{caseStudy.problem}</Text>
                    </Section>
                    <Section title="My role">
                        <Text lineHeight="1.7">{caseStudy.role}</Text>
                    </Section>
                </SimpleGrid>

                <Section title="Verified outcomes">
                    <SimpleGrid as="ul" listStyleType="none" columns={{ base: 1, md: 3 }} spacing="6" mt="2">
                        {caseStudy.outcomes.map((metric) => (
                            <Box as="li" key={metric.value} borderTop="1px solid" borderColor="borderSubtle" pt="4">
                                <Text fontFamily="heading" fontSize="3xl" lineHeight="1.1">
                                    {metric.value}
                                </Text>
                                <Text mt="2" fontSize="sm" color="fgMuted">
                                    {metric.label}
                                </Text>
                            </Box>
                        ))}
                    </SimpleGrid>
                </Section>

                <Section title="Reliability work">
                    <Text lineHeight="1.7" maxW="46rem" borderLeft="2px solid" borderColor="primary.500" pl="5">
                        {caseStudy.reliability}
                    </Text>
                </Section>

                <Section title="What I worked on">
                    <SimpleGrid columns={{ base: 1, md: 2 }} spacingX="12" spacingY="8" mt="2">
                        {caseStudy.groups.map((group) => (
                            <Box key={group.title}>
                                <Heading
                                    as="h3"
                                    fontFamily="body"
                                    fontSize="md"
                                    fontWeight="600"
                                    letterSpacing="0"
                                    mb="2"
                                >
                                    {group.title}
                                </Heading>
                                <UnorderedList spacing="1.5" ml="5" lineHeight="1.6" color="fgMuted">
                                    {group.items.map((item) => (
                                        <ListItem key={item}>{item}</ListItem>
                                    ))}
                                </UnorderedList>
                            </Box>
                        ))}
                    </SimpleGrid>
                </Section>

                <Section title="How the platform fits together">
                    <FlowDiagram steps={caseStudy.flow} note={caseStudy.flowNote} rowOnLarge />
                </Section>

                <Section title="Stack">
                    <TechList tags={project.tags} />
                    <Box mt="6">
                        <Links links={otherLinks} />
                    </Box>
                </Section>
            </Stack>
            <NextProject id={project.id} />
        </Box>
    );
};

const MajiliCaseStudy: FC<{ project: Project }> = ({ project }) => {
    const study = configs.majiliCaseStudy;

    return (
        <Box as="article">
            <PageIntro project={project} meta={`${project.kind} · ${project.year}`} />
            <Text mt="6" mb="6" fontSize="lg" lineHeight="1.7" maxW={TEXT_WIDTH}>
                {study.intro}
            </Text>
            <Links links={project.links} />

            <SimpleGrid as="dl" columns={{ base: 1, md: 3 }} spacing={{ base: 5, md: 8 }} mt={{ base: 10, md: 12 }}>
                {study.facts.map((fact) => (
                    <Box key={fact.term} borderTop="1px solid" borderColor="borderSubtle" pt="4">
                        <Text as="dt" fontWeight="600">
                            {fact.term}
                        </Text>
                        <Text as="dd" mt="1" fontSize="sm" lineHeight="1.6" color="fgMuted">
                            {fact.text}
                        </Text>
                    </Box>
                ))}
            </SimpleGrid>

            <Box mt={{ base: 8, md: 10 }}>
                <WideFigure figure={study.overview} eager />
            </Box>

            <Stack spacing={{ base: 12, md: 16 }} mt={{ base: 10, md: 14 }}>
                <Section title={study.problem.title}>
                    <Text
                        fontSize="lg"
                        lineHeight="1.7"
                        maxW={TEXT_WIDTH}
                        borderLeft="2px solid"
                        borderColor="primary.500"
                        pl="5"
                    >
                        {study.problem.text}
                    </Text>
                </Section>
                {study.sections.map((section) => (
                    <Section key={section.title} title={section.title}>
                        <Blocks blocks={section.blocks} />
                    </Section>
                ))}
            </Stack>
            <NextProject id={project.id} />
        </Box>
    );
};

const ProjectCaseStudy: FC<{ project: Project }> = ({ project }) => (
    <Box as="article">
        <PageIntro project={project} meta={`${project.kind} · ${project.year}`} />
        {project.image && (
            <Box mt={{ base: 8, md: 10 }}>
                <Shot image={project.image} jpg={project.jpg!} alt={project.alt!} caption={project.credit!} eager />
            </Box>
        )}
        <Text mt={{ base: 8, md: 10 }} fontSize="lg" lineHeight="1.7" maxW="46rem">
            {project.summary}
        </Text>

        <Stack spacing={{ base: 10, md: 12 }} mt={{ base: 10, md: 14 }} maxW="46rem">
            <Section title="The problem">
                <Text lineHeight="1.7">{project.problem}</Text>
            </Section>
            <Section title="What I built">
                <Text lineHeight="1.7">{project.contribution}</Text>
                {project.sections?.map((section) => (
                    <Box key={section.title} mt="7">
                        <Heading as="h3" fontFamily="body" fontSize="md" fontWeight="600" letterSpacing="0" mb="2">
                            {section.title}
                        </Heading>
                        <Text lineHeight="1.7">{section.body}</Text>
                        {section.figure && (
                            <Box mt="5">
                                <Shot {...section.figure} />
                            </Box>
                        )}
                    </Box>
                ))}
            </Section>
            <Section title="Status">
                <Text lineHeight="1.7">{project.status}.</Text>
                {project.note && (
                    <Text mt="2" lineHeight="1.7" color="fgMuted">
                        {project.note}
                    </Text>
                )}
            </Section>
            <Section title="Stack">
                <TechList tags={project.tags} />
            </Section>
            <Links links={project.links} />
        </Stack>
        <NextProject id={project.id} />
    </Box>
);

export const WorkPage: FC<{ project: Project }> = ({ project }) => {
    usePageMeta(`${project.title}: case study | ${configs.common.name}`, project.summary);

    return (
        <Box pt={{ base: 6, md: 10 }}>
            {project.caseStudy ? (
                <TrossenCaseStudy project={project} />
            ) : project.id === "majili" ? (
                <MajiliCaseStudy project={project} />
            ) : (
                <ProjectCaseStudy project={project} />
            )}
        </Box>
    );
};

export const NotFound: FC = () => {
    usePageMeta(`Page not found | ${configs.common.name}`, "This page doesn't exist.");

    return (
        <Box py={{ base: 16, md: 24 }}>
            <Heading as="h1" fontSize={{ base: "3xl", md: "4xl" }}>
                This page doesn’t exist.
            </Heading>
            <Text mt="4" color="fgMuted">
                It may have moved. The work and everything else is on the <Link href="/">home page</Link>.
            </Text>
        </Box>
    );
};
