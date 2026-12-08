// Isha's work, grouped into the five portfolio sections.
// logo: file in ../assets/logos/ (null = typographic cover until a logo is added)
// posts: number of images in ../assets/social/<id>-<n>.jpg shown as the hover slides
window.WORK = [
  {
    id: "social",
    num: "01",
    title: "Social media",
    intro:
      "End-to-end social for hospitality, luxury retail, fashion, FMCG and education brands: the strategy, the calendar and the content, then the ads that make it travel.",
    services: ["Social media management", "Strategy", "Campaign planning", "Seasonal & occasion content", "Shoot planning", "Performance marketing"],
    brands: [
      { id: "chanakya", name: "The Chanakya", cat: "Luxury retail · New Delhi", handle: "the.chanakya", logo: "chanakya.jpg", posts: 6,
        text: "Social for one of Delhi's most premium shopping addresses. Campaigns around the luxury houses inside, festive and seasonal moments, and shoots that keep the feed quiet, editorial and expensive-looking." },
      { id: "dlfemporio", name: "DLF Emporio", cat: "Luxury retail · New Delhi", handle: "dlfemporio", logo: "dlfemporio.jpg", posts: 6,
        text: "Always-on content and campaign planning for India's flagship luxury mall: brand launches, occasion calendars and shoot plans that hold one consistent luxury identity across every post." },
      { id: "advaya", name: "Label Advaya", cat: "Fashion", handle: "labeladvaya", logo: "advaya.jpg", posts: 6,
        text: "Collection drops, styling-led shoots and campaigns built around the label's craft. Planned so each launch has a story arc on the grid, in reels and in paid." },
      { id: "hyatt", name: "Hyatt Regency Jaipur Mansarovar", cat: "Hospitality · Jaipur", handle: "hyattregencyjaipurmansarovar", logo: "hyatt.jpg", posts: 6,
        text: "Social for a five-star hotel: dining, staycations, weddings and city moments. Seasonal and occasion-led campaigns with performance support to turn reach into bookings." },
      { id: "riga", name: "Riga Foods · Diva", cat: "Restaurants · New Delhi", handle: "divarestaurants", logo: "riga.jpg", posts: 6,
        text: "Content and campaigns across the Riga Foods restaurant family. Menu launches, dish stories and festive calendars, with shoot planning for food that photographs the way it tastes." },
      { id: "sobisco", name: "Sobisco", cat: "FMCG · Biscuits", handle: "sobisco.india", logo: "sobisco.jpg", posts: 6,
        text: "A mass FMCG brand made conversational: regional campaigns built on consumer insight, festive and occasion content, and Meta ads that supported distributor growth." },
      { id: "anytyme", name: "Anytyme Namkeen", cat: "FMCG · Snacks", handle: "anytymenamkeen", logo: "anytyme.jpg", posts: 6,
        text: "A snack brand with a personality. Snack-moment content, occasion hooks and playful campaigns designed to be shared, backed by performance marketing." },
      { id: "sisplay", name: "SIS Play Kolkata", cat: "Education · Preschool", handle: "sisplay_kolkata", logo: "sisplay.jpg", posts: 6,
        text: "Social for a Kolkata preschool that speaks to parents: classroom moments, events and admissions campaigns that build trust first and enquiries second." },
      { id: "ama", name: "amã Stays & Trails", cat: "Hospitality · Homestays", handle: "amastays_trails", logo: "ama.jpg", posts: 6,
        text: "Slow-travel storytelling for a collection of heritage bungalows and homestays: destination-led content, seasonal escapes and trails that make people plan a trip." },
      { id: "azzea", name: "Azzéa", cat: "Luxury footwear", handle: "azzea.in", logo: "azzea.jpg", posts: 6,
        text: "Social for a handcrafted luxury footwear label: product storytelling, campaign shoots and launch planning that let the craft and the silhouettes lead." },
    ],
  },
  {
    id: "branding",
    num: "02",
    title: "Branding",
    intro:
      "Brands built from the ground up: what they stand for, how they look and how they show up everywhere, from the packaging to the signage to the first social post.",
    services: ["Brand planning", "Logo", "Typography", "Colour palette", "Packaging", "Merchandising", "Signage", "Social media direction"],
    brands: [
      { id: "hamoni", name: "Hamoni Golf & Café", cat: "Golf · Café · Gurugram", handle: "hamonigolf", logo: "hamoni.jpg",
        text: "Brand work for a golf camp and café by the greens: identity, palette and type, merchandise and signage, and a direction for how the brand should feel on social." },
      { id: "savage", name: "Savage × Painkiller", cat: "Brand identity", logo: null,
        text: "A full brand system for the collaboration: logo, fonts and colour palette, packaging and merchandise, signage, and a social media direction to launch with." },
      { id: "dearself", name: "Dear Self", cat: "Brand identity", logo: null,
        text: "Brand planning from scratch: the logo, typography and palette, packaging and merchandise, and the visual direction the brand follows on social." },
    ],
  },
  {
    id: "web",
    num: "03",
    title: "Website development",
    intro:
      "Websites planned around how people shop: the right template, the right products up front, a menu that makes sense and a landing page that sells.",
    services: ["Website planning", "Shopify setup", "Product listing", "Navigation & menu", "Landing page"],
    brands: [
      { id: "almostgods", name: "Almost Gods", cat: "Streetwear · Website revamp", handle: "almostgods", logo: null,
        text: "A revamp of the Shopify store: choosing the template, deciding which products get listed, planning what goes in the menu, and laying out the landing page." },
      { id: "dearself-web", name: "Dear Self", cat: "Website", logo: null,
        text: "Website planning and development for the brand, carrying its new identity into the store experience." },
      { id: "eitherand", name: "Either And", cat: "Website built from scratch", logo: null, url: "https://eitherand.com/",
        text: "A website made from scratch: structure, pages and content planned end to end, then built and launched." },
    ],
  },
  {
    id: "pitch",
    num: "04",
    title: "Pitch decks",
    intro:
      "Pitches that show a brand what its social could become, with concepts specific enough to start shooting the next day.",
    services: ["Social media pitch", "Concept ideas", "Content buckets", "Content pillars", "Platform strategy"],
    brands: [
      { id: "thepark", name: "THE Park Hotels", cat: "Hospitality · Corporate page", handle: "theparkhotels", logo: "thepark.jpg",
        text: "A social media pitch for THE Park Hotels' corporate page across Instagram, Facebook and LinkedIn. It brought different concept ideas, content buckets and pillars, and a plan to revamp the whole page so it matches the brand's overall campaign.",
        points: ["Instagram, Facebook & LinkedIn", "Concept ideas", "Content buckets & pillars", "Full page revamp aligned to the campaign"] },
    ],
  },
  {
    id: "forward",
    num: "05",
    title: "Social media way forward",
    intro:
      "Roadmaps for brands starting or restarting on social: what to post, how it should look and what the competition is already doing.",
    services: ["Concepts", "Inspiration", "Competitor analysis", "Content buckets & pillars", "Highlight icons", "Reel covers", "Font styles", "Design language"],
    brands: [
      { id: "hamoni-forward", name: "Hamoni", cat: "Existing page · Revamp", handle: "hamonicafeggn", logo: "hamoni.jpg",
        text: "Hamoni already had a page, so this was a revamp: new concepts to follow, inspiration and competitor analysis, and ideas for highlight icons, reel covers and the font style to use." },
      { id: "twohands", name: "Two Hands", cat: "New café · Delhi", logo: null,
        text: "A social pitch for an upcoming café and restaurant in Delhi, showing how the page should look from day one: content buckets and pillars, font styles, design language, competitors and inspiration." },
      { id: "ergo", name: "Ergo", cat: "New café · Delhi", logo: null,
        text: "A launch-ready social direction for a new café and restaurant in Delhi: buckets, pillars, fonts and design language, built on a read of competitors and inspiration." },
    ],
  },
];
