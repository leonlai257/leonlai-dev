export type Contribution = {
    id: string;
    title: string;
    work: string;
    impact: string;
    pending?: boolean;
};

export type ExperienceSummary = {
    slug: string;
    employer: string;
    title: string;
    period: string;
};

// Reusable detail components accept caller-supplied content; no drafts live here.
export type Experience = ExperienceSummary & {
    context: string;
    technologies: string[];
    contributions: Contribution[];
};

// Employer, title, dates, and order match the supplied CV, including overlapping roles.
// Unapproved narratives and their original metadata are archived outside src.
export const experience: ExperienceSummary[] = [
    {
        slug: 'royal-bank-of-canada',
        employer: 'Royal Bank of Canada, Canada',
        title: 'Senior Full-Stack Developer',
        period: 'Sep 2024 - Present',
    },
    {
        slug: 'freelance',
        employer: 'Freelance',
        title: 'Full-Stack Developer',
        period: 'Feb 2023 - Sep 2024',
    },
    {
        slug: 'gusto-collective',
        employer: 'Gusto Collective',
        title: 'Full-Stack Developer',
        period: 'Oct 2022 - May 2023',
    },
    {
        slug: 'aigniter-technology',
        employer: 'Aigniter Technology Limited',
        title: 'Software Engineer',
        period: 'Sep 2021 - Oct 2022',
    },
    {
        slug: 'cuhk',
        employer: 'The Chinese University of Hong Kong',
        title: 'Mixed Reality Developer',
        period: 'Oct 2019 - Feb 2022',
    },
];
