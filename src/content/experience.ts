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

// Dates are month-granular in the CV. Merge intervals so concurrent roles
// contribute calendar time only once, and gaps never count as experience.
export function getExperienceYears(roles: Pick<ExperienceSummary, 'period'>[], now = new Date()): number {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const timestamp = (value: string) => {
        if (value === 'Present') return now.getTime();
        const [month, year] = value.split(' ');
        return Date.UTC(Number(year), months.indexOf(month), 1);
    };
    const intervals = roles.map(({ period }) => {
        const [start, end] = period.split(' - ');
        return [timestamp(start), Math.min(timestamp(end), now.getTime())];
    }).filter(([start, end]) => end > start).sort((a, b) => a[0] - b[0]);
    let total = 0;
    let coveredUntil = 0;
    for (const [start, end] of intervals) {
        total += Math.max(0, end - Math.max(start, coveredUntil));
        coveredUntil = Math.max(coveredUntil, end);
    }
    return total / (365.2425 * 24 * 60 * 60 * 1000);
}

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
