// Review copy here without changing layout. The homepage headline, introduction,
// and About story are approved; role narratives remain provisional.
// Only CV headers live in experience.ts; unapproved role drafts are archived in docs/drafts.
export const portfolio = {
    site: {
        title: 'Engineering portfolio',
        description: 'Senior software development, backend engineering, and production delivery.',
        skipLabel: 'Skip to content',
        introNavigationLabel: 'Explore the portfolio',
        scrollNavigationLabel: 'On this page',
        homeLabel: 'Back to the start',
        navigation: [
            { label: 'Work', href: '/#work' },
            { label: 'About', href: '/#about' },
            { label: 'Contact', href: '/#contact' },
        ],
    },
    sections: {
        work: { title: 'Work' },
        about: { title: 'About' },
        contact: { title: 'Start a conversation', description: 'For engineering opportunities, thoughtful projects, or an exchange of ideas.' },
    },
    actions: { work: 'Explore the work', contact: 'Get in touch', back: 'All work' },
    workPage: { eyebrow: 'Experience', title: 'Work & experience', description: 'A record of employers, roles, and dates.' },
    notFound: { title: 'Nothing at this address.', description: 'This page does not exist or has been retired during the rebuild.', action: 'Back to the portfolio' },
    role: 'Senior Software Developer',
    // Neutral placeholder until the public display name or alias is approved.
    displayName: 'Leon Lai',
    greeting: 'Hello, I\'m',
    scrollPrompt: 'A little further down',
    headline: 'Always curious\nabout how things work.',
    introduction:
        'I build software and ask the important questions,\neven about the smallest things.',

    about: {
        paragraphs: [
            'Fun fact about me: I\'ve been gaming since I was 3 — 3D Pinball was awesome. Having grown up playing video games, I became curious about how they were made and wanted to one day build my own. I eventually did that in high school, earning a merit award in a local game development competition with a game I built in Unity.',
            'I studied Financial Technology at university and worked on mixed reality applications in Unity before gradually finding my way into full-stack development.',
            'Earlier in my career, I explored the visual side of web development, building interactive web experiences and experimenting with 3D graphics. My focus has since shifted towards backend systems, databases, and infrastructure. I enjoy taking end-to-end technical ownership of what I build, from early technical decisions through to delivery.',
            'What has stayed consistent is my curiosity about how things work. I enjoy taking things apart, understanding the decisions behind them, and seeing how individual pieces come together.',
            'That curiosity extends beyond technology. Exploring storytelling and music production has given me a deeper appreciation for the craftsmanship behind my favourite books and music.',
            'I\'ve come to enjoy understanding how things work just as much as creating them.',
        ],
        albumTitle: 'Moon Safari',
        albumArtist: 'Air',
        albumLabel: 'Fav album:',
    },
    contacts: [
        { label: 'Email', href: 'mailto:leonlai257@gmail.com' },
        { label: 'GitHub', href: 'https://github.com/leonlai257' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/leonlai257/' },
    ],
};
