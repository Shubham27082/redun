// Redun Pharma Content - All existing content preserved

export const companyInfo = {
  name: "Redun Pharma LLP",
  tagline: "Pioneering Innovative API Manufacturing Solutions",
  description: "Specialising in the production of Active Pharmaceutical Ingredients (APIs). Founded with the vision to contribute to India's self-reliant pharmaceutical growth.",
  email: "info@redunpharma.com",
  email2: "csshekhar.pharma@gmail.com",
  phone: "+91 9618213931",
  whatsapp: "919618213931",
};

// Navigation links with Blog added
export const navigationLinks = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Products", href: "/#products" },
  { name: "Team", href: "/#team" },
  { name: "Blog", href: "/blog" },
  { name: "FAQ", href: "/#faq" },
  { name: "Contact", href: "/#contact" },
];

export const aboutContent = {
  title: "Who We Are",
  subtitle: "A Bangalore-Based API Manufacturer",
  description: "We started Redun Pharma in 2011 with one goal: help India make its own pharmaceutical ingredients instead of importing them. Our team combines decades of chemical engineering experience with modern manufacturing practices. Operating from our GMP-certified facility, we focus on doing things right - quality testing at every step, validated processes, and on-time delivery.",
  image: "/images/about-facility.jpg"
};

export const statistics = [
  {
    number: "3+",
    label: "APIs for Which Drug Licences Have Been Obtained and Commercialized",
  },
  {
    number: "3+",
    label: "APIs Under Development & Scale-up",
  },
  {
    number: "1",
    label: "GMP-Certified Facility in Bangalore",
  },
  {
    icon: "✓",
    label: "QC for Batch-to-Batch Consistency",
  },
  {
    number: "5+",
    label: "Decades of Combined Leadership Experience",
  },
];

export const journey = {
  title: "Our Journey",
  subtitle: "How We Got Here",
  milestones: [
    {
      year: "2011",
      title: "Started the Company",
      description: "Founded Redun Pharma with a small team focused on research and chemical engineering. We wanted to prove that Indian companies could manufacture high-quality APIs locally.",
      icon: "building"
    },
    {
      year: "2025",
      title: "Commercial Production",
      description: "Started full-scale commercial manufacturing. We now produce APIs for cardiovascular and ophthalmic medications, with more in the pipeline.",
      icon: "flask"
    }
  ]
};

export const capabilities = [
  {
    title: "API Development & Manufacturing",
    description: "From lab to commercial batches with stringent in-process and final testing.",
    icon: "flask-conical",
    image: "/images/API Development & Manufacturing.png"
  },
  {
    title: "API Manufacturing in Leased Dedicated Separate Facility",
    description: "Production at a GMP-certified site in Peenya, leveraging shared infrastructure and agreed equipment access for efficient scale.",
    icon: "factory",
    image: "/images/API Manufacturing in Leased Facility.png"
  },
  {
    title: "R&D & Process Optimisation",
    description: "Well-equipped laboratory enabling precision chemistry and robust API research.",
    icon: "atom",
    image: "/images/R&D & Process Optimisation.png"
  },
  {
    title: "Quality Control & Validation",
    description: "Robust QC protocols validated by a NABL-accredited laboratory for uncompromised accuracy.",
    icon: "shield-check",
    image: "/images/Quality Control & Validation.png"
  }
];

// Product categories
export const productCategories = {
  existing: "Existing Products",
  development: "Under Development"
};

export const products = [
  // EXISTING PRODUCTS
  {
    id: 1,
    name: "Sacubitril Sodium",
    category: "existing",
    therapeuticClass: "Cardiovascular / Heart Failure",
    description: "This is one of the two key ingredients in Entresto, a heart failure medication. We produce the Sacubitril Sodium API that pharmaceutical companies use to formulate the final drug. It's typically combined with Valsartan to help heart failure patients.",
    highlights: [
      "Part of the Entresto combination therapy",
      "Used for chronic heart failure treatment",
      "Helps reduce hospital readmissions",
      "Made under GMP standards with batch testing"
    ],
    image: "/images/Sacubitril Sodium – White powder.jpg",
    status: "Available"
  },
  {
    id: 2,
    name: "Sacubitril Valsartan Trisodium",
    category: "existing",
    therapeuticClass: "Cardiovascular / Heart Failure",
    description: "This is the combined salt form of Sacubitril and Valsartan in one molecule. Some pharmaceutical companies prefer this form for their formulations. Like the separate ingredients, it's used to make heart failure medications.",
    highlights: [
      "Combined form of two active ingredients",
      "For heart failure medication formulation",
      "Alternative to separate mixing of ingredients",
      "Quality tested to pharmaceutical standards"
    ],
    image: "/images/Sacubitril Valsartan Trisodium – White powder.jpg",
    status: "Available"
  },
  {
    id: 3,
    name: "Nepafenac",
    category: "existing",
    therapeuticClass: "Ophthalmic / NSAID",
    description: "An anti-inflammatory eye drop used after cataract surgery. It reduces pain and swelling. The molecule penetrates the cornea and activates where it's needed.",
    highlights: [
      "Post-cataract surgery pain relief",
      "NSAID for eye inflammation",
      "Good corneal penetration",
      "Available for production"
    ],
    image: "/images/Nepafenac – Yellow powder.jpg",
    status: "Available"
  },
  
  // UNDER DEVELOPMENT PRODUCTS
  {
    id: 4,
    name: "Apixaban",
    category: "development",
    therapeuticClass: "Anticoagulant / Cardiovascular",
    description: "A direct oral anticoagulant (DOAC) used to prevent blood clots and reduce the risk of stroke in patients with atrial fibrillation. It's also used to treat and prevent deep vein thrombosis (DVT) and pulmonary embolism (PE).",
    highlights: [
      "Direct Factor Xa inhibitor",
      "Used for stroke prevention in AFib",
      "Treatment of DVT and PE",
      "Under development - contact for timeline"
    ],
    image: "/images/Apixaban – White powder.jpg",
    status: "Under Development"
  },
  {
    id: 5,
    name: "Brinzolamide",
    category: "development",
    therapeuticClass: "Ophthalmic / Glaucoma & Ocular Hypertension",
    description: "An eye drop ingredient for glaucoma and high eye pressure. It's a carbonic anhydrase inhibitor - basically, it reduces fluid production in the eye to lower pressure and prevent optic nerve damage. Currently in development.",
    highlights: [
      "Reduces intraocular pressure",
      "For glaucoma and ocular hypertension",
      "Can be used alone or combined with other eye drops",
      "Under development - contact for timeline"
    ],
    image: "/images/Brinzolamide – White powder (2).jpg",
    status: "Under Development"
  },
  {
    id: 6,
    name: "Aprepitant",
    category: "development",
    therapeuticClass: "Antiemetic / Chemotherapy-Induced Nausea",
    description: "Prevents nausea and vomiting from chemotherapy. It's a neurokinin-1 receptor blocker - it stops the signals that trigger nausea. Used alongside chemo to help patients tolerate treatment better. Coming soon to our production line.",
    highlights: [
      "Prevents chemo-induced nausea",
      "Long-acting protection",
      "NK-1 receptor antagonist",
      "Under development - contact for timeline"
    ],
    image: "/images/Aprepitant – White powder.jpg",
    status: "Under Development"
  }
];

export const team = {
  leadership: [
    {
      name: "Gurumoorthy Ramamoorthy",
      title: "Founder & Managing Partner",
      bio: "Gurumoorthy is a distinguished Chemical Engineer and an alumnus of the Indian Institute of Technology, Madras. A seasoned industry professional, Gurumoorthy has held senior leadership roles across reputed organizations including Jayant Vitamins Ltd, Galaxy Organics Ltd, Loctite India Pvt. Ltd (a subsidiary of Loctite Corporation, USA), and Asian Paints Ltd. With his extensive global experience, he brings a unique blend of technical expertise, operational insight, and strategic leadership to every endeavor.",
      image: "/images/team-gurumoorthy.jpeg"
    },
    {
      name: "Rajesh Gurumoorthy",
      title: "Co-Founder & Partner",
      bio: "Rajesh has an MBA from Rollins College, Orlando, FL. An avid long-distance runner, he has completed several half marathons. Rajesh is a risk management and shared services professional with over 20 years' experience in Financial Services, Insurance, Working Capital Management & BPO. As the Founder-CEO of niche insurance underwriting technology and back-office services company, he has been providing strategic leadership and direction for the last 15+ years to a team of 200+ professionals.",
      image: "/images/team-rajesh.jpg"
    }
  ],
  restOfTeam: [
    {
      name: "Dr. Niranjan Gokhale",
      role: "Research & Development"
    },
    {
      name: "Saravana Kumar",
      role: "Quality Assurance"
    },
    {
      name: "Sujit Save",
      role: "Production"
    },
    {
      name: "Seshadri Chandrasekar",
      role: "Marketing"
    }
  ]
};

export const sourcing = {
  title: "Why Work With Us",
  subtitle: "What Our Partners Get",
  values: [
    "GMP-certified facility in Bangalore",
    "Consistent quality across batches",
    "Lower environmental impact - we minimize waste",
    "Local production - less import dependency",
    "Competitive pricing with reliable delivery",
    "Experienced team that knows pharmaceutical manufacturing"
  ],
  image: "/images/home3.jpg"
};
