// Isha's work, grouped into the three portfolio sections.
// logo: file (or list of files) in ../assets/logos/; null = typographic cover. logoBg fills around the logo, logoPad is the space around it in percent, tuned so logos look the same size.
// tag: one-line hook shown in the pop-up
// handles: Instagram accounts (null/absent = not confirmed yet)
// points: what was done for this brand, shown as bullets
// photos: the brand's highest-viewed campaign content, one entry per ../assets/brand/<id>-<n>.jpg as [views, campaign]; either may be left out
// events: events covered for the brand [name, date or place, description], shown in the pop-up with eventsText above them
// files: brand collateral in ../assets/collateral/, shown as a folder inside the brand's pop-up [file, title, group if any]; cutouts = transparent images
// shots: website screenshots in ../assets/web/ [file, caption]; challenge, strategy and steps tell the website story
const eventsText = "I planned and managed event coverage from the initial brief through to publication. This included defining the shot list and coverage plan for each event, recording bytes with key attendees, and planning and managing the social media strategy before, during and after the occasion.";
window.WORK = [
  {
    id: "social",
    num: "01",
    title: "Social Media",
    intro:
      "Strategy, content calendars, shoots and advertising for brands across hospitality, luxury retail, fashion, FMCG and education.",
    services: ["Social media management", "Strategy", "Campaign planning", "Seasonal & occasion content", "Shoot planning", "Performance marketing", "Event coverage"],
    brands: [
      { id: "chanakya", handles: ["the.chanakya"], tag: "Quiet luxury, consistently told.", name: "The Chanakya", cat: "Luxury retail · New Delhi", logo: "chanakya.png", logoPad: 17, eventsText, photos: [["338K","Messika"],["252K","Tiffany & Co."],["206K","Van Cleef & Arpels Boutique"],["202K","Festive Gifting"],["201K","An Afternoon With Van Cleef & Arpels"],["168K","Golden Goose Co-Creation"]],
        text: "The Chanakya is one of Delhi's most established luxury destinations, and its audience expects a level of restraint that matches the space. I developed a refined, editorial voice for the brand and ensured that every campaign, from festive moments to new store launches, remained consistent with that positioning.",
        points: [
          "Managed the page end to end, keeping a quiet, editorial luxury voice across every post.",
          "Built the content strategy around the luxury houses, dining and experiences under one roof.",
          "Planned festive, seasonal and brand-launch campaigns across the year.",
          "Planned shoots and ran performance marketing to bring attention and footfall to launches and events."],
        events: [
          ["Luxury Shopping Festival","DLF Emporio And The Chanakya","The flagship shopping festival of DLF Luxury Malls, held across both destinations in summer and winter editions. Patrons receive curated gifts with their purchases, and the highest spender is awarded a luxury getaway."],
          ["Ralph Lauren Holiday Collection Showcase","December 2026","A festive evening hosted with Ralph Lauren at The Chanakya, presenting the holiday season in the house's timeless American style, with Shanaya Kapoor among the guests."],
          ["Imagine Art And Design Fair","Café C, October 2025","The Chanakya partnered with the fair to host Vernissage, its exclusive preview evening, which brought together leading galleries, artists, designers, curators and collectors."],
          ["Van Cleef & Arpels Boutique Launch","October 2026","The opening of the Maison's first boutique in India. The space pairs a façade inspired by the 1920s with private salons and a tea room, and presents High Jewellery, jewellery and watches."],
          ["Judith Leiber Couture Launch","April 2026","The opening of the New York house's boutique, known for its crystal-embellished minaudières. A preview for media and creators was followed by a celebratory evening at Café C."],
          ["French Embassy Rendezvous 2026","Embassy Of France","An engagement with the Embassy of France celebrating the French art de vivre, and the close association between French luxury houses and The Chanakya."],
          ["Italian Embassy Rendezvous 2026","La Dolce Vita, October 2026","A celebration of Italian luxury and craftsmanship, presented with the Embassy of Italy and the Italian Trade Agency. Collection showcases and private previews by Italian maisons led into an evening of Italian cuisine and live music."]] },
      { id: "dlfemporio", handles: ["dlfemporio"], tag: "One voice for many luxury houses.", name: "DLF Emporio", cat: "Luxury retail · New Delhi", logo: "dlfemporio.png", eventsText, photos: [["56.4K","Harper's Bazaar LuXperiences"],["51K","Harper's Bazaar LuXperiences"],["43.2K","Vogue Forces Of Fashion"],["41.7K","Vogue Forces Of Fashion"],["35K"],["33.3K","Vogue Forces Of Fashion"]],
        text: "DLF Emporio is home to a large portfolio of luxury houses, each with its own calendar and visual standards. I approached the page with an editorial perspective, giving the mall a single, coherent identity while allowing each brand to be presented on its own terms.",
        points: [
          "Managed always-on social for the mall while holding one consistent luxury identity.",
          "Shaped the strategy around the brands, events and fashion moments that happen at Emporio.",
          "Planned campaign calendars for brand launches, occasions and the festive season.",
          "Planned shoots and used performance marketing to take key campaigns beyond existing followers."],
        events: [
          ["Treasury Of Trousseau","September 2026","DLF Emporio's marquee wedding and couture showcase. Over three days, designers including Tarun Tahiliani, Gaurav Gupta and Arpita Mehta presented new collections through intimate lunches, conversations and fashion presentations."],
          ["Vogue Forces Of Fashion","November To December 2026","Vogue India's immersive exhibition on the theme of Material Matters, examining how unexpected materials, craft and technology are reshaping fashion, design and art through curated installations."],
          ["LuXperiences","With Harper's Bazaar India","A luxury conclave that brings together designers, industry leaders and tastemakers. Panel conversations on craftsmanship, design and the future of luxury in India conclude with a gala evening."],
          ["Imagine At Emporio","July 2026","A two-day, museum-inspired showcase on the theme A Night At The Museum. Café Emporio brought international luxury brands together with works by artists such as S.H. Raza and M.F. Husain, accompanied by workshops."]] },
      { id: "advaya", handles: ["labeladvaya"], tag: "Craft-led storytelling for every collection.", name: "Label Advaya", cat: "Fashion", logo: "advaya.png", photos: [["579K"],["497K"],["476K"],["443K"],["152K"]],
        text: "Advaya is a craft-led label, and its value lies in the care behind each piece. I focused on communicating that craftsmanship clearly, so that every collection was introduced with the context and story needed to build genuine appreciation before purchase.",
        points: [
          "Managed the label's social and kept the feed true to its craft-led identity.",
          "Built a strategy that gives every collection a story arc, from teaser to launch.",
          "Planned festive and occasion campaigns around the label's drops.",
          "Planned styling-led shoots and ran performance marketing to turn interest into sales."] },
      { id: "hyatt", handles: ["hyattregencyjaipurmansarovar"], tag: "Turning reach into stays and bookings.", name: "Hyatt Regency Jaipur Mansarovar", cat: "Hospitality · Jaipur", logo: "hyatt.png", photos: [["60.5K"],["54.7K"],[],[],[],[]],
        text: "Hyatt Regency Jaipur Mansarovar serves two distinct audiences, travellers choosing where to stay and local guests looking for dining and celebration venues. I shaped the communication to address both, positioning the hotel as a destination in Jaipur and as a regular choice for the city.",
        points: [
          "Managed social for the hotel across rooms, dining, events and celebrations.",
          "Set a strategy that speaks to travellers and to the local Jaipur audience.",
          "Planned seasonal and occasion campaigns, from festive dining to wedding season.",
          "Planned shoots and ran performance marketing to turn reach into stays and table bookings."] },
      { id: "riga", handles: ["divarestaurants"], tag: "Food-first content across every outlet.", name: "Riga Foods · Diva", cat: "Restaurants · New Delhi", logo: "diva.png", logoPad: 22, photos: [["78.5K","Settimana At Diva"],["67.2K"],["60.6K"],["57K"],["22.3K"]],
        text: "Riga Foods operates several restaurants, and each outlet needed a clear identity of its own. I developed a food-led approach that kept every restaurant distinct while presenting the menu in a way that encourages guests to visit.",
        points: [
          "Managed social across the Riga Foods restaurant family, giving each outlet a voice of its own.",
          "Built a food-first strategy around the menus, the dishes and the dining experience.",
          "Planned menu launches, festive calendars and cuisine-led campaigns.",
          "Planned food shoots and ran performance marketing to drive reservations."] },
      { id: "sobisco", handles: ["sobisco.india"], tag: "A familiar brand with a warmer voice.", name: "Sobisco", cat: "FMCG · Biscuits", logo: "sobisco.png", logoPad: 6, photos: [["","Swad Aisa, Khushiyon Jaisa"],["","Ways To Say I Love You"],["","Basic Human Needs"],[]],
        text: "Sobisco is a mass-market FMCG brand, where purchase decisions are driven by familiarity and trust. I gave the brand a warmer, more conversational voice and aligned its communication with regional markets, key occasions and the needs of its distribution network.",
        points: [
          "Managed social for a mass FMCG brand and made its voice conversational and relatable.",
          "Built the strategy on consumer insight, with regional content for different markets.",
          "Planned festive and occasion campaigns across the year.",
          "Ran Meta performance campaigns that supported distributor growth."] },
      { id: "anytyme", handles: ["anytymenamkeen"], tag: "A distinct personality for every product.", name: "Anytyme Namkeen", cat: "FMCG · Snacks", logo: "anytyme.png", logoPad: 13, photos: [["38.3K","Rings"],["27.9K","Butter Popcorn"],["","Nimki"],["","New Year"]],
        text: "Anytyme operates in an impulse-driven category, where personality plays a significant role in brand recall. I developed a lively, engaging voice for the brand and ensured that each product in the range received dedicated attention.",
        points: [
          "Managed social for the snack brand and gave it a playful, shareable personality.",
          "Built the strategy around snacking occasions and the moments when consumers reach for the product.",
          "Planned product launches and occasion campaigns across the range.",
          "Planned shoots and ran performance marketing behind the content that worked best."] },
      { id: "sisplay", handles: ["sisplay_kolkata"], tag: "Communication built on parents' trust.", name: "SIS Play Kolkata", cat: "Education · Preschool", logo: "sisplay.png", logoPad: 24, photos: [["","Diwali Mela"],["","Discover & Learn"],["","Christmas"],["","Children's Day"],[]],
        text: "For a preschool, trust is the most important factor in a parent's decision. I built the brand's communication around the school's people, values and everyday environment, so that parents gain confidence in SIS Play before they make an enquiry.",
        points: [
          "Managed social for the preschool, written for parents first.",
          "Built a strategy centred on trust, featuring the classrooms, the teachers and the school's approach to learning.",
          "Planned event, festival and admissions campaigns through the school year.",
          "Planned shoots and ran performance marketing to bring in admission enquiries."] },
      { id: "ama", handles: ["amastays_trails"], tag: "Heritage stays, thoughtfully positioned.", name: "amã Stays & Trails", cat: "Hospitality · Homestays", logo: "ama.png", logoBg: "#bf5130", photos: [["55K"],["63.1K","Stories & Spaces"],["366K","Kashi House"],["49.3K"],["39.7K"],["35.6K"]],
        text: "amã Stays & Trails offers heritage properties and slow, restorative travel experiences. I positioned each property around the experience it offers and timed the communication to reach travellers as they begin planning their trips.",
        points: [
          "Managed social for the collection of heritage bungalows and homestays.",
          "Built a destination-led strategy that gives each property its own story.",
          "Planned seasonal escape and occasion campaigns timed to when people plan their trips.",
          "Planned property shoots and ran performance marketing to drive bookings."] },
      { id: "azzea", handles: ["azzea.in"], tag: "Craftsmanship at the centre of the brand.", name: "Azzéa", cat: "Luxury footwear", logo: "azzea.jpg", photos: [["177K"],["43.2K"],["33.4K"],["23K","Her Own Rhythm"]],
        text: "Azzéa is a handcrafted luxury footwear label, and its craftsmanship is central to its value. I built the brand's presence around the making and design of each product, establishing a refined tone that reflects its positioning.",
        points: [
          "Managed social for the handcrafted luxury footwear label.",
          "Built a strategy that puts the craft, the materials and the silhouettes first.",
          "Planned collection launches and occasion campaigns.",
          "Planned campaign shoots and ran performance marketing to drive sales."] },
    ],
  },
  {
    id: "branding",
    num: "02",
    title: "Branding",
    intro:
      "Brands built from the ground up, covering the logo, typography, colour palette, packaging and signage.",
    services: ["Brand planning", "Logo", "Typography", "Colour palette", "Packaging", "Merchandising", "Signage", "Social media direction"],
    brands: [
      { id: "hamoni", handles: ["hamonigolf"], tag: "One identity for the greens and the café.", name: "Hamoni Golf & Café", cat: "Golf · Café · Gurugram", logo: "hamoni.png", logoPad: 18, logoBg: "#6d6c40",
        text: "Hamoni brings together a golf camp and a café, and the brand needed to work naturally in both settings. I developed an identity that balances a relaxed café atmosphere with the polish of a golf environment, and applied it consistently across every guest touchpoint.",
        points: [
          "Developed the Hamoni identity, including the logo, typography and tone of voice.",
          "Chose a colour palette that ties the golf greens to the café table.",
          "Designed merchandise and signage for the golf camp and the café.",
          "Set the social direction so the page looks like the brand from the first post."],
        cutouts: true,
        files: [
          ["hamoni-takeaway-bag.webp", "Takeaway Bag"],
          ["hamoni-tote.webp", "Tote Bag"],
          ["hamoni-pizza-box.webp", "Pizza Box"],
          ["hamoni-stickers.webp", "Stickers And Labels"]] },
      { id: "savage", handles: ["savagesandwichshop","painkiller.del"], tag: "Two identities, one address.", name: "Savage × Painkiller", cat: "Sandwich shop & bar · Hauz Khas", logo: ["savage-ink.png", "painkiller-ink.png"], logoPad: 14, logoBg: "#efe8d6",
        text: "Savage Sandwich Shop and Bar Painkiller share a single address in Hauz Khas, operating as a sandwich shop by day and a bar by night. I developed a distinct identity for each, while ensuring that the two remain visibly connected as part of the same family.",
        points: [
          "Created two distinct identities for one Hauz Khas address, Savage Sandwich Shop by day and Bar Painkiller by night.",
          "Designed the logos, fonts and colour palettes so the two feel different but clearly related.",
          "Created packaging and merchandise for the sandwich shop.",
          "Planned the signage and the social direction for the launch."],
        files: [
          ["savage-logo.webp", "Primary Logo", "Savage"],
          ["savage-not-sorry.webp", "Not Sorry Artwork", "Savage"],
          ["savage-pattern-1.webp", "Butter Paper, Large Pattern", "Savage"],
          ["savage-pattern-2.webp", "Butter Paper, Small Pattern", "Savage"],
          ["painkiller-menu.webp", "Cocktail Menu", "Painkiller"],
          ["painkiller-matchboxes.webp", "Matchboxes", "Painkiller"],
          ["painkiller-coaster.webp", "Coaster", "Painkiller"]] },
      { id: "dearself", handles: ["todearself"], tag: "A complete brand from concept stage.", name: "Dear Self", cat: "Brand identity", logo: "dearself.svg", logoPad: 20, logoBg: "#42492a",
        text: "Dear Self was developed from concept stage into a complete brand. I defined its purpose and tone of voice, and translated these into a visual identity that remains consistent across packaging, merchandise and digital platforms.",
        points: [
          "Planned the brand from concept stage, defining its purpose and tone of voice.",
          "Designed the logo, chose the fonts and built the colour palette.",
          "Designed packaging and merchandise that carry the identity.",
          "Set the visual direction the brand follows on social."],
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
      "Websites planned as a brand strategy first and a store second, so that every page has a clear job in the customer's journey.",
    services: ["Website planning", "Shopify setup", "Product listing", "Navigation & menu", "Landing page"],
    brands: [
      { id: "almostgods", handles: ["almostgods"], tag: "A store that reflects the brand's world.", name: "Almost Gods", cat: "Streetwear · Website revamp", logo: "almostgods-ink.png", logoPad: 10, logoBg: "#fff", url: "https://almostgods.com/",
        shots: [["ag-home.jpg", "Landing page"], ["ag-all.jpg", "Product listing"], ["ag-stores.jpg", "Store locations"]],
        challenge: "Almost Gods has a distinctive world rooted in myth and ritual, which the previous online store did not fully reflect. The revamp had to bring that world forward without making the store harder to shop.",
        strategy: "Lead with the world, then make shopping simple. The landing page sets the mood of the season through full-screen imagery before it asks for a purchase. The menu then separates two kinds of visitor: those ready to shop go to Men, Women or Gifting, while those who want to know the brand go to Explore, where its story, stores and projects sit together.",
        steps: [
          ["Brand review", "Compared the existing store with the brand's story and visual identity to find where the two did not match."],
          ["Template", "Chose a Shopify template that gives imagery full width and keeps the product pages restrained."],
          ["Product listing", "Decided which products to list and grouped them into clear categories and collections."],
          ["Menu", "Planned the navigation so shoppers reach a collection or a store in a couple of taps."],
          ["Landing page", "Ordered the page to move from the season's story to categories, and then to products."]] },
      { id: "dearself-web", handles: ["todearself"], tag: "The new identity, carried online.", name: "Dear Self", cat: "Intimate wellness · Website", logo: "dearself.svg", logoPad: 20, logoBg: "#42492a", url: "https://www.todearself.com/",
        shots: [["ds-home.jpg", "Welcome note and age check"]],
        challenge: "Intimate wellness is a sensitive category. Visitors need to feel safe and informed before they consider a purchase, and the website had to carry the same character as the new brand identity.",
        strategy: "Earn trust first and sell second. The site opens with a considered note and an age check, which sets a respectful tone from the first screen. Products are arranged by who they are for, which keeps browsing simple and discreet. Articles and expert perspectives sit beside the products, giving visitors a reason to read, return and buy with confidence.",
        steps: [
          ["Brand to web", "Translated the new fonts, colours and tone of voice into rules for the website."],
          ["Site structure", "Planned the pages around three needs: to shop, to learn and to trust the brand."],
          ["Product listing", "Grouped products as For Her, For Him, For Them and Aftercare."],
          ["Content", "Gave articles, expert voices and the brand's story a clear place in the journey."],
          ["Consistency", "Aligned the website with the social page so both feel like one brand."]] },
      { id: "eitherand", handles: ["either.and"], tag: "A website built from the ground up.", name: "Either And", cat: "Handbags · New website", logo: "eitherand-ink.png", logoPad: 14, logoBg: "#cccccb", url: "https://eitherand.com/",
        shots: [["ea-home.jpg", "Landing page"], ["ea-totes.jpg", "Collection page"], ["ea-product.jpg", "Product page"]],
        challenge: "A new handbag brand needed its first website. It had to explain a specific idea, one bag for every part of a full day, and help a first-time visitor choose quickly.",
        strategy: "Organise the store around how the bag is used. The menu goes straight to Totes, Weekenders and Minis, so visitors start from their own day and not from a catalogue. Two brand pages answer the questions a new customer is likely to ask: Our Story explains why the brand exists, and The Craft explains how the bags are made.",
        steps: [
          ["Planning", "Defined what the website needed to say, who it was for and what each page should achieve."],
          ["Site map", "Planned the full structure, from the landing page to policies and support."],
          ["Product listing", "Organised the range by use, with colours and key details visible early."],
          ["Brand pages", "Planned the content that gives a new name credibility."],
          ["Launch", "Oversaw the project from the first plan to a live website."]] },
    ],
  },
];

// About figures for this edition (the shared ../data.js stats are used by the older versions only).
// Career-wide: views summed from the post counts above (5.1M on 36 posts); brands = the 15 here plus 6 from her resume; 11 events plus 10+ launch campaigns; 9 industries.
window.STATS = [
  { value: "20+", label: "Brands built and grown", note: "Luxury retail, hospitality, fashion, FMCG, education and more" },
  { value: "5M+", label: "Organic views earned", note: "Across the brands I have managed on social" },
  { value: "20+", label: "Campaigns, launches and events", note: "From festive campaigns to boutique openings and brand showcases" },
  { value: "8+", label: "Industries served", note: "From luxury and hospitality to FMCG, wellness and sport" },
];
