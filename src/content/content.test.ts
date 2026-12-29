import { existsSync } from "fs";

import { Block, Figure } from "pages/work/Blocks";
import { configs } from "shared/content/Content";

const allText = JSON.stringify(configs);

test("featured work and research appear in the agreed order", () => {
    expect(configs.featuredProjects.map((p) => p.id)).toEqual([
        "trossen-cloud",
        "majili",
        "joblens",
        "moment",
        "next-move",
        "photographs",
    ]);
    expect(configs.otherProjects.map((p) => p.id)).toEqual([
        "energy-efficient-llm",
        "trip-planner",
        "vacant-buildings",
        "visisolve",
    ]);
});

test("Trossen Cloud is labeled professional work, not a side project", () => {
    expect(configs.featuredProjects[0].kind).toMatch(/Professional work/);
});

test("no stale employment or student-status claims", () => {
    const trossen = configs.about.experiences.find((e) => e.company === "Trossen Robotics");
    expect(trossen?.duration).not.toMatch(/Present/i);
    expect(allText).not.toMatch(/currently (pursuing|enrolled|working at)|Data Analyst Intern/i);
});

test("removed projects and unconfirmed details stay off the page", () => {
    expect(allText).not.toMatch(/Superhero Wordle|Spotify Hit Harbor|Annadatha/);
    expect(allText).not.toMatch(/GPA/);
    expect(allText).not.toMatch(/\(?\d{3}\)?[-. ]?\d{3}[-. ]?\d{4}/); // phone numbers
});

test("unpublished testimonials carry no quote text (the JSON ships in the public bundle)", () => {
    const { published, items } = configs.testimonials;
    expect(published || items.every((item) => item.quote === "")).toBe(true);
});

test("Trossen case study links the merged PR and keeps metrics as verified", () => {
    const trossen = configs.featuredProjects[0];
    expect(trossen.links[0].href).toBe("https://github.com/TrossenRobotics/trossen_cloud_cli/pull/15");
    expect(allText).not.toMatch(/457 ?(→|->) ?1/);
    expect(allText).not.toMatch(/106 merged|merged PRs/i); // unverifiable from public repos
    expect(JSON.stringify(configs.otherProjects)).not.toMatch(/69%/); // raw values: 8.7 → 3.2 GB = 63%
});

test("every featured project has the fields its preview card and case study page need", () => {
    configs.featuredProjects.forEach((p) => {
        expect(p.summary).toMatch(/\w/);
        expect(p.tags.length).toBeGreaterThan(0);
        expect(p.links.length).toBeGreaterThan(0);
    });
    configs.featuredProjects.slice(1).forEach((p) => {
        expect(p.image).toMatch(/\.webp$/);
        expect(p.statusShort).toMatch(/\w/);
        if (p.id === "majili") return; // long case study in its own file, checked below
        expect(p.problem).toMatch(/\w/);
        expect(p.contribution).toMatch(/\w/);
        expect(p.sections?.length).toBeGreaterThan(1); // case pages split the build story into sections
    });
    expect(configs.featuredProjects[0].caseStudy?.outcomes).toHaveLength(3);
});

test("Majili is described as it ships: pre-release, no Apple Health, AI help stated", () => {
    const majili = configs.featuredProjects.find((p) => p.id === "majili")!;
    const study = configs.majiliCaseStudy;
    expect(majili.status).toBe("Pre-release");
    expect(JSON.stringify(majili)).not.toMatch(/Health/);
    expect(study.intro).toMatch(/AI coding agents/);
    expect(JSON.stringify(study)).toMatch(/postponed Apple Health/);
    expect(study.sections).toHaveLength(9);
    study.sections.forEach((s) => s.blocks.forEach((b) => expect(Object.keys(b)).toHaveLength(1)));
});

test("every Majili figure exists and has alt text and a caption", () => {
    const { overview, sections } = configs.majiliCaseStudy;
    const blocks: Block[] = sections.flatMap((s) => s.blocks as Block[]);
    const figures = [overview, ...blocks.flatMap((b) => b.figure ?? [])];
    expect(figures).toHaveLength(8);
    figures.forEach((f: Figure) => {
        [f.image, ...(f.jpg ? [f.jpg] : [])].forEach((path) => expect(existsSync(`public${path}`)).toBe(true));
        expect(f.alt).toMatch(/\w/);
        expect(f.caption).toMatch(/\w/);
    });
});
