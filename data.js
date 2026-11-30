// Content data - Easy to modify and add new items
const contentData = {
    write: [
        {
            title: "Confirmation Bias (Stories We Tell Ourselves Matter)",
            date: "30 Dec 2024",
            source: "Originally on iamshilpi.com",
            description: "“The only thing standing between you and your goal is the bullshit story you keep telling yourself as to why you can't achieve it.” ― Jordan Belfort. Confirmation bias is like a swamp you don't realise you're in. Confirmation bias is everywhere, we're just too blind to see it. Once we see it, we're too stuck in the swamp to be able to pull ourselves out.",
            file: "content/write/confirmation-bias.html"

        },
        {
            title: "Another article title",
            date: "10 Dec 2025",
            source: "Originally on Linkedin",
            description: "Description Description Description Description Description Description Description Description Description Description",
            url: "https://linkedin.com/posts/example2" // Add URL to make tile clickable
        }
    ],
    build: [
        {
            title: "Project Name",
            date: "15 Nov 2025",
            source: "GitHub",
            description: "A description of the project I built. Description Description Description Description Description"
        }
    ],
    paint: [
        {
            title: "How I restarted my painting journey",
            date: "5 Feb 2026",
            source: "Personal Collection",
            description: "tldr : I used to draw and paint as a kid, but somehow stopped it in adulthood I started again in 2025 and I'm loving it."
        }
    ],
    travel: [
        {
            title: "Travel Destination",
            date: "5 Dec 2025",
            source: "Travel Blog",
            description: "My travel experience. Description Description Description Description Description"
        }
    ],
    comedy: [
        {
            title: "Comedy Show",
            date: "1 Dec 2025",
            source: "Local Venue",
            description: "Description of my standup performance. Description Description Description Description Description"
        }
    ],
    dance: [
        {
            title: "Dance Performance",
            date: "18 Nov 2025",
            source: "Dance Studio",
            description: "Description of my dance performance. Description Description Description Description Description"
        }
    ],
    readwatch: [
        {
            title: "Book or Movie Title",
            date: "25 Nov 2025",
            source: "Personal",
            description: "Description of what I read or watched. Description Description Description Description Description"
        }
    ],
    brag: [
        {
            title: "Achievement Title",
            date: "30 Nov 2025",
            source: "Personal",
            description: "Something I'm proud of. Description Description Description Description Description"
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
