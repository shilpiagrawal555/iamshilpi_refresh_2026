// Content data - every item in every section.
//
// featured: true  -> shows on the home page overview (Selected work / writing /
//                    Recognition / Off the clock), gets a "★ Featured" badge and
//                    sorts to the top of its section page. false -> normal.
// To feature / unfeature something, just flip this flag.
//
// draft: true    -> hidden everywhere (section pages, home, direct links).
//                   Add ?preview=1 to the address to see drafts.
//
// Two special item types (type: "..."):
//   type: "testimonial"  (in brag)  - quote, name, role ("Role, Company"), link (optional LinkedIn URL)
//                                     featured ones show under "What people say" on the home page
//   type: "photo"        (in paint, dance, comedy, travel) - image (or images: [...]), title (also the alt text),
//                                     date, place, description (optional), alt (used only if there's no title),
//                                     focus (optional, which part stays in the 4:5 crop, e.g. "15% 50%")
//                                     featured ones show under "Off the clock" on the home page (max 4),
//                                     captioned "[emoji] [Section] · see all →" automatically
// Small site-wide settings
const siteSettings = {
    // Short line under the home page intro, shown as "Currently: <this>".
    // Leave empty ("") to hide it. e.g. "building ArguMend, painting on weekends"
    currently: ""
};

// Optional one-line intro at the top of each section page (hidden while empty)
const sectionIntros = {
    build: "",
    write: "",
    paint: "",
    travel: "",
    comedy: "",
    dance: "",
    readwatch: "",
    brag: ""
};

const contentData = {
    write: [
        {
            featured: false,
            tag: "Tweets",
            title: "Collection of My Tweets",
            date: "2020 – 2026",
            source: "X",
            description: "A few of my tweets over the years, mostly me noticing product and UX things in everyday apps.",
            slug: "tweets",
            file: "content/write/tweets.html",
            thumbnail: "content/write/media/tweets/avatar.jpg"   // X profile picture
        },
        {
            featured: false,
            tag: "Talk notes",
            title: "Data \"versus\" Gut",
            date: "1 Mar 2026",
            source: "Originally on LinkedIn",
            description: "It's not data versus gut, it's data and gut. When to trust which, from my eChai Ventures talk.",
            file: "content/write/data-versus-gut.html",
            discuss: { linkedin: "https://www.linkedin.com/pulse/data-versus-gut-shilpi-agrawal-eccpc/" }
        },
        {
            featured: false,
            tag: "Thread",
            title: "How to support someone in their grief",
            date: "11 Jul 2021",
            source: "X",
            description: "What I learned the hard way about showing up for someone who's grieving.",
            file: "content/write/grief.html",
            discuss: { x: "https://x.com/shilpiagrawal55/status/1414024622354231296" }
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
    // TODO (Shilpi): thumbnails (e.g. images/projects/<name>.jpg) and a write-up
    // (file: "content/build/<name>.html") for each.
    build: [
        {
            featured: true,
            title: "Building for Bharat",
            company: "ShareChat & Moj",
            years: "Mar 2019 – Oct 2021",
            outcome: "Led push notifications for ShareChat and Moj, a billion a day, and worked with the creators behind the content.",
            slug: "sharechat",
            file: "content/build/sharechat.html",
            thumbnail: "content/build/media/sharechat-team-mural.jpeg"   // the hero image; card picture on the I build stuff page
        },
        {
            featured: true,
            title: "Where should we grow next?",
            company: "EPIC World",
            years: "Feb 2024 – Oct 2025",
            outcome: "Built EPIC Intelligence from scratch: location data that helps businesses decide where to open branches, place relationship managers and price products in India's smaller towns.",
            slug: "epic",
            file: "content/build/epic.html",
            thumbnail: "content/build/media/epic-card.png"   // the hero image without its black background; card picture on home and the I build stuff page
        },
        {
            featured: true,
            title: "Wall of Appreciation",
            company: "Side project",
            years: "2026",
            outcome: "A home for the gratitude you give and receive, like LinkedIn recommendations but far less formal.",
            slug: "wall-of-appreciation",
            file: "content/build/wall-of-appreciation.html",
            thumbnail: "content/build/media/woa-home.jpg"
        },
        {
            featured: true,
            title: "Bringing Intercom Surveys to mobile",
            company: "Intercom",
            years: "Nov 2021 – Oct 2022",
            outcome: "Led Surveys, the Messenger redesign and rich push on Intercom's iOS and Android SDKs, used by 25K+ businesses.",
            slug: "intercom",
            featureImage: "content/build/media/intercom-surveys-1-poster.jpg",   // picture in the home "Featured work" card: a survey on a phone (the hero's text gets cut off there)
            file: "content/build/intercom.html",
            thumbnail: "content/build/media/intercom-surveys-hero.png"   // the hero image; card picture on the I build stuff page
        },
        {
            featured: false,
            title: "Go paperless with your receipts",
            company: "FinTech Startup",
            years: "2023",
            outcome: "Designed MVP and wireframes for a Dubai based fintech startup consolidating receipts digitally and merchant portal.",
            slug: "paperless-receipts",
            featureImage: "content/build/media/receipts-onboarding-flow.png",   // picture in the home "Featured work" card (cleaner than the thumbnail there)
            file: "content/build/paperless-receipts.html",
            thumbnail: "content/build/media/receipts-home.jpg"
        },
        {
            featured: false,
            title: "ArguMend",
            company: "Side project",
            years: "2026",
            outcome: "Helps couples work through fights with relationship research, not an AI that takes sides.",
            slug: "argumend",
            file: "content/build/argumend.html",
            thumbnail: "content/build/media/argumend-login.png"   // the hero image; card picture on the I build stuff page
        },
        {
            featured: false,
            title: "CraveCheck",
            company: "Side project",
            years: "2026",
            outcome: "A pause before you order food on impulse: open Swiggy and first see a dish you could make at home.",
            slug: "cravecheck",
            file: "content/build/cravecheck.html",
            thumbnail: "content/build/media/cravecheck-card.jpg"   // a still of the barrier screen from the demo video
        },
        {
            featured: false,
            title: "Simple Exam Timer",
            company: "Side project",
            years: "2026",
            outcome: "A free timer for exam practice that shows how long you spend on each question.",
            slug: "simple-exam-timer",
            file: "content/build/simple-exam-timer.html",
            thumbnail: "content/build/media/examtimer-home.png"   // the hero image; card picture on the I build stuff page
        },
        {
            featured: false,
            title: "Smart Career Center",
            company: "VMock",
            years: "Sep 2017 – Mar 2019",
            outcome: "My first product job: helping a career platform used by 200+ universities",
            slug: "vmock",
            file: "content/build/vmock.html",
            thumbnail: "content/build/media/vmock-career-center-1.png"   // the hero image; card picture on the I build stuff list
        },
        {
            featured: false,
            title: "Sizing a market nobody believed in",
            company: "Zinnov",
            years: "2017",
            outcome: "Designed the research and built the estimate that sized India's homemaker reseller market for Meesho, before their Series A.",
            slug: "zinnov",
            file: "content/build/zinnov.html",
            thumbnail: "content/build/media/zinnov-summary.jpg"   // card picture: the study summary
        },
        // TODO (Shilpi): paste the remaining (non-featured) projects here, same fields
        // with featured: false - e.g.
        // { featured: false, title: "", company: "", years: "", outcome: "", thumbnail: "" },
    ],
    paint: [
        {
            // Section photo for now: swap in another image + alt any time
            type: "photo",
            featured: true,
            image: "images/paint.jpg",
            title: "",   // TODO: title (also the alt text)
            date: "",    // TODO
            place: "",   // TODO
            alt: "Shilpi with one of her paintings",
            description: ""   // optional one line under the photo
        },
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
            // Section photo for now: swap in another image + alt any time
            type: "photo",
            featured: true,
            image: "images/travel.jpg",
            title: "",   // TODO: title (also the alt text)
            date: "",    // TODO
            place: "",   // TODO
            alt: "Shilpi travelling",
            description: ""   // optional one line under the photo
        },
        {
            draft: true,   // placeholder
            featured: false,
            title: "Travel Destination",
            date: "5 Dec 2025",
            source: "Travel Blog",
            description: "My travel experience. Description Description Description Description Description"
        }
    ],
    comedy: [
        {
            // Section photo for now: swap in another image + alt any time
            type: "photo",
            featured: true,
            image: "images/comedy.jpg",
            title: "",   // TODO: title (also the alt text)
            date: "",    // TODO
            place: "",   // TODO
            alt: "Shilpi on stage doing standup",
            description: "",  // optional one line under the photo
            focus: "12% 50%"
        },
        {
            draft: true,   // placeholder
            featured: false,
            title: "Comedy Show",
            date: "1 Dec 2025",
            source: "Local Venue",
            description: "Description of my standup performance. Description Description Description Description Description"
        }
    ],
    dance: [
        {
            // Section photo for now: swap in another image + alt any time
            type: "photo",
            featured: true,
            image: "images/dance.jpg",
            title: "",   // TODO: title (also the alt text)
            date: "",    // TODO
            place: "",   // TODO
            alt: "Shilpi dancing",
            description: ""   // optional one line under the photo
        },
        {
            draft: true,   // placeholder
            featured: false,
            title: "Dance Performance",
            date: "18 Nov 2025",
            source: "Dance Studio",
            description: "Description of my dance performance. Description Description Description Description Description"
        }
    ],
    readwatch: [
        {
            draft: true,   // placeholder
            featured: false,
            title: "Book or Movie Title",
            date: "25 Nov 2025",
            source: "Personal",
            description: "Description of what I read or watched. Description Description Description Description Description"
        }
    ],
    brag: [
        // Used on the HOME page (Recognition + What people say). The I brag
        // page itself is built from \`bragPage\` below.
        {
            type: "testimonial",
            featured: true,
            quote: "I worked with Shilpi on a couple of projects during my time at VMock. Her optimistic attitude often contributed to positive energy within the team, particularly while tackling tough problems. She seldom runs out of ideas on how to go about getting to better than the current solutions. Despite not having a CS background, it was amazingly easy to discuss and brainstorm the technical aspects of the projects with her. Her capabilities as a person owning and driving a project early in the career stood out to me. She'd be a great asset to any product team.",
            name: "Kunal Jain",
            role: "Deep Learning Engineer at NVIDIA",
            context: "Worked with me on the same team at VMock, 2020"
        },
        {
            type: "testimonial",
            featured: false,
            quote: "Incredibly data-driven, with sharp product instincts.",
            name: "Nikhil Dixit",
            role: "Chief of Staff and Lead Solution Deployment, EPIC Intelligence"
        },
        {
            featured: true,
            tag: "Award",
            title: "50 Coolest Women in India's Product Ecosystem",
            date: "2021",
            source: "Inc42",
            description: "Named among Inc42's 50 Coolest Women in India's Product Ecosystem.",
            url: "https://inc42.com/features/the-50-coolest-women-in-indias-product-ecosystem/",
            // home Recognition card: a little swipeable strip, my card first, then the full list
            images: ["content/brag/media/inc42-shilpi.jpg", "content/brag/media/inc42-coolest-women.jpg"],
            note: "For a moment, I had imposter syndrome. Then I thought: I am cool. I am a woman. And I am a Product Manager who loves building products."
        },
        {
            featured: false,
            tag: "Talk",
            title: "Speaker, Data vs Gut in Product Building",
            date: "28 Feb 2026",
            source: "eChai Ventures",
            description: "Spoke at eChai Ventures Bengaluru on when to trust data and when to trust your gut.",
            url: "https://www.linkedin.com/pulse/data-versus-gut-shilpi-agrawal-eccpc/"
        },
        {
            featured: false,
            tag: "Talk",
            title: "Guest webinar speaker",
            date: "2022",
            source: "Product School",
            description: "Guest webinar speaker at Product School."
        }
    ]
};

// I paint page: the paintings, in order (from "Website Content (1).docx").
// No cards - each painting shows large with its caption underneath.
//   progress: in-progress photos (sketch to finish); the finished painting is added at the end
//   extra:    a second, smaller photo shown with that painting
// Leave caption "" to show a painting without one.
const paintings = [
    { image: "painting-01.jpg", caption: "I made this for a cousin sister who has 2 cats, Friday and Jarvis" },
    { image: "painting-02.jpg", caption: "I find painting landscapes with clouds beautiful. Probably one of my fastest paintings, might be under 30 min." },
    { image: "painting-03.jpg", caption: "Made this for two friends who got engaged on this day" },
    { image: "painting-04.jpg", caption: "Harry Potter painting, made for a Potterhead friend who had her baby shower" },
    { image: "painting-05.jpg", caption: "Made as a parting gift for EPIC World. I gave the named ones to the team, and the unnamed ones were grabbed from the cafeteria, first come, first served 🙂",
      extra: { image: "painting-17.jpg", caption: "Up close: six of the tiny canvases from the EPIC World set." } },
    { image: "painting-06.jpg", caption: "My first painting when I restarted proper painting as an adult" },
    { image: "painting-07.jpg", caption: "Diwali: a diya on a lotus, with lights." },
    { image: "painting-08.jpg", caption: "Painted Amsterdam after visiting Copenhagen and being smitten by its beauty.",
      progress: ["progress-08-1.jpg", "progress-08-2.jpg", "progress-08-3.jpg"] },
    { image: "painting-09.jpg", caption: "Four black cats on yellow." },
    { image: "painting-10.jpg", caption: "A woman with sunglasses and a black cat.",
      progress: ["progress-10-1.jpg"],
      extra: { image: "painting-18.jpg", caption: "Me with the finished painting." } },
    { image: "painting-11.jpg", caption: "Ganesha, painted on the Ganesha Chaturthi festival." },
    { image: "painting-12.jpg", caption: "Coit Tower, San Francisco. Painted with watercolour at an Airbnb Experience workshop in SF." },
    { image: "painting-13.jpg", caption: "Could not help but paint the beautiful Bengaluru pink season, primarily pink trumpet trees (Tabebuia rosea), often nicknamed Bengaluru's cherry blossoms",
      extra: { image: "painting-19.jpg", caption: "Me with my pink Bengaluru auto rickshaw painting." } },
    { image: "painting-14.jpg", caption: "Struggling with human paintings, but we’ll get there",
      progress: ["progress-14-1.jpg"] },
    { image: "painting-15.jpg", caption: "Work in progress: the Telugu wedding tradition at the auspicious muhuratam." },
    { image: "painting-16.jpg", caption: "This one is close to me because I painted them randomly while at a resort, doing some activity, and it reignited my love for painting, lost in childhood." }
];
const paintingsFolder = "content/paint/media/";


// I travel page: one block per place (heading, when, optional line), then its
// photos. Photos are in content/travel/media/. Captions can be added later
// as caption: "" on a photo.
const travel = [
    { place: "Phuket, Thailand", when: "Apr 2026", photos: ["phuket-2", "phuket-3", "phuket-1"] },
    { place: "Great Ocean Road, Australia", when: "Jan 2026", photos: ["australia-4", "australia-3", "australia-2", "australia-5", "australia-1"] },
    { place: "Hong Kong", when: "Dec 2025", photos: ["hong-kong-1", "hong-kong-2", "hong-kong-3", "hong-kong-4"] },
    { place: "San Francisco", when: "Nov 2025", photos: ["san-francisco-1", "san-francisco-2", "san-francisco-3", "san-francisco-4"] },
    { place: "Gran Canaria, Spain", when: "Nov 2025", photos: ["gran-canaria-1", "gran-canaria-2", "gran-canaria-3", "gran-canaria-4"] },
    { place: "Seville, Spain", when: "Nov 2025", photos: ["seville-1", "seville-2"] },
    { place: "Belgium", when: "Aug 2025", photos: ["belgium-1", "belgium-2", "belgium-3", "belgium-4"] },
    { place: "Copenhagen, Denmark", when: "Aug 2025", photos: ["copenhagen-1", "copenhagen-2", "copenhagen-3"] },
    { place: "Vietnam", when: "Jul 2025", photos: ["vietnam-1", "vietnam-2", "vietnam-3", "vietnam-4"] },
    { place: "Gokarna, Karnataka", when: "Jan 2020", photos: ["gokarna-1", "gokarna-2"] },
    { place: "Kudremukh, Karnataka", when: "Jun 2019", photos: ["kudremukh-1", "kudremukh-2"] },
    { place: "Malaysia", when: "Dec 2018", line: "My first international trip.", photos: ["malaysia-1", "malaysia-2"] }
];
const travelFolder = "content/travel/media/";

// I brag page (from the "Website Content" Google Doc, LinkedIn and the resume):
// a recognition card, recommendations, then a list. Text in \`proud\` may use
// simple HTML (links).
const bragPage = {
    recognition: {
        title: "The 50 Coolest Women in India's Product Ecosystem",
        meta: "Inc42 Media · March 2021",
        link: "https://inc42.com/features/the-50-coolest-women-in-indias-product-ecosystem/",
        images: ["content/brag/media/inc42-shilpi.jpg", "content/brag/media/inc42-coolest-women.jpg"],
        note: "For a moment, I had imposter syndrome. Then I thought: I am cool. I am a woman. And I am a Product Manager who loves building products."
    },
    quotes: [
        {
            highlight: "Her capabilities as a person owning and driving a project early in the career stood out to me.",
            full: "I worked with Shilpi on a couple of projects during my time at VMock. Her optimistic attitude often contributed to positive energy within the team, particularly while tackling tough problems. She seldom runs out of ideas on how to go about getting to better than the current solutions. Despite not having a CS background, it was amazingly easy to discuss and brainstorm the technical aspects of the projects with her. Her capabilities as a person owning and driving a project early in the career stood out to me. She'd be a great asset to any product team.",
            name: "Kunal Jain",
            role: "Deep Learning Engineer at NVIDIA",
            context: "Worked with me on the same team at VMock, 2020"
        },
        {
            highlight: "Incredibly data-driven, with sharp product instincts.",
            full: "Shilpi is an incredibly data-driven person, with sharp product instincts. Driven, focused, and thoughtful. A super fun person to work with, and a delight to have on the team.",
            name: "Nikhil Dixit",
            role: "Chief of Staff and Lead Solution Deployment, EPIC Intelligence",
            context: "Worked with me on the same team, 2026"
        }
    ],
    quotesLink: "https://www.linkedin.com/in/shilpi-agrawal/details/recommendations/",
    // "More things I'm proud of" (from the resume's Additional information),
    // one tile each. A tile can have:
    //   href   - the whole tile opens this page on the site (e.g. "#build/zinnov")
    //   image  - a picture; youtube - a video id to embed; embed - an iframe URL
    //   quote  - a short quote shown in italics, with quoteBy
    //   links  - small outlined buttons that open in a new tab
    //   parts  - smaller cards inside one tile (same fields)
    proudTiles: [
        {
            heading: "Research",
            kicker: "Zinnov · 2017",
            title: "Sized a market nobody believed in",
            text: "Co-authored a Zinnov study on online resellers with Meesho (then pre-Series A, now public). The numbers were so big people were sceptical, and the Times of India covered it.",
            image: "content/build/media/zinnov-summary.jpg",
            href: "#build/zinnov",
            links: [{ label: "Times of India", url: "https://timesofindia.indiatimes.com/business/startups/trend-tracking/indian-homemakers-generate-8-9-billion-in-sales-through-whatsapp-facebook-report/articleshow/58937782.cms" }]
        },
        {
            heading: "Speaking",
            parts: [
                {
                    kicker: "Product School · 2022",
                    title: "Guest webinar: What is product management?",
                    youtube: "FmRivfGmAuU"
                },
                {
                    kicker: "eChai Ventures · 2026",
                    title: "Data \"versus\" Gut",
                    text: "It's not data versus gut, it's data and gut. My notes from the talk.",
                    image: "content/write/media/data-vs-gut-cover.jpg",
                    href: "#write/data-versus-gut"
                },
                {
                    kicker: "BITS Pilani · 2016",
                    title: "Introducing Kiran Bedi",
                    text: "Introduced Kiran Bedi, India's first woman IPS officer and later Lieutenant Governor of Puducherry, to an audience of 200+ in the BITS Pilani auditorium.",
                    image: "content/brag/media/kiran-bedi-intro.jpg"
                },
                {
                    kicker: "gradCapital · 2021",
                    title: "Building an MVP",
                    text: "A talk to women founders at gradCapital.",
                    image: "content/brag/media/gradcapital-deck.png",
                    imageUrl: "https://docs.google.com/presentation/d/1U_M2Xo1xymng9OHHFZP9FD-rQe2RR_JZ/edit?usp=sharing",
                    links: [{ label: "Open the deck", url: "https://docs.google.com/presentation/d/1U_M2Xo1xymng9OHHFZP9FD-rQe2RR_JZ/edit?usp=sharing" }]
                },
                {
                    kicker: "Women in Product Marketing × Clueso · 2026",
                    title: "Make Product Make Sense",
                    text: "A women-only session on making products people understand.",
                    image: "content/brag/media/wipm-luma.jpg",
                    imageUrl: "https://luma.com/04at5jb5",
                    links: [{ label: "See the event", url: "https://luma.com/04at5jb5" }]
                }
            ]
        },
        {
            heading: "Mentoring",
            title: "Mentoring aspiring PMs",
            text: "1:1 calls on Topmate since Nov 2022, rated 4.8/5. One mentee won a product teardown; another negotiated 26% more on their offer.",
            // a row of picture cards, each with a caption; each opens its source
            carousel: "small",   // one row, three at a time, with ‹ › buttons
            cards: [
                { image: "content/brag/media/topmate-4-years.jpg", caption: "4 years on Topmate", url: "https://topmate.io/shilpi" },
                { image: "content/brag/media/topmate-review-26.jpg", caption: "Negotiated a 26% raise", url: "https://topmate.io/shilpi" },
                { image: "content/brag/media/teardown-post.jpg", caption: "Won a product teardown", url: "https://www.linkedin.com/feed/update/urn:li:activity:6864790000219803648/" },
                { image: "content/brag/media/topmate-review-interviews.jpg", caption: "On PM interviews", url: "https://topmate.io/shilpi" },
                { image: "content/brag/media/topmate-review-knowledge.jpg", caption: "On clear thinking", url: "https://topmate.io/shilpi" },
                { image: "content/brag/media/topmate-review-sleeba.jpg", caption: "On being a good listener", url: "https://topmate.io/shilpi" }
            ],
            links: [{ label: "topmate.io/shilpi", url: "https://topmate.io/shilpi" }]
        },
        {
            heading: "Community",
            title: "Started Interdesi",
            text: "A Slack community at Intercom for Indians relocating to Dublin."
        },
        {
            heading: "Volunteering",
            title: "Teaching, in college and now online",
            text: "I taught English to Class 7 students of a government school in rural Uttar Pradesh through eVidyaloka. I went to a government school myself and learnt English from books sneaked out of the library, so this felt like closing a loop. Before that I taught science and math with Nirmaan at BITS Pilani, and I help on Be My Eyes.",
            quote: "Somewhere along the way, I started knowing the names of these kids. And I could see them start to try to form correct sentences and fail and try again. That gave me so much joy I can't explain.",
            carousel: true,   // big photos, one at a time, with ← → buttons
            cards: [
                { image: "content/brag/media/evidyaloka.jpg", caption: "eVidyaloka: teaching online, 2026", url: "https://www.linkedin.com/feed/update/urn:li:activity:7521253762372427776/" },
                { image: "content/brag/media/nirmaan-1.jpg", caption: "Nirmaan, BITS Pilani: after a class" },
                { image: "content/brag/media/nirmaan-2.jpg", caption: "Nirmaan, BITS Pilani: with the kids and the team" }
            ],
            links: [{ label: "Read the post", url: "https://www.linkedin.com/feed/update/urn:li:activity:7521253762372427776/" }]
        }
    ]
};

// I dance page: YouTube performances on top, then the reels (from the
// "Instagram Reels" Google Photos album), played on the page. No cards.
// youtube: video ID + caption. reels: file names in content/dance/media/
// (each has a .mp4 and a .jpg poster).
const dance = {
    youtube: [
        { id: "LN49Ify5CYw", caption: "Inbloom 2014, BITS Pilani: Pehla Pehla Pyaar" },
        { id: "YUSnTb7psQw", caption: "Marudhara Nite 2014, BITS Pilani: Nache Gori and Rangilo Chang Rasiya" },
        { id: "o-eAR6rYEqU", caption: "Rajasthani folk dance to Chaudhary by Mame Khan" }
    ],
    reels: [
        "dance-reel-01",
        "dance-reel-02",
        "dance-reel-03",
        "dance-reel-04",
        "dance-reel-05",
        "dance-reel-06",
        "dance-reel-07",
        "dance-reel-08",
        "dance-reel-09",
        "dance-reel-10",
        "dance-reel-11"
    ]
};
const danceFolder = "content/dance/media/";

// I do standup comedy page (from "standup.docx"): intro, video with a photo
// strip under it, the story, then a link to the LinkedIn post. No cards.
// Leave a video "" to hide it; captions "" are skipped.
const standup = {
    intro: "I perform stand-up comedy at local open mics. I also once hosted a stand-up show for a friend's birthday.",
    youtube: "-L_doBSPF2k",     // video ID from https://youtu.be/-L_doBSPF2k (unlisted)
    instagram: "",              // TODO (Shilpi): Instagram reel link, optional
    photos: [
        { image: "standup-01.jpg", caption: "", focus: "20% 50%" },   // focus: which part stays in view when cropped
        { image: "standup-02.jpg", caption: "" },
        { image: "standup-03.jpg", caption: "" },
        { image: "standup-04.jpg", caption: "" },
        { image: "standup-05.jpg", caption: "", focus: "50% 65%" }
    ],
    sections: [
        { heading: "How it started", text: "I started watching stand-up comedy and open mics while working in Gurgaon in 2017: George Carlin specials on YouTube (I still remember his lines) and early Indian comedians like Nitin Gupta aka Rivaldo. Comedy fascinates me because at its core it is about relatability, curiosity, surprise and human behaviour." },
        { heading: "My first set", text: "I kept postponing it until 2022, when a move to Dublin made it \"now or never\". I signed up for Womann ki Baat by Jaipur Comedy Club in March 2022 and wrote my whole 4 to 5 minute set on the last day, with a lot of help and encouragement from comedian Aditya. The laughs from a crowd of 50+ stayed with me for a long time." },
        { heading: "Since then", text: "More open mics: one failed miserably, and a few never happened because nobody showed up. Recently Aditya asked me to host his one-hour birthday special. I had never hosted before (I chatted with Claude just to understand what hosting means), and people assumed I was a seasoned host. Best compliment ever." },
        { heading: "Comedy and product", text: "Both need you to understand your audience deeply, figure out what resonates, take feedback and rejection graciously, and keep talking until you get the buy-in. At the core, you are trying to make someone's day a little better." }
    ],
    linkedin: "https://www.linkedin.com/posts/shilpi-agrawal_i-started-watching-stand-up-comedy-had-to-activity-7490409713059360768-qXM2/"
};
const standupFolder = "content/comedy/media/";

// I read/watch page (from the "Website Content" Google Doc + exports).
// Grouped sections, not cards. A section has paragraphs (text), a list of
// books, and/or IMDb lists (watch). Each book: title, author, stars (1-5, or 0
// for none), note, cover (file in content/readwatch/covers/, "" for none).
// The only links are the two buttons at the end; leave a link "" to hide it.
// The watch lists come from the IMDb ratings export (262 ratings, Dec 2026):
// send a new export to refresh them.
const readWatch = {
    sections: [
        { heading: "My philosophy on books", text: [
            "I believe in the power of fiction and storytelling. I have also read many Harry Potter fan fictions. I am NOT much of a non-fiction person, but I turn to non-fiction whenever I am looking for something specific in life, whether it was How to Not Die Alone when I was single and stuck, or The Mom Test, which gave me amazing customer research tips. Thinking in Systems and The Culture Map are becoming my absolute favourite books. I also believe it's OK to leave a book unfinished."
        ] },
        { heading: "Fiction I read lately", books: [
            { title: "The Handmaid's Tale", author: "Margaret Atwood", stars: 5, cover: "handmaids-tale.jpg", note: "Written in 1985 and still terrifying. It made me grateful for small freedoms, like a warm cup of coffee." },
            { title: "The Testaments", author: "Margaret Atwood", stars: 5, cover: "testaments.jpg", note: "I loved it even more than The Handmaid's Tale. The show tells a completely different story; I think of the book as canon and the show as brilliant fan fiction." },
            { title: "Dark Matter", author: "Blake Crouch", stars: 5, cover: "dark-matter.jpg", note: "Mind-bending multiverse fiction. Do all the Jasons have the same fingerprint? I need to know." },
            { title: "Ready Player One", author: "Ernest Cline", stars: 4, cover: "ready-player-one.jpg", note: "Binged the second half in a day. A bittersweet look at where always-online life is heading." },
            { title: "The Lincoln Lawyer series (books 1 to 6)", author: "Michael Connelly", stars: 4, cover: "lincoln-lawyer.jpg", note: "Six books in about two months. I am officially addicted to Mickey Haller, a hero who is refreshingly money-first." }
        ] },
        { heading: "From screen to page", text: [
            "Lately TV shows have been sending me to books, not the other way round: The Lincoln Lawyer, The Handmaid's Tale, The Testaments and Dark Matter all started as shows for me. Comparing what the book does and what the screen changes has become half the fun."
        ] },
        { heading: "All-time favourites", books: [
            { title: "Thinking in Systems", author: "Donella Meadows", stars: 0, cover: "thinking-in-systems.jpg", note: "" },
            { title: "The Culture Map", author: "Erin Meyer", stars: 0, cover: "culture-map.jpg", note: "" },
            { title: "The Mom Test", author: "Rob Fitzpatrick", stars: 5, cover: "mom-test.jpg", note: "The most practical book on asking good questions. Ask for context and specifics, not opinions." },
            { title: "Atomic Habits", author: "James Clear", stars: 5, cover: "atomic-habits.jpg", note: "The first non-fiction book that clicked for me. I have meditated in the shower for over a year because of it." },
            { title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling", stars: 5, cover: "harry-potter-1.jpg", note: "" }
        ] },
        { heading: "A contrarian take", books: [
            { title: "Project Hail Mary", author: "Andy Weir", stars: 3, cover: "project-hail-mary.jpg", note: "Everyone loves it. I loved The Martian, but found this one stretched and repetitive and gave up around 40%." }
        ] },
        { heading: "On my nightstand", books: [
            { title: "Designing Your Life", author: "Bill Burnett and Dave Evans", stars: 0, cover: "designing-your-life.jpg", note: "" },
            { title: "Recursion", author: "Blake Crouch", stars: 0, cover: "recursion.jpg", note: "" },
            { title: "A Time to Kill", author: "John Grisham", stars: 0, cover: "a-time-to-kill.jpg", note: "" }
        ] },
        { heading: "Watch", text: [
            "I rate everything I watch on IMDb, from crime dramas to dystopias: 262 ratings so far."
        ], watch: [
            { heading: "My 10/10s", items: [
                {"title": "Breaking Bad", "year": "2008", "type": "Series", "rating": 10},
                {"title": "Man vs Baby", "year": "2025", "type": "Mini series", "rating": 10},
                {"title": "Court Room: Sachchai Hazir Ho", "year": "2019", "type": "Series", "rating": 10},
                {"title": "Ted Lasso", "year": "2020", "type": "Series", "rating": 10},
                {"title": "Anyone But You", "year": "2023", "type": "Film", "rating": 10},
                {"title": "The Archies", "year": "2023", "type": "Film", "rating": 10},
                {"title": "Swades", "year": "2004", "type": "Film", "rating": 10},
                {"title": "Kal Ho Naa Ho", "year": "2003", "type": "Film", "rating": 10},
                {"title": "2 States", "year": "2014", "type": "Film", "rating": 10},
                {"title": "3 Idiots", "year": "2009", "type": "Film", "rating": 10},
                {"title": "Jab We Met", "year": "2007", "type": "Film", "rating": 10},
                {"title": "Darlings", "year": "2022", "type": "Film", "rating": 10},
                {"title": "Dil Dhadakne Do", "year": "2015", "type": "Film", "rating": 10}
            ] },
            { heading: "Watched lately", items: [
                {"title": "Love of Your Life", "year": "2026", "type": "Film", "rating": 8},
                {"title": "Euphoria", "year": "2019", "type": "Series", "rating": 7},
                {"title": "The Hunger Games: Sunrise on the Reaping", "year": "2026", "type": "Film", "rating": 7},
                {"title": "Lupin", "year": "2021", "type": "Series", "rating": 8},
                {"title": "Ramayana", "year": "2026", "type": "Film", "rating": 8},
                {"title": "The Family Plan 2", "year": "2025", "type": "Film", "rating": 7}
            ] }
        ] }
    ],
    links: {
        goodreads: "https://www.goodreads.com/user/show/47195647-shilpi-agrawal",
        imdb: "https://www.imdb.com/user/p.kevgszy37s6xza7v2ri26b3rai/ratings/"
    }
};
const readWatchCovers = "content/readwatch/covers/";

