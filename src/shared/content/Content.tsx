import common from "content/common/common.json";
import landing from "content/landing/landing-config.json";
import featuredProjects from "content/featured-projects/featured-projects-config.json";
import majiliCaseStudy from "content/featured-projects/majili-case-study.json";
import otherProjects from "content/other-projects/other-projects-config.json";
import about from "content/about/about-config.json";
import testimonials from "content/testimonials/testimonials.json";

// ponytail: copy lives in bundled JSON (no runtime fetch), so text renders with the first paint.
export const configs = {
    common,
    landing,
    featuredProjects,
    majiliCaseStudy,
    otherProjects,
    about,
    testimonials,
};
