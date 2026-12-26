/* ==========================================================================
   SaveAtlas Central Coupon Catalog & Metadata
   18 curated Indian online shopping offers (demo catalog) across 8 categories.
   STRICTLY ZERO BLUE hex values anywhere (monogram chips use warm tones only).
   Promo codes stay masked in the UI until a visitor selects "Show Code".
   ========================================================================== */

window.SAVEATLAS_DATA = {
  brand: "SaveAtlas",
  tagline: "Curated Coupons & Verified Codes",
  affiliateDisclosure:
    "some links on this website is Affiliate links. we may earn a commission at no extra cost to you. Our content remains independent and research based",

  contact: {
    name: "Karan Malhotra",
    role: "Editorial & Merchant Partnerships Lead",
    phoneDisplay: "+91 98112 54907",
    phoneHref: "tel:+919811254907",
    email: "support@saveatlas.in",
    emailHref: "mailto:support@saveatlas.in",
    address: "301, Connaught Arcade, Outer Circle, Connaught Place, New Delhi 110001, India",
    hours: "Monday – Saturday, 10:00 AM – 7:00 PM IST"
  },

  categories: [
    {
      id: "fashion",
      name: "Fashion & Handloom",
      shortName: "Fashion",
      description: "Cotton kurtas, linen shirts, kolhapuri footwear, and everyday Indian apparel edits."
    },
    {
      id: "electronics",
      name: "Audio & Gadgets",
      shortName: "Electronics",
      description: "Wireless earbuds, Bluetooth speakers, braided chargers, and home-office gear."
    },
    {
      id: "grocery",
      name: "Grocery & Pantry",
      shortName: "Grocery",
      description: "Single-origin spices, cold-pressed oils, millet packs, and monthly pantry boxes."
    },
    {
      id: "home",
      name: "Home & Kitchenware",
      shortName: "Home",
      description: "Clay cookware, stoneware mugs, copper carafes, and breathable cotton bedding."
    },
    {
      id: "beauty",
      name: "Beauty & Ayurveda",
      shortName: "Beauty",
      description: "Botanical cleansers, sandalwood soaps, cold-pressed hair oils, and lip balms."
    },
    {
      id: "travel",
      name: "Travel & Stays",
      shortName: "Travel",
      description: "Domestic flight windows, boutique homestays, hill retreats, and intercity rail kits."
    },
    {
      id: "books",
      name: "Books & Stationery",
      shortName: "Books",
      description: "Indian fiction, exam guides, fountain-pen notebooks, and desk planners."
    },
    {
      id: "fitness",
      name: "Fitness & Outdoors",
      shortName: "Fitness",
      description: "Cork yoga mats, running socks, resistance loops, and insulated hydration flasks."
    }
  ],

  deals: [
    {
      id: "sa-01",
      brand: "KathaLoom",
      initials: "KL",
      color: "#C2490A",
      category: "fashion",
      categoryLabel: "Fashion & Handloom",
      value: "Flat 20% Off",
      title: "On breathable Chanderi kurtas & cotton shirts",
      description: "Applies to prepaid and UPI orders above ₹1,599 across regular-priced handloom collections.",
      code: "KATHA20",
      type: "Promo Code",
      note: "Excludes clearance & gift cards",
      featured: true
    },
    {
      id: "sa-02",
      brand: "SoundBanyan",
      initials: "SB",
      color: "#211913",
      category: "electronics",
      categoryLabel: "Audio & Gadgets",
      value: "₹500 Off",
      title: "On wireless earbuds & compact desk speakers",
      description: "Use on orders above ₹2,999 with 1-year domestic replacement warranty included.",
      code: "BANYAN500",
      type: "Promo Code",
      note: "One redemption per customer",
      featured: true
    },
    {
      id: "sa-03",
      brand: "SpiceRoot",
      initials: "SR",
      color: "#3E5C2A",
      category: "grocery",
      categoryLabel: "Grocery & Pantry",
      value: "Free Delivery",
      title: "Zero shipping on monthly pantry staple boxes",
      description: "Automatically applied at cart when ordering whole spices, dals, and oils worth ₹899 or more.",
      code: "",
      type: "Direct Deal",
      note: "Auto-applied at merchant checkout",
      featured: true
    },
    {
      id: "sa-04",
      brand: "ClayHarbor",
      initials: "CH",
      color: "#9E3906",
      category: "home",
      categoryLabel: "Home & Kitchenware",
      value: "Up to 25% Off",
      title: "On stoneware dinner sets & earthen cookware",
      description: "Valid on starter kitchen bundles and serving platters over ₹1,799 with protective packaging.",
      code: "CLAY25",
      type: "Promo Code",
      note: "Verify pincode delivery before paying",
      featured: true
    },
    {
      id: "sa-05",
      brand: "VedaLeaf",
      initials: "VL",
      color: "#4F6B35",
      category: "beauty",
      categoryLabel: "Beauty & Ayurveda",
      value: "15% Off",
      title: "On herbal cleansers, face oils & bath combos",
      description: "Enjoy a clean checkout discount on orders of ₹1,199+ plus a travel-size rose mist sample.",
      code: "VEDA15",
      type: "Promo Code",
      note: "Not valid on ₹299 trial minis",
      featured: true
    },
    {
      id: "sa-06",
      brand: "DeccanStays",
      initials: "DS",
      color: "#96640A",
      category: "travel",
      categoryLabel: "Travel & Stays",
      value: "₹750 Off",
      title: "On mid-week homestays across Goa, Coorg & Wayanad",
      description: "Applicable on bookings of 2 nights or longer between Monday and Thursday, minimum ₹5,000.",
      code: "DECCAN750",
      type: "Promo Code",
      note: "Blackout dates apply on long weekends",
      featured: true
    },
    {
      id: "sa-07",
      brand: "InkBanyan",
      initials: "IB",
      color: "#5C3D28",
      category: "books",
      categoryLabel: "Books & Stationery",
      value: "Flat 18% Off",
      title: "On Indian literary fiction & fountain-pen journals",
      description: "Stock up on stitched notebooks, planners, and paperback bundles with carts above ₹699.",
      code: "INKREAD18",
      type: "Promo Code",
      note: "Academic textbooks excluded",
      featured: false
    },
    {
      id: "sa-08",
      brand: "StridePeak",
      initials: "SP",
      color: "#7F3411",
      category: "fitness",
      categoryLabel: "Fitness & Outdoors",
      value: "₹350 Off",
      title: "On natural cork yoga mats & resistance loop sets",
      description: "Redeem on fitness accessories over ₹1,999 including carry straps and care sprays.",
      code: "STRIDE350",
      type: "Promo Code",
      note: "Valid on prepaid orders only",
      featured: false
    },
    {
      id: "sa-09",
      brand: "CottonKora",
      initials: "CK",
      color: "#8A5E14",
      category: "fashion",
      categoryLabel: "Fashion & Handloom",
      value: "Buy 2, Save ₹400",
      title: "Auto-discount on everyday men's & women's tees",
      description: "Add any two organic cotton essentials to cart and the flat ₹400 bundle discount applies directly.",
      code: "",
      type: "Direct Deal",
      note: "No code required at checkout",
      featured: false
    },
    {
      id: "sa-10",
      brand: "PulseWires",
      initials: "PW",
      color: "#A6441E",
      category: "electronics",
      categoryLabel: "Audio & Gadgets",
      value: "22% Off",
      title: "On GaN fast chargers & braided USB-C cables",
      description: "Save on desk charging kits and surge-protected strips when ordering ₹1,299 or more.",
      code: "PULSE22",
      type: "Promo Code",
      note: "Maximum discount capped at ₹600",
      featured: false
    },
    {
      id: "sa-11",
      brand: "GrainMandi",
      initials: "GM",
      color: "#3E5C2A",
      category: "grocery",
      categoryLabel: "Grocery & Pantry",
      value: "12% Off",
      title: "On quarterly dry fruit, millet & cold-pressed oil packs",
      description: "First-time or repeat subscription carts above ₹1,499 qualify for recurring pantry pricing.",
      code: "MANDI12",
      type: "Promo Code",
      note: "Check batch dispatch date in cart",
      featured: false
    },
    {
      id: "sa-12",
      brand: "CopperKettle",
      initials: "CP",
      color: "#9E3906",
      category: "home",
      categoryLabel: "Home & Kitchenware",
      value: "Up to 30% Off",
      title: "On handloom bedsheets & hammered copper carafes",
      description: "Seasonal dining and bedroom refresh prices marked down directly on product pages.",
      code: "",
      type: "Direct Deal",
      note: "Marked price reflects discount",
      featured: false
    },
    {
      id: "sa-13",
      brand: "NeemGlow",
      initials: "NG",
      color: "#52693A",
      category: "beauty",
      categoryLabel: "Beauty & Ayurveda",
      value: "₹250 Off",
      title: "On SPF mineral lotions & daily hair care duos",
      description: "Apply at checkout for carts of ₹999+ across dermatologist-tested fragrance-free essentials.",
      code: "NEEM250",
      type: "Promo Code",
      note: "One coupon per account monthly",
      featured: false
    },
    {
      id: "sa-14",
      brand: "GhatRoutes",
      initials: "GR",
      color: "#6F4E1E",
      category: "travel",
      categoryLabel: "Travel & Stays",
      value: "10% Off",
      title: "On curated weekend heritage walks & bus passes",
      description: "Direct member savings on intercity AC sleeper bookings and guided city tours in 14 cities.",
      code: "",
      type: "Direct Deal",
      note: "Instant price reduction in booking flow",
      featured: false
    },
    {
      id: "sa-15",
      brand: "PaperGali",
      initials: "PG",
      color: "#7A3A1E",
      category: "books",
      categoryLabel: "Books & Stationery",
      value: "₹150 Off",
      title: "On annual desk calendars, pens & study organizers",
      description: "Valid on orders above ₹799 including archival sketchpads and brass bookmarks.",
      code: "GALI150",
      type: "Promo Code",
      note: "Free bookmark included above ₹999",
      featured: false
    },
    {
      id: "sa-16",
      brand: "IronChakra",
      initials: "IC",
      color: "#2E221A",
      category: "fitness",
      categoryLabel: "Fitness & Outdoors",
      value: "Up to 20% Off",
      title: "On home kettlebells, jump ropes & steel flasks",
      description: "Seasonal markdowns on durable home workout basics with no coupon entry necessary.",
      code: "",
      type: "Direct Deal",
      note: "Heavy-item shipping varies by zone",
      featured: false
    },
    {
      id: "sa-17",
      brand: "LoomVeda",
      initials: "LV",
      color: "#C2490A",
      category: "fashion",
      categoryLabel: "Fashion & Handloom",
      value: "₹450 Off",
      title: "On artisanal dupattas, stoles & kolhapuri sandals",
      description: "Minimum cart ₹2,200 across festive accessories crafted with natural vegetable dyes.",
      code: "LOOM450",
      type: "Promo Code",
      note: "Sizes subject to artisan stock",
      featured: false
    },
    {
      id: "sa-18",
      brand: "PantryKothi",
      initials: "PK",
      color: "#43592E",
      category: "grocery",
      categoryLabel: "Grocery & Pantry",
      value: "15% Off",
      title: "On regional tea leaves, filter coffee & jaggery tins",
      description: "Valid on orders over ₹950 featuring small-batch Assam teas and Chikmagalur roasts.",
      code: "KOTHI15",
      type: "Promo Code",
      note: "Excludes gift hampers",
      featured: false
    }
  ],

  guides: [
    {
      id: "stacking",
      href: "blog-stacking-offers-india.html",
      image: "assets/images/blog-stacking.svg",
      imageAlt: "Illustration of stacking store promo codes, bank offers, and wallet cashback",
      tag: "Festive Strategy",
      date: "December 18, 2026",
      readTime: "6 min read",
      title: "Stacking Bank Offers, Wallets & Promo Codes During Indian Festive Sales",
      excerpt: "Learn the exact order of applying store coupons, instant card discounts, and UPI cashback without losing eligibility."
    },
    {
      id: "exclusions",
      href: "blog-checkout-exclusions.html",
      image: "assets/images/blog-exclusions.svg",
      imageAlt: "Checkout coupon validation checklist showing common exclusions",
      tag: "Checkout Tips",
      date: "December 11, 2026",
      readTime: "5 min read",
      title: "Why Promo Codes Fail at Checkout: 7 Exclusions Shoppers Miss",
      excerpt: "Minimum cart gaps, first-order locks, payment mode rules, and SKU exclusions explained clearly before you pay."
    },
    {
      id: "grocery",
      href: "blog-grocery-monthly-budget.html",
      image: "assets/images/blog-grocery.svg",
      imageAlt: "Pantry jars, oil bottle, and recurring subscription savings tag",
      tag: "Home Budget",
      date: "December 4, 2026",
      readTime: "5 min read",
      title: "Trimming Monthly Pantry & Grocery Bills With Subscription Bundles",
      excerpt: "Compare unit pricing, skip-delivery windows, and pantry box discounts to reduce recurring kitchen spend calmly."
    },
    {
      id: "travel",
      href: "blog-travel-booking-windows.html",
      image: "assets/images/blog-travel.svg",
      imageAlt: "Warm Indian hill homestay arch and domestic flight booking calendar",
      tag: "Travel Planning",
      date: "November 26, 2026",
      readTime: "7 min read",
      title: "Smart Domestic Flight & Homestay Booking Windows in India",
      excerpt: "Practical lead times, mid-week stay advantages, and cancellation-fee checks for Indian weekend getaways."
    }
  ]
};
