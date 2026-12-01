// Content data - every item in every section.
//
// featured: true  -> shows on the home page overview (Selected work / writing /
//                    Recognition / Off the clock), gets a "★ Featured" badge and
//                    sorts to the top of its section page. false -> normal.
// To feature / unfeature something, just flip this flag.
const contentData = {
    write: [
        {
            featured: true,
            tag: "Talk notes",
            title: "Data \"versus\" Gut",
            date: "1 Mar 2026",
            source: "Originally on LinkedIn",
            description: "It's not data versus gut, it's data and gut. When to trust which, from my eChai Ventures talk.",
            file: "content/write/data-versus-gut.html",
            discuss: { linkedin: "https://www.linkedin.com/pulse/data-versus-gut-shilpi-agrawal-eccpc/" }
        },
        {
            featured: true,
            tag: "Thread",
            title: "How to support someone in their grief",
            date: "11 Jul 2021",
            source: "X",
            description: "What I learned the hard way about showing up for someone who's grieving.",
            url: "https://x.com/shilpiagrawal55/status/1414024622354231296"
        },
        {
            featured: false,
            tag: "Article",
            title: "Confirmation Bias (Stories We Tell Ourselves Matter)",
            date: "30 Dec 2024",
            source: "Originally on iamshilpi.com",
            description: "The stories we tell ourselves about what we can't do, and how they quietly come true.",
            file: "content/write/confirmation-bias.html"
        },
        {
            featured: false,
            tag: "Article",
            title: "My Ways To Deal With Imposter Syndrome",
            date: "15 Jun 2021",
            source: "Originally on iamshilpi.com",
            description: "What I do when I feel I don't deserve what I got: accept the lemon, then decide what's next.",
            file: "content/write/imposter-syndrome.html"
        },
        {
            featured: false,
            tag: "Article",
            title: "COVID-19 Basics 101",
            date: "5 Feb 2021",
            source: "Originally on iamshilpi.com",
            description: "A plain-language guide: what the disease is, how to measure it, how it's treated, what you can do.",
            file: "content/write/covid.html"
        },
        {
            featured: false,
            tag: "Article",
            title: "Why I Avoid LinkedIn",
            date: "5 Oct 2020",
            source: "Originally on iamshilpi.com",
            description: "Why I nudge people to reach me anywhere but LinkedIn.",
            file: "content/write/why-i-avoid-linkedin.html"
        },
        {
            featured: false,
            tag: "Article",
            title: "Auf Wiedersehen, Gurgaon!",
            date: "17 Mar 2019",
            source: "Originally on Instagram",
            description: "A goodbye note to Gurgaon, and the people who made it home, as I moved to Bangalore.",
            file: "content/write/auf-wiedersehen-gurgaon.html"
        },
        {
            featured: false,
            tag: "Poem",
            title: "Who Am I?",
            date: "18 Feb 2018",
            source: "Originally on iamshilpi.com",
            description: "A long poem, written with Shaista, about the jumbled existential questions we usually ignore.",
            file: "content/write/who-am-i.html"
        },
        {
            featured: false,
            tag: "Poem",
            title: "Nirbhaya",
            date: "20 Feb 2012",
            source: "Originally on iamshilpi.com",
            description: "A poem telling one young girl's story of the harassment so many women in India face.",
            file: "content/write/nirbhaya.html"
        }
    ],
    // Projects. Card shows: thumbnail, title, "COMPANY · YEARS", one-line outcome.
    // TODO (Shilpi): years, outcomes, thumbnails (e.g. images/projects/<name>.jpg),
    // and a write-up (file: "content/build/<name>.html") for each.
    build: [
        {
            featured: true,
            title: "ShareChat notifications",
            company: "ShareChat · Moj",
            years: "TODO years",
            outcome: "Owned push notifications: over a billion a day to 340M users.",
            thumbnail: "",   // TODO image
            description: "TODO: a short write-up of the notifications work."
        },
        {
            featured: true,
            title: "EPIC clinic chain",
            company: "EPIC World",
            years: "TODO years",
            outcome: "TODO: one-line outcome.",
            thumbnail: "",   // TODO image
            description: "TODO: a short write-up of the clinic chain work."
        },
        {
            featured: true,
            title: "ArguMend",
            company: "TODO company",
            years: "TODO years",
            outcome: "TODO: one-line outcome.",
            thumbnail: "",   // TODO image
            description: "TODO: a short write-up of ArguMend."
        }
    ],
    paint: [
        {
            featured: false,
            title: "How I restarted my painting journey",
            date: "5 Feb 2026",
            source: "Personal Collection",
            description: "tldr : I used to draw and paint as a kid, but somehow stopped it in adulthood I started again in 2025 and I'm loving it."
        }
    ],
    travel: [
        {
            featured: false,
            title: "Travel Destination",
            date: "5 Dec 2025",
            source: "Travel Blog",
            description: "My travel experience. Description Description Description Description Description"
        }
    ],
    comedy: [
        {
            featured: false,
            title: "Comedy Show",
            date: "1 Dec 2025",
            source: "Local Venue",
            description: "Description of my standup performance. Description Description Description Description Description"
        }
    ],
    dance: [
        {
            featured: false,
            title: "Dance Performance",
            date: "18 Nov 2025",
            source: "Dance Studio",
            description: "Description of my dance performance. Description Description Description Description Description"
        }
    ],
    readwatch: [
        {
            featured: false,
            title: "Book or Movie Title",
            date: "25 Nov 2025",
            source: "Personal",
            description: "Description of what I read or watched. Description Description Description Description Description"
        }
    ],
    brag: [
        {
            featured: true,
            tag: "Award",
            title: "Inc42's 50 Coolest Women",
            date: "2021",
            source: "Inc42",
            description: "TODO: one line, and add url: to the Inc42 article."
        },
        {
            featured: true,
            tag: "Talk",
            title: "Speaker: Data vs. Gut in Product Building and Growth",
            date: "28 Feb 2026",
            source: "eChai Ventures, Bengaluru",
            description: "Spoke at eChai Ventures Bengaluru on when to trust data and when to trust your gut.",
            url: "https://echai.ventures/events/product-growth-playbook-insights-from-top-product-leaders-and-founders-bengaluru-edition-feb-28-2026"
        },
        {
            featured: true,
            tag: "Talk",
            title: "Product School talk",
            date: "TODO date",
            source: "Product School",
            description: "TODO: talk title, one line, and url: to the recording."
        }
    ]
};


// "What people say" - shown at the top of the I brag section.
// quote: their words (no quote marks needed - they're added automatically)
// role:  their role + how you know them, e.g. "PM at Acme, worked with me on X"
// link:  optional - their LinkedIn, makes the name clickable
// Ask people before using their words. Delete these two placeholders.
const testimonials = [
    {
        quote: "Placeholder: paste a recommendation here.",
        name: "Person Name",
        role: "Their role, how you worked together",
        link: ""
    },
    {
        quote: "Placeholder: a second quote.",
        name: "Another Person",
        role: "Their role"
    }
];
