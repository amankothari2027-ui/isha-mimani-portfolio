// Isha's work, grouped into the three portfolio sections.
// logo: file (or list of files) in ../assets/logos/; null = typographic cover. logoBg fills around the logo, logoPad is the space around it in percent, tuned so logos look the same size.
// tag: one-line hook shown in the pop-up
// handles: Instagram accounts (null/absent = not confirmed yet)
// does: short role chips shown on the row and in the pop-up (what I led, not a list of sentences)
// photos: the brand's highest-viewed campaign content, one entry per ../assets/brand/<id>-<n>.jpg as [views, campaign]; either may be left out
// events: [name, date, one line, posts]; each post is [instagram code or video file in ../assets/events/, label, views]
// files: brand collateral in ../assets/collateral/ [file, title, group if any]; cutouts = transparent images
// shots: website screenshots in ../assets/web/ [file, caption]; brief and idea are one line each, steps are the process in a few words
const eventsText = "Coverage planned from brief to publication: the shot list, bytes with key guests and the social plan before, during and after.";
window.WORK = [
  {
    id: "social",
    num: "01",
    title: "Social Media",
    intro:
      "Strategy, content calendars, shoots and advertising for brands across hospitality, luxury retail, fashion, FMCG and education.",
    services: ["Social media management", "Strategy", "Copywriting", "Campaign planning", "Seasonal & occasion content", "Shoot planning", "Performance marketing", "Event coverage"],
    brands: [
      { id: "chanakya", handles: ["the.chanakya"], tag: "Quiet luxury, consistently told.", name: "The Chanakya", cat: "Luxury retail · New Delhi", logo: "chanakya.png", logoPad: 17, eventsText, photos: [["338K","Messika"],["252K","Tiffany & Co."],["206K","Van Cleef & Arpels Boutique"],["202K","Festive Gifting"],["201K","An Afternoon With Van Cleef & Arpels"],["168K","Golden Goose Co-Creation"]],
        does: ["Social Strategy", "Campaign Planning", "Event Coverage", "Shoot Planning", "Performance Marketing"],
        events: [
          ["Luxury Shopping Festival", "Winter And Summer Editions, 2026", "DLF's flagship shopping festival, with curated gifts for patrons and a luxury getaway for the top spender.",
            [["DTIZ9mhE_jO", "Winter Edition"], ["DaNki5nB9Mz", "Summer Edition"], ["Da4lEW_B2nl", "Hospitality Partner"]]],
          ["Ralph Lauren Holiday Collection Showcase", "December 2026", "A festive evening presenting the house's holiday collection.",
            [["ralph-lauren.mp4", "The Evening"]]],
          ["The Chanakya Imagine Atelier", "January 2026", "Two days of art, design and workshops with storied houses and contemporary artists.",
            [["DUNRWzCgdGP", "Day 1"], ["DUah2-pAeVr", "Day 2"], ["DUVhGv3gYTA", "The Recap"]]],
          ["Van Cleef & Arpels Boutique Launch", "November 2026", "The Maison's first boutique in India, opened at The Chanakya.",
            [["DfW8hlYhP2q", "The Boutique"], ["DgKnVH3iaNp", "Rare Jewels Preview"], ["DgR__uoB356", "An Afternoon With The Maison", "201K"]]],
          ["Judith Leiber Couture Launch", "April 2026", "The New York house's boutique, opened with a celebratory evening.",
            [["DXrBiClgWeH", "Opening Night"], ["DXtsnLxAUst", "The Evening"]]],
          ["French Embassy Rendezvous 2026", "December 2026", "An afternoon of French luxury and culture with the Embassy of France.",
            [["french-rendezvous.mp4", "The Afternoon"], ["Dg9SHukgfV0", "Rendezvous 2026"]]]] },
      { id: "dlfemporio", handles: ["dlfemporio"], tag: "One voice for many luxury houses.", name: "DLF Emporio", cat: "Luxury retail · New Delhi", logo: "dlfemporio.png", eventsText, photos: [["56.4K","Harper's Bazaar LuXperiences"],["51K","Harper's Bazaar LuXperiences"],["43.2K","Vogue Forces Of Fashion"],["41.7K","Vogue Forces Of Fashion"],["35K"],["33.3K","Vogue Forces Of Fashion"]],
        does: ["Social Strategy", "Campaign Planning", "Event Coverage", "Shoot Planning", "Performance Marketing"],
        events: [
          ["Treasury Of Trousseau", "September 2026", "Three days of wedding couture with Tarun Tahiliani, Gaurav Gupta and Arpita Mehta.",
            [["Dc55DsnzeCx", "Day 1"], ["DdBgPbhxqZr", "Day 2"], ["DdEVwhRz80x", "Day 3"]]],
          ["Harper's Bazaar India LuXperiences", "November 2026", "A luxury conclave of conversations, closing with the Golden Thread Gala.",
            [["Df1ycvWt7bV", "The Conversations", "51K"], ["DfzSrs_zgYQ", "Ananya Panday"], ["Df2Dt_xT14b", "The Golden Thread Gala", "56.4K"]]],
          ["Vogue Forces Of Fashion", "December 2026", "Vogue India's exhibition on how material and craft are reshaping fashion.",
            [["DgewjaTBog2", "Preview Night", "41.7K"], ["DgefZ3JhiMn", "What The Guests Wore", "33.3K"], ["DgciXE7yqda", "Opening Night", "43.2K"]]],
          ["Imagine At Emporio", "July 2026", "Two days of art, fashion and design across DLF Emporio.",
            [["Dau-A8ySqh9", "The Announcement"], ["DblHII7RHs1", "The Recap"]]]] },
      { id: "advaya", handles: ["labeladvaya"], tag: "Craft-led storytelling for every collection.", name: "Label Advaya", cat: "Fashion", logo: "advaya.png", photos: [["579K"],["497K"],["476K"],["443K"],["152K"]],
        does: ["Social Strategy", "Collection Launches", "Styling Shoots", "Performance Marketing"] },
      { id: "hyatt", handles: ["hyattregencyjaipurmansarovar"], tag: "Turning reach into stays and bookings.", name: "Hyatt Regency Jaipur Mansarovar", cat: "Hospitality · Jaipur", logo: "hyatt.png", photos: [["60.5K"],["54.7K"],[],[],[],[]],
        does: ["Social Strategy", "Stays & Dining Campaigns", "Shoot Planning", "Performance Marketing"] },
      { id: "riga", handles: ["divarestaurants"], tag: "Food-first content across every outlet.", name: "Riga Foods · Diva", cat: "Restaurants · New Delhi", logo: "diva.png", logoPad: 22, photos: [["78.5K","Settimana At Diva"],["67.2K"],["60.6K"],["57K"],["22.3K"]],
        does: ["Social Strategy", "Menu Launches", "Food Shoots", "Performance Marketing"] },
      { id: "sobisco", handles: ["sobisco.india"], tag: "A familiar brand with a warmer voice.", name: "Sobisco", cat: "FMCG · Biscuits", logo: "sobisco.png", logoPad: 6, photos: [["","Swad Aisa, Khushiyon Jaisa"],["","Ways To Say I Love You"],["","Basic Human Needs"],[]],
        does: ["Social Strategy", "Regional Content", "Festive Campaigns", "Meta Ads"] },
      { id: "anytyme", handles: ["anytymenamkeen"], tag: "A distinct personality for every product.", name: "Anytyme Namkeen", cat: "FMCG · Snacks", logo: "anytyme.png", logoPad: 13, photos: [["38.3K","Rings"],["27.9K","Butter Popcorn"],["","Nimki"],["","New Year"]],
        does: ["Social Strategy", "Product Launches", "Shoot Planning", "Performance Marketing"] },
      { id: "sisplay", handles: ["sisplay_kolkata"], tag: "Communication built on parents' trust.", name: "SIS Play Kolkata", cat: "Education · Preschool", logo: "sisplay.png", logoPad: 24, photos: [["","Diwali Mela"],["","Discover & Learn"],["","Christmas"],["","Children's Day"],[]],
        does: ["Social Strategy", "Admissions Campaigns", "School Events", "Performance Marketing"] },
      { id: "ama", handles: ["amastays_trails"], tag: "Heritage stays, thoughtfully positioned.", name: "amã Stays & Trails", cat: "Hospitality · Homestays", logo: "ama.png", logoBg: "#bf5130", photos: [["55K"],["63.1K","Stories & Spaces"],["366K","Kashi House"],["49.3K"],["39.7K"],["35.6K"]],
        does: ["Social Strategy", "Destination Stories", "Property Shoots", "Performance Marketing"] },
      { id: "azzea", handles: ["azzea.in"], tag: "Craftsmanship at the centre of the brand.", name: "Azzéa", cat: "Luxury footwear", logo: "azzea.jpg", photos: [["177K"],["43.2K"],["33.4K"],["23K","Her Own Rhythm"]],
        does: ["Social Strategy", "Collection Launches", "Campaign Shoots", "Performance Marketing"] },
    ],
  },
  {
    id: "branding",
    num: "02",
    title: "Branding",
    intro:
      "Brands shaped from the idea up. I set the positioning, tone of voice and creative direction, and guided the identity through to every touchpoint.",
    services: ["Brand strategy", "Positioning", "Tone of voice", "Creative direction", "Touchpoint planning", "Social direction"],
    brands: [
      { id: "hamoni", handles: ["hamonigolf"], tag: "One identity for the greens and the café.", name: "Hamoni Golf & Café", cat: "Golf · Café · Gurugram", logo: "hamoni.png", logoPad: 18, logoBg: "#6d6c40",
        idea: "One brand that feels relaxed at the café table and polished on the greens.",
        does: ["Positioning", "Tone Of Voice", "Creative Direction", "Touchpoint Planning"],
        cutouts: true,
        files: [
          ["hamoni-takeaway-bag.webp", "Takeaway Bag"],
          ["hamoni-tote.webp", "Tote Bag"],
          ["hamoni-pizza-box.webp", "Pizza Box"],
          ["hamoni-stickers.webp", "Stickers And Labels"]] },
      { id: "savage", handles: ["savagesandwichshop","painkiller.del"], tag: "Two identities, one address.", name: "Savage × Painkiller", cat: "Sandwich shop & bar · Hauz Khas", logo: ["savage-ink.png", "painkiller-ink.png"], logoPad: 14, logoBg: "#efe8d6",
        idea: "A sandwich shop by day and a bar by night: two distinct personalities that still read as one family.",
        does: ["Brand Architecture", "Tone Of Voice", "Creative Direction", "Launch Planning"],
        files: [
          ["savage-logo.webp", "Primary Logo", "Savage"],
          ["savage-not-sorry.webp", "Not Sorry Artwork", "Savage"],
          ["savage-pattern-1.webp", "Butter Paper, Large Pattern", "Savage"],
          ["savage-pattern-2.webp", "Butter Paper, Small Pattern", "Savage"],
          ["painkiller-menu.webp", "Cocktail Menu", "Painkiller"],
          ["painkiller-matchboxes.webp", "Matchboxes", "Painkiller"],
          ["painkiller-coaster.webp", "Coaster", "Painkiller"]] },
      { id: "dearself", handles: ["todearself"], tag: "A complete brand from concept stage.", name: "Dear Self", cat: "Brand identity", logo: "dearself.svg", logoPad: 20, logoBg: "#42492a",
        idea: "An intimate wellness idea, taken from concept to a brand with a clear purpose and voice.",
        does: ["Brand Concept", "Purpose & Tone", "Creative Direction", "Packaging Brief"],
        files: [
          ["dearself-outer-box.webp", "Outer Box"],
          ["dearself-pouch.webp", "Soft Pouch"],
          ["dearself-logo.webp", "Logo"],
          ["dearself-cards.webp", "Envelope And Cards"],
          ["dearself-card-set.webp", "Inner Card Set"]] },
    ],
  },
  {
    id: "web",
    num: "03",
    title: "Website Development",
    intro:
      "Websites planned as brand strategy first: who each site is for, how they move through it and what every page has to do.",
    services: ["Website strategy", "Site structure", "Customer journey", "Product listing", "Content planning"],
    brands: [
      { id: "almostgods", handles: ["almostgods"], tag: "A store that reflects the brand's world.", name: "Almost Gods", cat: "Streetwear · Website revamp", logo: "almostgods-ink.png", logoPad: 10, logoBg: "#fff", url: "https://almostgods.com/",
        shots: [["ag-home.jpg", "Landing page"], ["ag-all.jpg", "Product listing"], ["ag-stores.jpg", "Store locations"]],
        brief: "The old store did not reflect the brand's world of myth and ritual.",
        idea: "Lead with the world, then make shopping simple: mood first, then Men, Women, Gifting or Explore.",
        steps: ["Brand Review", "Template Choice", "Product Listing", "Menu", "Landing Page"],
        does: ["Website Strategy", "Customer Journey", "Navigation", "Product Listing"] },
      { id: "dearself-web", handles: ["todearself"], tag: "The new identity, carried online.", name: "Dear Self", cat: "Intimate wellness · Website", logo: "dearself.svg", logoPad: 20, logoBg: "#42492a", url: "https://www.todearself.com/",
        shots: [["ds-home.jpg", "Welcome note and age check"]],
        brief: "A sensitive category, where visitors need to feel safe before they buy.",
        idea: "Earn trust first: a considered welcome, discreet browsing and expert content beside the products.",
        steps: ["Brand To Web", "Site Structure", "Product Listing", "Content", "Consistency"],
        does: ["Website Strategy", "Site Structure", "Content Planning", "Brand Consistency"] },
      { id: "eitherand", handles: ["either.and"], tag: "A website built from the ground up.", name: "Either And", cat: "Handbags · New website", logo: "eitherand-ink.png", logoPad: 14, logoBg: "#cccccb", url: "https://eitherand.com/",
        shots: [["ea-home.jpg", "Landing page"], ["ea-totes.jpg", "Collection page"], ["ea-product.jpg", "Product page"]],
        brief: "A new handbag brand needed its first website, built around one bag for every part of the day.",
        idea: "Organise the store by how the bag is used: Totes, Weekenders and Minis, with Our Story and The Craft for new visitors.",
        steps: ["Planning", "Site Map", "Product Listing", "Brand Pages", "Launch"],
        does: ["Website Strategy", "Site Map", "Product Listing", "Launch Oversight"] },
    ],
  },
];

// About text for this edition, one paragraph per entry (the shared ../data.js summary is used by the older versions only)
window.ABOUT = [
  "I'm Isha, a Senior Brand Consultant at Beam and Words in New Delhi. I work with luxury and consumer brands across hospitality, retail, fashion, FMCG and education, shaping how they look, sound and show up, from the first strategy deck to the last caption.",
  "My work sits where strategy meets execution. I set the positioning and tone of voice, plan the campaign calendars, write the copy, brief and direct shoots, cover events on the ground and run the performance campaigns that carry it all further. Along the way I have worked on The Chanakya, DLF Emporio, Hyatt Regency Jaipur Mansarovar, Label Advaya and Almost Gods.",
  "Before Beam and Words, I was a Brand Consultant at Brand Affair in Kolkata, running end-to-end marketing for FMCG, hospitality and lifestyle brands, and worked in the founder's office at Zerome Kabel, building a brand's digital presence from zero. I studied marketing at FLAME University, Pune.",
];

// About figures for this edition (the shared ../data.js stats are used by the older versions only).
// Career-wide: views summed from the post counts above (5.1M on 36 posts); brands = the 15 here plus 6 from her resume; 11 events plus 10+ launch campaigns; 9 industries.
window.STATS = [
  { value: "20+", label: "Brands built and grown", note: "Luxury retail, hospitality, fashion, FMCG, education and more" },
  { value: "5M+", label: "Organic views earned", note: "Across the brands I have managed on social" },
  { value: "20+", label: "Campaigns, launches and events", note: "From festive campaigns to boutique openings and brand showcases" },
  { value: "8+", label: "Industries served", note: "From luxury and hospitality to FMCG, wellness and sport" },
];
