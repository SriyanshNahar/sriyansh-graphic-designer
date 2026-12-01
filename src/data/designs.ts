export type DesignCategory =
  | "CorelDRAW & Packaging"
  | "Product Creatives"
  | "Campaign & Festive"
  | "Infographics & Events"
  | "AI Portraits & Visuals";

export type CreativeDesign = {
  id: string;
  title: string;
  category: DesignCategory;
  client: string;
  image: string;
  pdfUrl?: string;
  specs?: string;
  fit?: "cover" | "contain";
  tools: string[];
  description: string;
};

export const CREATIVE_DESIGNS: CreativeDesign[] = [
  // CorelDRAW Packaging, Product & Custom Designs
  {
    id: "corel-blue-hanger",
    title: "Blue Hanger — Courier Bag Print Layout",
    category: "CorelDRAW & Packaging",
    client: "Blue Hanger (BioMeta Polypack)",
    image: "/assets/corel-designs/corel-01.png",
    pdfUrl: "/assets/corel-designs/corel-01.pdf",
    specs: "Bag: 14×16+2 in · Print: 13×13.5 in",
    fit: "contain",
    tools: ["CorelDRAW", "Print Layout", "Packaging Artwork"],
    description:
      "Production-ready courier bag artwork featuring 2-inch flap & 0.5-inch bleed margins, custom service iconography, QR/app callout, and three Ahmedabad branch addresses.",
  },
  {
    id: "corel-bamburry",
    title: "Bamburry — Front & Back Courier Bag",
    category: "CorelDRAW & Packaging",
    client: "Bamburry (BioMeta Polypack)",
    image: "/assets/corel-designs/corel-02.png",
    pdfUrl: "/assets/corel-designs/corel-02.pdf",
    specs: "Bag: 9×9.5+2 in · Front & Back Print: 8×9 in",
    fit: "contain",
    tools: ["CorelDRAW", "Repeat Pattern", "Print Setup"],
    description:
      "Dual-side courier mailer artwork with botanical cotton motifs, exact 2-inch flap and 0.5-inch side tolerances, and compostable compliance footer.",
  },
  {
    id: "corel-dhruvi-healthcare",
    title: "Dhruvi Healthcare — W-Cut Carry Bag",
    category: "CorelDRAW & Packaging",
    client: "Dhruvi Healthcare Pvt. Ltd.",
    image: "/assets/corel-designs/corel-03.png",
    pdfUrl: "/assets/corel-designs/corel-03.pdf",
    specs: "Bag: 10×13 in · Print: 5×7.85 in",
    fit: "contain",
    tools: ["CorelDRAW", "Die-Line Setup", "Typography"],
    description:
      "Single-colour maroon W-cut carry bag artwork with dotted die-cut handle guide, Keimed Group mark, and structured branch contact cards.",
  },
  {
    id: "corel-jagdish-farshan",
    title: "Shree Jagdish Farshan — W-Cut Carry Bag",
    category: "CorelDRAW & Packaging",
    client: "Ratan-Keshav / Shree Jagdish Farshan",
    image: "/assets/corel-designs/corel-04.png",
    pdfUrl: "/assets/corel-designs/corel-04.pdf",
    specs: "Bag: 11×14 in · Print: 6×6.5 in",
    fit: "contain",
    tools: ["CorelDRAW", "Brand Adaptation", "Print Ready"],
    description:
      "Heritage food-brand W-cut carry bag layout with centred emblem balance, gusset fold guides, and BioMeta Polypack CPCB compostable certification block.",
  },
  {
    id: "corel-unheld-logo",
    title: "UNHELD — Custom Brand Logo Design",
    category: "CorelDRAW & Packaging",
    client: "UNHELD (Custom Branding)",
    image: "/assets/corel-designs/corel-05.png",
    pdfUrl: "/assets/corel-designs/corel-05.pdf",
    specs: "Vector Identity · Monogram & Wordmark",
    fit: "contain",
    tools: ["CorelDRAW", "Illustrator", "Logo Design"],
    description:
      "Minimalist geometric U-monogram and custom letterspaced wordmark designed for clean scalability across packaging, apparel tags, and digital surfaces.",
  },
  {
    id: "corel-karnavati-16x20",
    title: "Karnavati Dairy — 16×20 W-Cut Carry Bag",
    category: "CorelDRAW & Packaging",
    client: "Karnavati Dairy (BioMeta Polypack)",
    image: "/assets/corel-designs/corel-06.png",
    pdfUrl: "/assets/corel-designs/corel-06.pdf",
    specs: "Bag: 16×20 in · Front & Back Print: 9×10 in",
    fit: "contain",
    tools: ["CorelDRAW", "2-Colour Separation", "Packaging"],
    description:
      "Large-format front and back carry bag layout set up in cyan and magenta spot colours showcasing Karnavati Dairy's full product catalogue.",
  },
  {
    id: "corel-karnavati-13x16",
    title: "Karnavati Dairy — 13×16 Carry Bag Variant",
    category: "CorelDRAW & Packaging",
    client: "Karnavati Dairy (BioMeta Polypack)",
    image: "/assets/corel-designs/corel-07.png",
    pdfUrl: "/assets/corel-designs/corel-07.pdf",
    specs: "Bag: 13×16 in · Front & Back Print: 7×8 in",
    fit: "contain",
    tools: ["CorelDRAW", "Artwork Resizing", "Print Production"],
    description:
      "Proportionally resized 13×16 W-cut bag adaptation maintaining crisp hierarchy, typography legibility, and consistent two-colour alignment.",
  },
  {
    id: "corel-arsh-allure",
    title: "Arsh Allure — Luxury D-Cut Carry Bag",
    category: "CorelDRAW & Packaging",
    client: "Arsh Allure (BioMeta Polypack)",
    image: "/assets/corel-designs/corel-08.png",
    pdfUrl: "/assets/corel-designs/corel-08.pdf",
    specs: "Bag: 16×20 in · Print: 13×13.5 in",
    fit: "contain",
    tools: ["CorelDRAW", "Monogram Design", "Luxury Packaging"],
    description:
      "Gold-on-black modest fashion D-cut carry bag featuring a custom intertwined AR monogram, scannable Instagram QR code, and Hyderabad store details.",
  },
  {
    id: "corel-saad-bakery",
    title: "Saad Bakery — Front & Back W-Cut Bag",
    category: "CorelDRAW & Packaging",
    client: "Saad Bakery (BioMeta Polypack)",
    image: "/assets/corel-designs/corel-09.png",
    pdfUrl: "/assets/corel-designs/corel-09.pdf",
    specs: "Bags: 15×18 & 18×21 in · Print: 8×9.5 / 8×10.3 in",
    fit: "contain",
    tools: ["CorelDRAW", "2-Colour Print", "Custom Illustration"],
    description:
      "Dual-variant bakery carry bag artwork in red and royal blue featuring custom pastry illustrations, product pill bar, and quality icons.",
  },
  {
    id: "corel-imperial-bakery-14x18",
    title: "Imperial Bakery — 14×18 Classic Maroon Bag",
    category: "CorelDRAW & Packaging",
    client: "Imperial Bakery (Est. 1936)",
    image: "/assets/corel-designs/corel-10.png",
    pdfUrl: "/assets/corel-designs/corel-10.pdf",
    specs: "Bag: 14×18 in · Print: 8×10.9 / 8×10.7 in",
    fit: "contain",
    tools: ["CorelDRAW", "Packaging Artwork", "Multi-Branch Layout"],
    description:
      "Front and back maroon carry bag layout featuring wheat vector accents, heritage emblem, and 4 numbered Ahmedabad branch listings.",
  },
  {
    id: "corel-imperial-bakery-12x14",
    title: "Imperial Bakery — 12×14 Illustrated Bag",
    category: "CorelDRAW & Packaging",
    client: "Imperial Bakery (Est. 1936)",
    image: "/assets/corel-designs/corel-11.png",
    pdfUrl: "/assets/corel-designs/corel-11.pdf",
    specs: "Bag: 12×14 in · Print: 6.5×8.5 / 6×8.5 in",
    fit: "contain",
    tools: ["CorelDRAW", "Awning Frame", "Print Adaptation"],
    description:
      "Compact 12×14 bakery bag variant styled with a storefront awning border, baked-goods sketches, and 6 Ahmedabad branch cards.",
  },
  {
    id: "corel-blue-hanger-20x26",
    title: "Blue Hanger — 20×26 Navy W-Cut Bag",
    category: "CorelDRAW & Packaging",
    client: "Blue Hanger (BioMeta Polypack)",
    image: "/assets/corel-designs/corel-12.png",
    pdfUrl: "/assets/corel-designs/corel-12.pdf",
    specs: "Bag: 20×26 in · Print: 11×16.1 in",
    fit: "contain",
    tools: ["CorelDRAW", "Large Format", "Garment Packaging"],
    description:
      "Large 20×26 navy-and-peach laundry & dry-clean carry bag featuring 8 service icons, free pick-up banner, app download CTA, and 3 store locations.",
  },
  {
    id: "corel-shahi-zaffran",
    title: "Shahi Zaffran Restaurant — Takeaway Bag",
    category: "CorelDRAW & Packaging",
    client: "Shahi Zaffran Restaurant",
    image: "/assets/corel-designs/corel-13.png",
    pdfUrl: "/assets/corel-designs/corel-13.pdf",
    specs: "Print: 8×10.5 in · W-Cut Carry Bag",
    fit: "contain",
    tools: ["CorelDRAW", "Calligraphy Type", "QR Integration"],
    description:
      "Restaurant takeaway carry bag featuring gold saffron botanical accents, framed quality badges, and a scannable location QR code.",
  },
  {
    id: "corel-shahi-zaffran-13x16",
    title: "Shahi Zaffran — 13×16 Variant",
    category: "CorelDRAW & Packaging",
    client: "Shahi Zaffran Restaurant",
    image: "/assets/corel-designs/corel-14.png",
    pdfUrl: "/assets/corel-designs/corel-14.pdf",
    specs: "Bag: 13×16 in · Print: 8×9 in",
    fit: "contain",
    tools: ["CorelDRAW", "Size Adaptation", "Print Ready"],
    description:
      "Adapted 13×16 W-cut restaurant bag maintaining balanced saffron gold framing, location QR, and CPCB compostable seal.",
  },
  {
    id: "corel-mahadev-medical",
    title: "Mahadev Medical — Gujarati Pharmacy Bag",
    category: "CorelDRAW & Packaging",
    client: "Mahadev Medical & Provision Store",
    image: "/assets/corel-designs/corel-15.png",
    pdfUrl: "/assets/corel-designs/corel-15.pdf",
    specs: "Bag: 10×13 in · Print: 6×8.5 in",
    fit: "contain",
    tools: ["CorelDRAW", "Gujarati Typography", "Iconography"],
    description:
      "Forest-green regional pharmacy bag set in Gujarati typography featuring custom medical emblem, category icons, and free home delivery callout.",
  },
  {
    id: "corel-truebatch-pouch",
    title: "TrueBatch — Gusseted Flour Packaging",
    category: "CorelDRAW & Packaging",
    client: "TrueBatch Micro-Milling",
    image: "/assets/corel-designs/corel-16.png",
    pdfUrl: "/assets/corel-designs/corel-16.pdf",
    specs: "Bag: 13×22+5+4 in (2.5\" gussets) · Print: 8×13 in",
    fit: "contain",
    tools: ["CorelDRAW", "Gusset Layout", "Editorial Packaging"],
    description:
      "Full gusseted micro-milling flour bag layout featuring comparison infographics, dedicated 4'×6' nutrition label zone, FSSAI info, and dual QR codes.",
  },
  {
    id: "corel-bharat-clothing",
    title: "Bharat Clothing Factory — Eco Courier Bag",
    category: "CorelDRAW & Packaging",
    client: "Bharat Clothing Factory (BCF)",
    image: "/assets/corel-designs/corel-17.png",
    pdfUrl: "/assets/corel-designs/corel-17.pdf",
    specs: "Bag: 13×16+2 in · Print: 12.3×14.9 in",
    fit: "contain",
    tools: ["CorelDRAW", "Bold Typography", "Apparel Mailer"],
    description:
      "Apparel courier bag with 2-inch flap & 0.25-inch tolerances, bold typographic sustainability statement, and six eco-certification badges.",
  },
  {
    id: "corel-mangal-agarbatti",
    title: "Mangal Agarbatti House — D-Cut Carry Bag",
    category: "CorelDRAW & Packaging",
    client: "Mangal Agarbatti House, Jaipur",
    image: "/assets/corel-designs/corel-18.png",
    pdfUrl: "/assets/corel-designs/corel-18.pdf",
    specs: "Bag: 9×14 in · Print: 5.5×10 in",
    fit: "contain",
    tools: ["CorelDRAW", "Custom Lettering", "Vector Illustration"],
    description:
      "Deep-teal D-cut carry bag featuring custom incense-smoke vector artwork, stylized Mangal logotype, and clean white single-colour print setup.",
  },

  // Social Media & Brand Creatives
  {
    id: "w-cut-carry-bag",
    title: "Your Brand Travels With Every Package",
    category: "Product Creatives",
    client: "BioMeta Polypack",
    image: "/assets/designs/01-w-cut-carry-bag.jpg",
    tools: ["Photoshop", "CorelDRAW", "Social Media"],
    description:
      "Social media product showcase highlighting custom-printed W-Cut Carry Bags, brand visibility, and product line icons.",
  },
  {
    id: "bulk-operations-dispatch",
    title: "Made for the Way Businesses Work",
    category: "Product Creatives",
    client: "BioMeta Polypack",
    image: "/assets/designs/02-bulk-operations-dispatch.jpg",
    tools: ["Photoshop", "Visual Branding", "Social Media"],
    description:
      "Multi-panel real-photo creative showcasing bulk raw material stock, neatly stacked W-cut bags, and dispatch-ready packaging.",
  },
  {
    id: "vci-zipper-bags-studio",
    title: "VCI Zipper Bags — Corrosion Protection",
    category: "Product Creatives",
    client: "BioMeta Polypack",
    image: "/assets/designs/05-vci-zipper-bags-studio.jpg",
    tools: ["Photoshop", "Illustrator", "Product Creative"],
    description:
      "Industrial product creative for VCI Zipper Bags emphasizing rust-free component protection with clean studio lighting.",
  },
  {
    id: "vci-zipper-bags-sky",
    title: "VCI Zipper Bags — Sky Edition",
    category: "Product Creatives",
    client: "BioMeta Polypack",
    image: "/assets/designs/06-vci-zipper-bags-sky.jpg",
    tools: ["Photoshop", "Visual Branding", "Social Media"],
    description:
      "Alternate atmospheric variation of the VCI Zipper Bag campaign designed for multi-platform A/B social media testing.",
  },
  {
    id: "compostable-garbage-bag",
    title: "Compostable Garbage Bag Spotlight",
    category: "Product Creatives",
    client: "BioMeta Polypack",
    image: "/assets/designs/07-compostable-garbage-bag.jpg",
    tools: ["Photoshop", "Illustrator", "Brand Layout"],
    description:
      "Clean eco-friendly product card highlighting leak-proof, tear-resistant, and 100% compostable garbage bags in multiple sizes.",
  },
  {
    id: "d-cut-carry-bags",
    title: "D-Cut Carry Bags — Key Features",
    category: "Product Creatives",
    client: "BioMeta Polypack",
    image: "/assets/designs/10-d-cut-carry-bags.jpg",
    tools: ["CorelDRAW", "Photoshop", "Packaging Design"],
    description:
      "Feature breakdown post for multicolor D-Cut Carry Bags targeting fashion retail, electronics, FMCG, and food & beverage brands.",
  },
  {
    id: "two-layer-courier-bag",
    title: "Packaging Starts With the Details",
    category: "Product Creatives",
    client: "BioMeta Polypack",
    image: "/assets/designs/12-two-layer-courier-bag.jpg",
    tools: ["Photoshop", "CorelDRAW", "Print Spec"],
    description:
      "Technical breakdown creative illustrating two-layer courier bag construction (light grey outer, black inner) and two-color print finish.",
  },
  {
    id: "compostable-stretch-film",
    title: "Compostable Stretch Film Campaign",
    category: "Product Creatives",
    client: "BioMeta Polypack",
    image: "/assets/designs/13-compostable-stretch-film.jpg",
    tools: ["Photoshop", "Visual Branding", "Social Media"],
    description:
      "Logistics and industrial pallet-wrap creative spotlighting high stretch, cling strength, and printable branding.",
  },
  {
    id: "biometa-wcut-bag-mockup",
    title: "BioMeta Polypack — Printed W-Cut Bag Mockup",
    category: "Product Creatives",
    client: "BioMeta Polypack",
    image: "/assets/designs/16-biometa-wcut-bag-mockup.jpg",
    fit: "contain",
    tools: ["CorelDRAW", "Photoshop", "Product Mockup"],
    description:
      "Photorealistic printed W-cut carry bag mockup for BioMeta Polypack Private Limited showcasing Head Office, Stadium, and Khokhra branch details with an 'I Am Not Plastic' footer.",
  },
  {
    id: "happy-dussehra-campaign",
    title: "Happy Dussehra — End Plastic Waste",
    category: "Campaign & Festive",
    client: "BioMeta Polypack",
    image: "/assets/designs/03-happy-dussehra-campaign.jpg",
    tools: ["Photoshop", "AI Creative Workflow", "Typography"],
    description:
      "High-impact festive campaign visual pairing Dussehra storytelling with BioMeta Polypack's sustainability mission.",
  },
  {
    id: "happy-diwali-diyas",
    title: "Happy Diwali — Joy Without a Mark",
    category: "Campaign & Festive",
    client: "BioMeta Polypack",
    image: "/assets/designs/09-happy-diwali-diyas.jpg",
    tools: ["Photoshop", "Brand Identity", "Social Media"],
    description:
      "Warm festive Diwali greeting post featuring branded ceramic diyas, eco-friendly badges, and CPCB-approved messaging.",
  },
  {
    id: "this-diwali-mailer",
    title: "This Diwali — Sustainable Mailer Post",
    category: "Campaign & Festive",
    client: "BioMeta Polypack",
    image: "/assets/designs/14-this-diwali-mailer.jpg",
    tools: ["Photoshop", "Packaging Mockup", "Typography"],
    description:
      "Lifestyle festive flat-lay featuring a custom-printed BioMeta Polypack mailer bag sealed with a Happy Diwali sticker.",
  },
  {
    id: "gandhi-jayanti-campaign",
    title: "Gandhi Jayanti — Swachhta Ki Aur",
    category: "Campaign & Festive",
    client: "BioMeta Polypack",
    image: "/assets/designs/15-gandhi-jayanti-campaign.jpg",
    tools: ["Photoshop", "Composite Design", "Bilingual Type"],
    description:
      "Thematic Gandhi Jayanti campaign creative using iconic dual-lens framing to spotlight clean, compostable carry & garment bags.",
  },
  {
    id: "sustainability-process-infographic",
    title: "Focus on the Process Infographic",
    category: "Infographics & Events",
    client: "BioMeta Polypack",
    image: "/assets/designs/04-sustainability-process-infographic.jpg",
    tools: ["Illustrator", "Photoshop", "Information Design"],
    description:
      "Step-by-step visual journey connecting quality raw material, advanced manufacturing, reliable packaging, and on-time delivery.",
  },
  {
    id: "plast-pack-2026-expo",
    title: "PLAST PACK 2026 Exhibition Invite",
    category: "Infographics & Events",
    client: "BioMeta Polypack",
    image: "/assets/designs/08-plast-pack-2026-expo.jpg",
    tools: ["CorelDRAW", "Photoshop", "Event Branding"],
    description:
      "Official trade-show invitation creative for PLAST PACK 2026 in Indore featuring custom 3D booth visualization and stall details.",
  },
  {
    id: "multiple-industries-infographic",
    title: "One Solution, Multiple Industries",
    category: "Infographics & Events",
    client: "BioMeta Polypack",
    image: "/assets/designs/11-multiple-industries-infographic.jpg",
    tools: ["Illustrator", "CorelDRAW", "Catalog Design"],
    description:
      "Comprehensive industry-mapping graphic covering Retail, Industrial, Apparel, Healthcare, Food & FMCG, and Waste Management.",
  },
  // AI-Created Visuals & Portraits
  {
    id: "ai-defender-mist",
    title: "Alpine Mist — Defender Editorial Portrait",
    category: "AI Portraits & Visuals",
    client: "Personal AI Concept",
    image: "/assets/ai-creations/ai-01-defender-mist.jpg",
    tools: ["Adobe Firefly", "AI Image Generation", "Photoshop"],
    description:
      "AI-generated atmospheric mountain road portrait styled with overcast fog, wet asphalt reflections, and monochrome outerwear.",
  },
  {
    id: "ai-thar-monochrome",
    title: "Midnight Monochrome — Rooftop Study",
    category: "AI Portraits & Visuals",
    client: "Personal AI Concept",
    image: "/assets/ai-creations/ai-02-thar-monochrome.jpg",
    tools: ["AI Image Generation", "Photoshop", "B&W Grading"],
    description:
      "High-contrast black-and-white night lifestyle visual blending classic street lighting with sharp editorial composition.",
  },
  {
    id: "ai-defender-alpine",
    title: "Mountain Pass — Defender Concept II",
    category: "AI Portraits & Visuals",
    client: "Personal AI Concept",
    image: "/assets/ai-creations/ai-03-defender-alpine.jpg",
    tools: ["Adobe Firefly", "AI Image Generation", "Color Grading"],
    description:
      "Refined daylight mountain-pass variation balancing natural overcast tones, crisp highlights, and realistic vehicle reflections.",
  },
  {
    id: "ai-night-suv-duo",
    title: "Dual Headlights — Night Street Scene",
    category: "AI Portraits & Visuals",
    client: "Personal AI Concept",
    image: "/assets/ai-creations/ai-04-night-suv-duo.jpg",
    tools: ["AI Image Generation", "Lighting Match", "Composite"],
    description:
      "Cinematic night-street AI visual balanced between warm amber indicators and cool LED headlights on rain-slicked tarmac.",
  },
  {
    id: "ai-fortuner-bw",
    title: "Urban Noir — Monochrome SUV Portrait",
    category: "AI Portraits & Visuals",
    client: "Personal AI Concept",
    image: "/assets/ai-creations/ai-05-fortuner-bw.jpg",
    tools: ["AI Image Generation", "B&W Grading", "Retouching"],
    description:
      "Editorial black-and-white contrast study pairing clean black-and-white wardrobe styling with wet-pavement reflections.",
  },
  {
    id: "ai-royal-enfield-heritage",
    title: "Heritage Courtyard — Classic Cruiser",
    category: "AI Portraits & Visuals",
    client: "Personal AI Concept",
    image: "/assets/ai-creations/ai-06-royal-enfield-heritage.jpg",
    tools: ["Adobe Firefly", "AI Image Generation", "Color Tone"],
    description:
      "AI-created heritage architectural scene pairing a classic Royal Enfield motorcycle with monsoon-washed stone arches and foliage.",
  },
  {
    id: "ai-scorpio-casual",
    title: "Overcast Drive — Street Style Concept",
    category: "AI Portraits & Visuals",
    client: "Personal AI Concept",
    image: "/assets/ai-creations/ai-07-scorpio-casual.jpg",
    tools: ["AI Image Generation", "Photoshop", "Visual Direction"],
    description:
      "Natural-light AI lifestyle portrait framed against dense green foliage and matte black automotive detailing.",
  },
];
