// Isha's work, grouped into the five portfolio sections.
// logo: file (or list of files) in ../assets/logos/; null = typographic cover. logoBg fills around the logo, logoPad adds breathing room for tightly cropped logos.
// tag: one-line hook on the card front · stamp: optional sticker on the card
// intro: *words* in stars are highlighted
// handles: Instagram accounts (null/absent = not confirmed yet)
// points: what was done for this brand, shown as bullets
// views: public view counts of the reels used as slides, same order as the images
// posts: number of images in ../assets/social/<id>-<n>.jpg shown as the hover slides
window.WORK = [
  {
    id: "social",
    num: "01",
    title: "Social media",
    intro:
      "Strategy, content calendars, shoots and advertising for *ten brands* across hospitality, luxury retail, fashion, FMCG and education.",
    services: ["Social media management", "Strategy", "Campaign planning", "Seasonal & occasion content", "Shoot planning", "Performance marketing"],
    brands: [
      { id: "chanakya", handles: ["the.chanakya"], tag: "Quiet luxury, consistently told.", name: "The Chanakya", cat: "Luxury retail · New Delhi", logo: "chanakya.png", logoPad: true, posts: 6,
        text: "The Chanakya is one of Delhi's most established luxury destinations, and its audience expects a level of restraint that matches the space. I developed a refined, editorial voice for the brand and ensured that every campaign, from festive moments to new store launches, remained consistent with that positioning.",
        points: [
          "Managed the page end to end, keeping a quiet, editorial luxury voice across every post.",
          "Built the content strategy around the luxury houses, dining and experiences under one roof.",
          "Planned festive, seasonal and brand-launch campaigns across the year.",
          "Planned shoots and ran performance marketing to bring attention and footfall to launches and events."],
        views: ["338K","252K","206K","202K","201K","168K"] },
      { id: "dlfemporio", handles: ["dlfemporio"], tag: "One voice for many luxury houses.", name: "DLF Emporio", cat: "Luxury retail · New Delhi", logo: "dlfemporio.png", posts: 6,
        text: "DLF Emporio is home to a large portfolio of luxury houses, each with its own calendar and visual standards. I approached the page with an editorial perspective, giving the mall a single, coherent identity while allowing each brand to be presented on its own terms.",
        points: [
          "Managed always-on social for the mall while holding one consistent luxury identity.",
          "Shaped the strategy around the brands, events and fashion moments that happen at Emporio.",
          "Planned campaign calendars for brand launches, occasions and the festive season.",
          "Planned shoots and used performance marketing to take key campaigns beyond existing followers."],
        views: ["56.4K","51K","43.2K","41.7K","35K","33.3K"] },
      { id: "advaya", handles: ["labeladvaya"], tag: "Craft-led storytelling for every collection.", name: "Label Advaya", cat: "Fashion", logo: "advaya.png", posts: 6,
        text: "Advaya is a craft-led label, and its value lies in the care behind each piece. I focused on communicating that craftsmanship clearly, so that every collection was introduced with the context and story needed to build genuine appreciation before purchase.",
        points: [
          "Managed the label's social and kept the feed true to its craft-led identity.",
          "Built a strategy that gives every collection a story arc, from teaser to launch.",
          "Planned festive and occasion campaigns around the label's drops.",
          "Planned styling-led shoots and ran performance marketing to turn interest into sales."],
        views: ["579K","497K","476K","443K","378K","152K"] },
      { id: "hyatt", handles: ["hyattregencyjaipurmansarovar"], tag: "Turning reach into stays and bookings.", name: "Hyatt Regency Jaipur Mansarovar", cat: "Hospitality · Jaipur", logo: "hyatt.png", posts: 6,
        text: "Hyatt Regency Jaipur Mansarovar serves two distinct audiences, travellers choosing where to stay and local guests looking for dining and celebration venues. I shaped the communication to address both, positioning the hotel as a destination in Jaipur and as a regular choice for the city.",
        points: [
          "Managed social for the hotel across rooms, dining, events and celebrations.",
          "Set a strategy that speaks to travellers and to the local Jaipur audience.",
          "Planned seasonal and occasion campaigns, from festive dining to wedding season.",
          "Planned shoots and ran performance marketing to turn reach into stays and table bookings."],
        views: ["60.5K","54.7K","6,953","5,373","4,487","4,177"] },
      { id: "riga", handles: ["divarestaurants"], tag: "Food-first content across every outlet.", name: "Riga Foods · Diva", cat: "Restaurants · New Delhi", logo: "diva.png", logoPad: true, posts: 6,
        text: "Riga Foods operates several restaurants, and each outlet needed a clear identity of its own. I developed a food-led approach that kept every restaurant distinct while presenting the menu in a way that encourages guests to visit.",
        points: [
          "Managed social across the Riga Foods restaurant family, giving each outlet a voice of its own.",
          "Built a food-first strategy around the menus, the dishes and the dining experience.",
          "Planned menu launches, festive calendars and cuisine-led campaigns.",
          "Planned food shoots and ran performance marketing to drive reservations."],
        views: ["78.5K","67.2K","60.6K","57K","40.1K","22.3K"] },
      { id: "sobisco", handles: ["sobisco.india"], tag: "A familiar brand with a warmer voice.", name: "Sobisco", cat: "FMCG · Biscuits", logo: "sobisco.png", posts: 6,
        text: "Sobisco is a mass-market FMCG brand, where purchase decisions are driven by familiarity and trust. I gave the brand a warmer, more conversational voice and aligned its communication with regional markets, key occasions and the needs of its distribution network.",
        points: [
          "Managed social for a mass FMCG brand and made its voice conversational and relatable.",
          "Built the strategy on consumer insight, with regional content for different markets.",
          "Planned festive and occasion campaigns across the year.",
          "Ran Meta performance campaigns that supported distributor growth."],
        views: ["6,953","6,478","5,806","4,866","4,712","4,708"] },
      { id: "anytyme", handles: ["anytymenamkeen"], tag: "A distinct personality for every product.", name: "Anytyme Namkeen", cat: "FMCG · Snacks", logo: "anytyme.png", posts: 5,
        text: "Anytyme operates in an impulse-driven category, where personality plays a significant role in brand recall. I developed a lively, engaging voice for the brand and ensured that each product in the range received dedicated attention.",
        points: [
          "Managed social for the snack brand and gave it a playful, shareable personality.",
          "Built the strategy around snacking occasions and the moments when consumers reach for the product.",
          "Planned product launches and occasion campaigns across the range.",
          "Planned shoots and ran performance marketing behind the content that worked best."],
        views: ["38.3K","27.9K","12.3K","1,111","994"] },
      { id: "sisplay", handles: ["sisplay_kolkata"], tag: "Communication built on parents' trust.", name: "SIS Play Kolkata", cat: "Education · Preschool", logo: "sisplay.png", logoPad: true, posts: 6,
        text: "For a preschool, trust is the most important factor in a parent's decision. I built the brand's communication around the school's people, values and everyday environment, so that parents gain confidence in SIS Play before they make an enquiry.",
        points: [
          "Managed social for the preschool, written for parents first.",
          "Built a strategy centred on trust, featuring the classrooms, the teachers and the school's approach to learning.",
          "Planned event, festival and admissions campaigns through the school year.",
          "Planned shoots and ran performance marketing to bring in admission enquiries."],
        views: ["9,134","6,566","6,192","5,171","4,159","4,056"] },
      { id: "ama", handles: ["amastays_trails"], tag: "Heritage stays, thoughtfully positioned.", name: "amã Stays & Trails", cat: "Hospitality · Homestays", logo: "ama.png", logoBg: "#bf5130", posts: 6,
        text: "amã Stays & Trails offers heritage properties and slow, restorative travel experiences. I positioned each property around the experience it offers and timed the communication to reach travellers as they begin planning their trips.",
        points: [
          "Managed social for the collection of heritage bungalows and homestays.",
          "Built a destination-led strategy that gives each property its own story.",
          "Planned seasonal escape and occasion campaigns timed to when people plan their trips.",
          "Planned property shoots and ran performance marketing to drive bookings."],
        views: ["366K","63.1K","55K","49.3K","39.7K","35.6K"] },
      { id: "azzea", handles: ["azzea.in"], tag: "Craftsmanship at the centre of the brand.", name: "Azzéa", cat: "Luxury footwear", logo: "azzea.jpg", posts: 6,
        text: "Azzéa is a handcrafted luxury footwear label, and its craftsmanship is central to its value. I built the brand's presence around the making and design of each product, establishing a refined tone that reflects its positioning.",
        points: [
          "Managed social for the handcrafted luxury footwear label.",
          "Built a strategy that puts the craft, the materials and the silhouettes first.",
          "Planned collection launches and occasion campaigns.",
          "Planned campaign shoots and ran performance marketing to drive sales."],
        views: ["177K","43.2K","33.4K","23K","4,459","2,638"] },
    ],
  },
  {
    id: "branding",
    num: "02",
    title: "Branding",
    intro:
      "Brands built *from the ground up*, covering the logo, typography, colour palette, packaging and signage.",
    services: ["Brand planning", "Logo", "Typography", "Colour palette", "Packaging", "Merchandising", "Signage", "Social media direction"],
    brands: [
      { id: "hamoni", handles: ["hamonigolf"], tag: "One identity for the greens and the café.", stamp: "Identity", name: "Hamoni Golf & Café", cat: "Golf · Café · Gurugram", logo: "hamoni.png", logoPad: true, logoBg: "#6d6c40",
        text: "Hamoni brings together a golf camp and a café, and the brand needed to work naturally in both settings. I developed an identity that balances a relaxed café atmosphere with the polish of a golf environment, and applied it consistently across every guest touchpoint.",
        points: [
          "Developed the Hamoni identity, including the logo, typography and tone of voice.",
          "Chose a colour palette that ties the golf greens to the café table.",
          "Designed merchandise and signage for the golf camp and the café.",
          "Set the social direction so the page looks like the brand from the first post."] },
      { id: "savage", handles: ["savagesandwichshop","painkiller.del"], tag: "Two identities, one address.", stamp: "Collab", name: "Savage × Painkiller", cat: "Sandwich shop & bar · Hauz Khas", logo: ["savage.jpg", "painkiller.png"], logoPad: true, logoBg: "#000",
        text: "Savage Sandwich Shop and Bar Painkiller share a single address in Hauz Khas, operating as a sandwich shop by day and a bar by night. I developed a distinct identity for each, while ensuring that the two remain visibly connected as part of the same family.",
        points: [
          "Created two distinct identities for one Hauz Khas address, Savage Sandwich Shop by day and Bar Painkiller by night.",
          "Designed the logos, fonts and colour palettes so the two feel different but clearly related.",
          "Created packaging and merchandise for the sandwich shop.",
          "Planned the signage and the social direction for the launch."] },
      { id: "dearself", handles: ["todearself"], tag: "A complete brand from concept stage.", stamp: "From zero", name: "Dear Self", cat: "Brand identity", logo: "dearself.svg", logoPad: true, logoBg: "#42492a",
        text: "Dear Self was developed from concept stage into a complete brand. I defined its purpose and tone of voice, and translated these into a visual identity that remains consistent across packaging, merchandise and digital platforms.",
        points: [
          "Planned the brand from concept stage, defining its purpose and tone of voice.",
          "Designed the logo, chose the fonts and built the colour palette.",
          "Designed packaging and merchandise that carry the identity.",
          "Set the visual direction the brand follows on social."] },
    ],
  },
  {
    id: "web",
    num: "03",
    title: "Website development",
    intro:
      "Websites planned around *how people actually shop*, from the template and product listings to the menu and landing page.",
    services: ["Website planning", "Shopify setup", "Product listing", "Navigation & menu", "Landing page"],
    brands: [
      { id: "almostgods", handles: ["almostgods"], tag: "A store that reflects the brand's world.", stamp: "Revamp", name: "Almost Gods", cat: "Streetwear · Website revamp", logo: "almostgods.png", logoPad: true, logoBg: "#000",
        text: "Almost Gods has a distinctive brand world rooted in myth and ritual, which the previous online store did not fully reflect. The revamp focused on bringing that identity to the forefront while simplifying the shopping experience.",
        points: [
          "Chose a new Shopify template that suits a fashion house rooted in myth and ritual.",
          "Decided which products get listed and how the collections are grouped.",
          "Planned the menu so shoppers find collections and stores in a couple of taps.",
          "Laid out a landing page that opens on the brand's world before the products."] },
      { id: "dearself-web", handles: ["todearself"], tag: "The new identity, carried online.", name: "Dear Self", cat: "Website", logo: "dearself.svg", logoPad: true, logoBg: "#42492a",
        text: "Following the brand identity work, the website needed to reflect the same character. I planned the site so that its look, structure and tone are consistent with the brand's presence on social media.",
        points: [
          "Carried the new identity into the website, including its fonts, colours and tone of voice.",
          "Planned the pages and how the products are presented.",
          "Made sure the website and the social page feel like one brand."] },
      { id: "eitherand", handles: ["either.and"], tag: "A website built from the ground up.", stamp: "From scratch", name: "Either And", cat: "Website built from scratch", logo: "eitherand.png", logoBg: "#181818", url: "https://eitherand.com/",
        text: "The Either And website was built from the ground up, without an existing template. I planned the structure, content and user journey end to end, and oversaw the project through to launch.",
        points: [
          "Built the website from a blank page, with no template to start from.",
          "Planned the structure, the pages and the content end to end.",
          "Took it all the way from first plan to a live site."] },
    ],
  },
  {
    id: "pitch",
    num: "04",
    title: "Pitch decks",
    intro:
      "Pitches with concepts developed in enough detail to *move straight into production*.",
    services: ["Social media pitch", "Concept ideas", "Content buckets", "Content pillars", "Platform strategy"],
    brands: [
      { id: "thepark", handles: ["theparkhotels"], tag: "One direction across three platforms.", stamp: "Pitched", name: "THE Park Hotels", cat: "Hospitality · Corporate page", logo: "thepark.png",
        text: "A corporate page for a hotel group must represent multiple properties and audiences across platforms that each work differently. My pitch proposed a unified direction for THE Park across Instagram, Facebook and LinkedIn, aligned with the brand's wider campaign.",
        points: [
          "Pitched one plan for the corporate page across Instagram, Facebook and LinkedIn.",
          "Brought concept ideas written specifically for THE Park's hotels.",
          "Defined content buckets and pillars so every post has a clear job.",
          "Proposed a full page revamp that matches the brand's overall campaign."] },
    ],
  },
  {
    id: "forward",
    num: "05",
    title: "Social media way forward",
    intro:
      "Social media roadmaps for pages that are *launching or relaunching*, covering content, visual direction and competitive positioning.",
    services: ["Concepts", "Inspiration", "Competitor analysis", "Content buckets & pillars", "Highlight icons", "Reel covers", "Font styles", "Design language"],
    brands: [
      { id: "hamoni-forward", handles: ["hamonicafeggn"], tag: "A clear direction for an existing page.", stamp: "Revamp", name: "Hamoni", cat: "Existing page · Revamp", logo: "hamoni.png", logoPad: true, logoBg: "#6d6c40",
        text: "Hamoni had an existing page that was not yet representing the brand effectively. I reviewed its current presence, studied competitors, identified opportunities and set out a clear direction to give the profile a cohesive, finished look.",
        points: [
          "Reviewed the existing page and set new concepts for it to follow.",
          "Gathered inspiration and analysed competitors across golf and café pages.",
          "Designed highlight icons and reel covers so the profile looks finished.",
          "Picked the font style for posts and covers."] },
      { id: "twohands", tag: "A launch-ready social presence.", stamp: "Opening soon", name: "Two Hands", cat: "New café · Delhi", logo: null,
        text: "Two Hands is a new café in Delhi, and its social media presence needed to be defined before opening. I developed a launch-ready direction covering content, visual identity and positioning within a competitive café market.",
        points: [
          "Set the content buckets and pillars before the café opens its doors.",
          "Chose the fonts and design language the page will use.",
          "Mapped competing cafés in Delhi and pulled together inspiration.",
          "Planned how the page should look on day one."] },
      { id: "ergo", handles: ["cafe.ergo"], tag: "Social direction ahead of opening.", stamp: "Opening soon", name: "Ergo", cat: "New café · Delhi", logo: null,
        text: "Ergo is a new café in Delhi that required a social media identity ahead of its launch. I created a clear direction for its content and visual language, with positioning designed to stand out in the city's café landscape.",
        points: [
          "Defined what the page will talk about, with buckets and pillars ready for launch.",
          "Set the fonts and design language to match the space.",
          "Studied competitors in Delhi's café scene and gathered inspiration.",
          "Gave the team a social direction to launch with."] },
    ],
  },
];
