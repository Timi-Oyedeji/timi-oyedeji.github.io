// ---------------------------------------------------------------------------
// Content types
// ---------------------------------------------------------------------------
//
// Text fields marked "highlightable" accept [[double brackets]] around a short
// phrase. That phrase gets the site's one highlight: a
// pale band behind the phrase. Use it sparingly (one phrase per section at most).
//
// Colours, fonts and spacing live as tokens in src/styles/global.css.

export interface SocialLinks {
  /** Plain address, without "mailto:". */
  email?: string;
  linkedin?: string;
  github?: string;
  googleScholar?: string;
  orcid?: string;
  twitter?: string;
}

export interface Image {
  /** Path relative to /public, e.g. "/images/portrait.jpg". */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Optional responsive sources, e.g. "/a-960.webp 960w, /a-1600.webp 1600w". */
  srcset?: string;
}

export interface ResearchArea {
  title: string;
  description?: string;
  /** Optional supporting image. */
  /**
   * Optional figure. "cover" fills the frame (renders, photographs); "contain"
   * sits a small or cut-out image centred on a quiet plate.
   */
  image?: Image & { fit?: "cover" | "contain" };
  /**
   * Optional short looping clip (muted MP4, about 10 s). Shown instead of the
   * image; plays only while on screen, never under reduced motion, and has a
   * pause button. `poster` is the still shown before and instead of playback.
   */
  video?: { src: string; poster: string; alt: string; width: number; height: number };
  /** Optional figure note under the image: what exactly is being simulated. */
  caption?: string;
}

export interface ResearchGroup {
  /** Groups areas by meaning, e.g. what is modelled vs. how it is solved. */
  title: string;
  areas: ResearchArea[];
}

export interface ProjectVideo {
  /** Local file in /public or an external URL. */
  src: string;
  title: string;
  poster?: string;
}

export interface ProjectBenchmark {
  label: string;
  value: string;
  /** Short note on the set-up, e.g. hardware or problem size. */
  note?: string;
}

export interface Project {
  name: string;
  description: string;
  /** Not displayed; kept for future filtering, e.g. "Scientific software". */
  category?: string;
  coverImage?: Image;
  /** Internal path to a detailed project page, e.g. "/projects/coupledpetsc". */
  page?: string;
  /** Public source code repository. */
  repository?: string;
  /** Any other external link (documentation, website, …). */
  link?: string;
  // Reserved for future detailed project pages; not rendered on the home page.
  videos?: ProjectVideo[];
  benchmarks?: ProjectBenchmark[];
}

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: number | string;
  doi?: string;
  url?: string;
}

export interface ExperienceEntry {
  company: string;
  title: string;
  dateRange: string;
  bullets: string[];
}

export interface EducationEntry {
  school: string;
  degree: string;
  dateRange: string;
  achievements: string[];
}

export interface SiteConfig {
  /** Name without title; used in the header, footer and copyright. */
  name: string;
  /** Academic title shown before the name in the hero, e.g. "Dr.-Ing.". */
  honorific?: string;
  /** Role in sentence case; used in the page title and footer. */
  title: string;
  /** Meta description for search engines and link previews. */
  description: string;
  /** Hero statement (highlightable). */
  introduction?: string;
  /** One or two sentences under the hero statement. */
  summary?: string;
  /** Optional portrait shown in the hero; nothing is rendered when omitted. */
  photo?: Image;
  social: SocialLinks;
  aboutMe: string[];
  /** Tools named in the margin note beside the About text. */
  tools: string[];
  /** One sentence on current work, in the same margin note. */
  currently?: {
    text: string;
    /** Optional link, e.g. "#projects". */
    href?: string;
    linkLabel?: string;
  };
  research: {
    /** Highlightable. */
    intro?: string;
    groups: ResearchGroup[];
  };
  projects: Project[];
  publications: Publication[];
  cv: {
    /**
     * Public path of the CV PDF, relative to /public. The download button is
     * shown only if this file actually exists at build time, so the CV can be
     * added or replaced by dropping a file in place, without code changes.
     */
    pdf?: string;
    /** Optional short text shown at the top of the CV section. */
    intro?: string;
  };
  contact: {
    /** Optional short message shown above the email address. */
    message?: string;
  };
  experience: ExperienceEntry[];
  education: EducationEntry[];
}

// ---------------------------------------------------------------------------
// Site content: single source of truth. Sections, navigation links and social
// links are hidden automatically when their data is empty or omitted.
// ---------------------------------------------------------------------------

export const siteConfig: SiteConfig = {
  name: "Timileyin Oyedeji",
  honorific: "Dr.-Ing.",
  title: "Computational and simulation engineer",
  description:
    "Timileyin Oyedeji is a computational and simulation engineer working on CFD, multiphysics simulation, numerical methods and high-performance computing.",
  introduction:
    "Building [[scalable simulation frameworks]] for complex engineering and physical systems.",
  photo: {
    src: "/images/profile.webp",
    alt: "Portrait of Timileyin Oyedeji",
    width: 600,
    height: 750,
  },
  social: {
    email: "oyedejitimileyindavid@gmail.com",
    linkedin: "https://www.linkedin.com/in/timileyin-oyedeji",
    github: "https://github.com/Timi-Oyedeji",
    googleScholar:
      "https://scholar.google.com/citations?user=BUMHnZ0AAAAJ&hl=en",
  },
  // "Dr.‑Ing." in running text uses a non-breaking hyphen (U+2011) so it never wraps.
  aboutMe: [
    "Hello, I’m Timileyin. I did my PhD (Dr.‑Ing.) at TU Darmstadt, and my work focuses on multiphysics modeling and simulation, computational fluid dynamics (CFD) and the development of numerical solvers.",
    "Much of my work involves building scalable multiphysics simulation software in C++ and Python, using finite volume and finite element methods, phase-field models, and high-performance computing on both CPUs and GPUs.",
  ],
  tools: ["OpenFOAM", "PETSc", "MOOSE", "MPI"],
  currently: {
    text: "Right now I’m developing CoupledPetsc and the coupled branch of phaseFieldFoam.",
    href: "#projects",
    linkLabel: "See the projects",
  },
  research: {
    intro:
      "I am interested in problems where several physical processes are [[strongly coupled]], and in developing the numerical methods and software that make such simulations reliable and efficient at scale.",
    groups: [
      {
        title: "What I model",
        areas: [
          {
            title: "CFD and multiphysics",
            description:
              "Simulating fluid flows and how they interact with other physical processes.",
            caption: "OpenFOAM motorbike benchmark, coloured by velocity magnitude.",
            image: {
              src: "/images/research/cfd-motorbike-1280.webp",
              srcset:
                "/images/research/cfd-motorbike-720.webp 720w, /images/research/cfd-motorbike-1280.webp 1280w",
              alt: "Simulated airflow around a motorbike and rider, coloured by velocity magnitude, with a slow wake trailing behind the rider.",
              width: 1280,
              height: 960,
            },
          },
          {
            title: "Phase-field modeling",
            description:
              "Phase-field models for advanced manufacturing processes and other coupled phenomena.",
            caption:
              "Microstructure and temperature of a particle stack evolving during non-isothermal sintering.",
            video: {
              src: "/images/research/phase-field-sintering.mp4",
              poster: "/images/research/phase-field-sintering-poster.webp",
              alt: "Phase-field simulation of sintering: a three-dimensional block of particles whose necks grow and merge as the structure densifies over time.",
              width: 960,
              height: 720,
            },
          },
        ],
      },
      {
        title: "How I solve it",
        areas: [
          {
            title: "Numerical methods",
            description:
              "Finite volume and finite element discretisation, direct and iterative linear solvers, and nonlinear solution methods.",
          },
          {
            title: "High-performance computing",
            description:
              "Parallel and GPU computing, and scientific software that scales on modern hardware.",
          },
        ],
      },
    ],
  },
  projects: [
    {
      name: "CoupledPetsc",
      category: "Scientific software",
      description:
        "libCoupledPetsc is a generic scientific software framework integrating OpenFOAM and PETSc for scalable, block-coupled multiphysics simulations.",
      repository: "https://bitbucket.org/hmarschall/libcoupledpetsc",
    },
    {
      name: "phaseFieldFoam, coupled branch",
      category: "Phase-field modeling",
      description:
        "Block-coupled solution of multiphase Cahn–Hilliard phase-field models in OpenFOAM. Built on CoupledPetsc.",
      repository: "https://bitbucket.org/hmarschall/phasefieldfoam/src/coupled/",
    },
  ],
  // To be populated with verified information in a later iteration.
  publications: [],
  cv: {
    // Place the approved PDF at public/documents/Oyedeji_CV.pdf to enable the
    // "Download CV" button.
    pdf: "/documents/Oyedeji_CV.pdf",
  },
  contact: {
    message:
      "If you work on multiphysics simulation, numerical methods or scientific software and would like to exchange ideas, collaborate or simply have a chat, get in touch.",
  },
  experience: [],
  education: [],
};
