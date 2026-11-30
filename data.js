// Content data - Easy to modify and add new items
const contentData = {
    write: [
        {
            title: "Data \"versus\" Gut",
            date: "1 Mar 2026",
            source: "Originally on LinkedIn",
            description: "Your intuition is your past experience talking. Sometimes your past has never seen what's coming. It's not data VERSUS gut. It's data AND gut.",
            file: "content/write/data-versus-gut.html",
            discuss: { linkedin: "https://www.linkedin.com/pulse/data-versus-gut-shilpi-agrawal-eccpc/" }
        },
        {
            title: "Confirmation Bias (Stories We Tell Ourselves Matter)",
            date: "30 Dec 2024",
            source: "Originally on iamshilpi.com",
            description: "“The only thing standing between you and your goal is the bullshit story you keep telling yourself as to why you can't achieve it.” ― Jordan Belfort. Confirmation bias is like a swamp you don't realise you're in. Confirmation bias is everywhere, we're just too blind to see it. Once we see it, we're too stuck in the swamp to be able to pull ourselves out.",
            file: "content/write/confirmation-bias.html"
        },
        {
            title: "My Ways To Deal With Imposter Syndrome",
            date: "15 Jun 2021",
            source: "Originally on iamshilpi.com",
            description: "Do you sometimes doubt your skills or competence? Do you feel like an imposter or fraud when you achieve something, like someday they would find out that you're not good enough?",
            file: "content/write/imposter-syndrome.html"
        },
        {
            title: "COVID-19 Basics 101",
            date: "5 Feb 2021",
            source: "Originally on iamshilpi.com",
            description: "Basic information on covid hopefully you won't need. What is the disease? How do I measure? What is the cure? What can I do? Aim is to share and increase awareness and help if possible.",
            file: "content/write/covid.html"
        },
        {
            title: "Why I Avoid LinkedIn",
            date: "5 Oct 2020",
            source: "Originally on iamshilpi.com",
            description: "Whenever somebody has to connect professionally, they provide their LinkedIn details. I, on the contrary, tend to recommend people to avoid LinkedIn to get in touch with me. I often get asked the reason for this.",
            file: "content/write/why-i-avoid-linkedin.html"
        },
        {
            title: "Auf Wiedersehen, Gurgaon!",
            date: "17 Mar 2019",
            source: "Originally on Instagram",
            description: "This is a short personal note I wrote when I moved to Bangalore from Gurgaon. Gurgaon, of course, has always topped the pollution charts but this note summarizes what it meant for me.",
            file: "content/write/auf-wiedersehen-gurgaon.html"
        },
        {
            title: "Who Am I?",
            date: "18 Feb 2018",
            source: "Poem · originally on iamshilpi.com",
            description: "A long poem written by Shaista and I depicting the haphazard, clogged, jumbled up internal existential crisis. It's an attempt to ask the moral, philosophical and ethical questions.",
            file: "content/write/who-am-i.html"
        },
        {
            title: "Nirbhaya",
            date: "20 Feb 2012",
            source: "Poem · originally on iamshilpi.com",
            description: "A poem written by me telling the story of a young girl. 'Nearly four out of five women in India have faced public harassment', said a survey by ActionAid UK in 2016.",
            file: "content/write/nirbhaya.html"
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
