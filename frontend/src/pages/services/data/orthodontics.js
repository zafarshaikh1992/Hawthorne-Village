// Content config for /services/orthodontics-in-milton, follows the dental-implants master template.
const config = {
  slug: "orthodontics",
  name: "Orthodontics",
  testIdPrefix: "ortho",

  meta: {
    title: "Orthodontics in Milton, ON - Hawthorne Village Dental Care",
    description:
      "Straighter teeth for kids, teens and adults. Hawthorne Village Dental Care offers custom Insignia Damon braces and iTero 3D digital scanning in Milton. Book your appointment now.",
    procedure: {
      alternateName: "Orthodontic Treatment (Braces)",
      description:
        "Orthodontics is the dental specialty concerned with straightening teeth. Our Milton clinic uses custom-fabricated Insignia Damon brackets and iTero 3D digital scanning to move teeth comfortably and efficiently into their correct positions.",
      howPerformed:
        "An iTero 3D intra-oral scan builds a computer-generated model of your teeth, custom Insignia Damon brackets in metal or porcelain are fitted, and low-friction wires guide teeth gradually into position with fewer adjustment appointments.",
    },
  },

  hero: {
    eyebrow: "Orthodontics in Milton",
    titleA: "Crooked teeth,",
    titleB: "guided gently into line.",
    intro:
      "Orthodontics, most people just say braces, is the area of dentistry concerned with straightening teeth. Braces have come a long way, and Dr. Sarna and his team pride themselves on staying at the leading edge, with custom brackets that move teeth more comfortably and efficiently for kids, teens and adults.",
    bookLabel: "Book a Consultation",
    image: {
      src: "https://images.unsplash.com/photo-1720685193964-4529228a33c1?w=800&q=75&auto=format&fit=crop",
      alt: "Orthodontic braces treatment at Hawthorne Village Dental Care in Milton",
    },
    stats: [
      { k: "3D", v: "iTero digital scanning" },
      { k: "0%", v: "Financing available" },
      { k: "7 PM", v: "Evening appointments" },
      { k: "4.7", v: "Google rating, 435+ reviews" },
    ],
    floatBottomLeft: { icon: "Award", label: "Dr. Raju Sarna", value: "Trained at UCSF & UCLA" },
    floatTopRight: { icon: "SmilePlus", title: "Kids, teens & adults", sub: "one clinic for the family" },
  },

  awards: {
    titleA: "Orthodontics from an",
    titleB: "award-winning team.",
    subtitle:
      "The same team Milton families have voted for year after year straightens their teeth too, 12 consecutive community awards from the Milton Champion, Hamilton Spectator and Three Best Rated.",
  },

  intro: {
    eyebrow: "How modern braces work",
    titleA: "Braces have changed.",
    titleB: "For the better.",
    paragraph:
      "At our Milton clinic, orthodontic treatment starts digitally and stays comfortable throughout. Insignia Damon brackets are custom-fabricated for your teeth, reduce friction and do not need elastics to hold the wire in place, which means less discomfort and fewer adjustment visits. Here is how it comes together:",
    image: {
      src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000&q=80&auto=format&fit=crop",
      alt: "Digital dental technology used to plan orthodontic treatment at Hawthorne Village Dental Care",
    },
    floatCards: [
      { icon: "Feather", title: "Less friction", sub: "more comfortable movement" },
      { icon: "Calendar", title: "Fewer visits", sub: "no elastics required" },
    ],
    parts: [
      {
        icon: "Scan",
        image: { src: "https://images.unsplash.com/photo-1720685193964-4529228a33c1?w=800&q=80&auto=format&fit=crop", alt: "Orthodontic teeth models with braces" },
        kicker: "Step 1",
        title: "The iTero scan",
        desc: "A 3D intra-oral digital scanner builds a computer-generated model of your teeth, a gentle wand, no discomfort, and a preview of your anticipated result before treatment begins.",
      },
      {
        icon: "Puzzle",
        image: { src: "https://images.unsplash.com/photo-1643401142249-84ef35c123c9?w=800&q=80&auto=format&fit=crop", alt: "A close-up of teeth during treatment" },
        kicker: "Step 2",
        title: "Custom Damon brackets",
        desc: "Insignia Damon brackets are custom-fabricated in metal or porcelain so teeth can shift more comfortably and efficiently to where they are supposed to be.",
      },
      {
        icon: "RefreshCw",
        image: { src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80&auto=format&fit=crop", alt: "A dentist walking a patient through their treatment on screen" },
        kicker: "Step 3",
        title: "Gradual, guided movement",
        desc: "Because Damon brackets hold the wire without elastics, teeth move with less friction and fewer adjustment appointments, with the same result as traditional braces.",
      },
    ],
    closingNote:
      "Prefer the classic look? For younger patients who like traditional elastics with colour-changing options, we happily offer that approach too.",
  },

  context: {
    eyebrow: "Why straighten teeth",
    titleA: "Straight teeth are about",
    titleB: "more than the photo.",
    feature: {
      image: {
        src: "https://images.unsplash.com/photo-1769559893692-c6d0623bf8e4?w=1000&q=80&auto=format&fit=crop",
        alt: "A straight, healthy smile after orthodontic treatment",
      },
      headline: "Alignment affects how your whole mouth works together.",
      caption:
        "Dr. Sarna is a recognized leader in cosmetic and restorative dentistry, with an emphasis on re-creating natural aesthetic beauty in harmony with your physiology.",
    },
    cards: [
      {
        icon: "Droplets",
        image: { src: "https://images.unsplash.com/photo-1758205307836-0829c799890b?w=800&q=80&auto=format&fit=crop", alt: "A dentist making a young patient comfortable" },
        title: "Crowded teeth are harder to clean",
        desc: "Overlapping teeth leave tight spots that brushing and flossing struggle to reach, making thorough home care harder.",
      },
      {
        icon: "Gauge",
        image: { src: "https://images.unsplash.com/photo-1667133295315-820bb6481730?w=800&q=80&auto=format&fit=crop", alt: "A digital smile preview on the clinic monitor" },
        title: "A misaligned bite works harder",
        desc: "When teeth do not meet properly, chewing forces land unevenly and jaw muscles compensate for the imbalance.",
      },
      {
        icon: "Layers",
        image: { src: "https://images.pexels.com/photos/3881449/pexels-photo-3881449.jpeg?auto=compress&cs=tinysrgb&w=800", alt: "A patient having her bite examined" },
        title: "Uneven wear adds up",
        desc: "Teeth that hit each other at the wrong angles wear unevenly over time, which straightening helps prevent.",
      },
      {
        icon: "Smile",
        image: { src: "https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=800", alt: "A patient smiling with his dentist in a bright clinic" },
        title: "Confidence follows alignment",
        desc: "A broad, even smile changes how readily people share it, at any age, not just in the teenage years.",
      },
    ],
  },

  benefits: {
    eyebrow: "Benefits of modern orthodontics",
    titleA: "Why patients choose",
    titleB: "braces here.",
    stat: {
      icon: "ScanLine",
      value: "400K+",
      label: "documented iTero cases",
      note: "The iTero scanning system's improved patient experience is based on more than 400,000 documented orthodontic cases.",
    },
    cards: [
      {
        icon: "Feather",
        title: "More comfortable movement",
        desc: "Custom Insignia Damon brackets reduce friction, so teeth shift with noticeably less discomfort than traditional braces.",
      },
      {
        icon: "CalendarCheck",
        title: "Fewer adjustment visits",
        desc: "Damon brackets hold the wire without elastics, which means fewer trips to the clinic without compromising the result.",
      },
      {
        icon: "Eye",
        title: "See your result first",
        desc: "The iTero scanner lets you visualize your anticipated outcome before treatment ever begins, no guesswork.",
      },
      {
        icon: "Gem",
        title: "Metal or porcelain options",
        desc: "Custom brackets are fabricated in metal or discreet porcelain, so treatment fits your look as well as your teeth.",
      },
      {
        icon: "Heart",
        title: "Every age is welcome",
        desc: "From kids who want colour-changing elastics to adults straightening their smile at last, one clinic covers the whole family.",
      },
    ],
    cta: {
      title: "Curious what braces could do for your smile?",
      sub: "Book a consultation and see a digital preview of your result before you commit to anything.",
    },
  },

  options: {
    eyebrow: "Treatment options",
    titleA: "Four ways to get",
    titleB: "teeth where they belong.",
    cards: [
      {
        title: "Insignia Damon metal brackets",
        desc: "Custom-fabricated, low-friction metal brackets that move teeth comfortably and efficiently with fewer appointments.",
      },
      {
        title: "Insignia Damon porcelain brackets",
        desc: "The same custom Damon system in tooth-coloured porcelain, for patients who want treatment kept discreet.",
      },
      {
        title: "Traditional braces with colour elastics",
        desc: "For younger patients who love picking a new colour at every visit, we still offer the classic elastic-tie approach.",
      },
      {
        title: "Invisalign clear aligners",
        desc: "Prefer no brackets at all? Clear, removable aligners straighten teeth almost invisibly, ask if you are a candidate.",
      },
    ],
  },

  galleryId: null,

  whyHere: {
    titleA: "Straight teeth start",
    titleB: "with the right team.",
    paragraph:
      "Dr. Sarna is a recognized leader in cosmetic, restorative and implant dentistry with an emphasis on re-creating natural aesthetic beauty, and his team prides itself on being at the leading edge of orthodontics. Every case at our Milton clinic starts with a digital scan, not a tray of impression putty.",
    items: [
      {
        icon: "ScanLine",
        name: "iTero 3D digital scanner",
        benefit:
          "A gentle wand captures a complete 3D image of your teeth, no discomfort, and shows a simulated preview of your smile before treatment starts.",
      },
      {
        icon: "Puzzle",
        name: "Custom Insignia Damon brackets",
        benefit:
          "Brackets fabricated specifically for your teeth reduce friction, cut down discomfort and need fewer adjustment visits than traditional braces.",
      },
      {
        icon: "Award",
        name: "Dr. Raju Sarna",
        benefit:
          "An ICOI Fellow trained at UCSF and UCLA, recognized for cosmetic and restorative dentistry that works in harmony with your natural features.",
      },
      {
        icon: "Clock",
        name: "Hours that fit family life",
        benefit:
          "Open until 7 PM on weeknights and the 2nd and 4th Saturday until 2 PM, so adjustment visits never mean missing work or school.",
      },
    ],
  },

  cost: {
    paragraph:
      "Orthodontic costs vary with the complexity of your case and the bracket system you choose, so we never quote a number before Dr. Sarna has seen your teeth. You always receive a written estimate first, we bill your insurance directly, and 0% financing over 6 to 24 months lets you spread the cost so treatment never has to wait.",
  },

  faqEyebrow: "Orthodontics questions",
  faqs: [
    {
      q: "What exactly is orthodontics?",
      a: "Orthodontics, commonly known as braces, is the area of dentistry concerned with straightening teeth. Custom brackets and wires apply gentle, continuous pressure that gradually guides teeth into their correct positions.",
    },
    {
      q: "What are Insignia Damon brackets?",
      a: "Insignia Damon brackets are custom-fabricated brackets, made in metal or porcelain, that allow teeth to shift more comfortably and efficiently to where they are supposed to be. Because they are customized, they reduce friction, which lowers discomfort during treatment.",
    },
    {
      q: "Why do Damon braces need fewer appointments?",
      a: "Unlike traditional brackets, Damon brackets do not require elastics to hold the wire in place. That means fewer adjustment visits to the clinic, with the same end result as traditional braces.",
    },
    {
      q: "Am I too old for braces?",
      a: "No. We treat kids, teens and adults at our Milton clinic. Adult orthodontics is common, and discreet options like porcelain brackets and Invisalign clear aligners make treatment easy to fit into a professional life.",
    },
    {
      q: "Will I be able to see my result before treatment starts?",
      a: "Yes. Our iTero 3D intra-oral scanner builds a computer-generated model of your teeth and shows a simulated preview of your anticipated result before treatment begins. Based on more than 400,000 documented cases, iTero also makes the setup process more comfortable, a gentle wand instead of impression putty.",
    },
    {
      q: "Can my child still get coloured elastics?",
      a: "Absolutely. For younger patients who prefer traditional braces with colour-changing elastic options, we continue to offer that approach, many kids look forward to choosing a new colour at each visit.",
    },
    {
      q: "Does insurance cover orthodontics?",
      a: "Many dental plans include orthodontic coverage. We bill almost every major Canadian insurer directly, so there is no reimbursement wait, and 0% financing over 6 to 24 months is available for the portion your plan does not cover. Our front desk will confirm your exact coverage before treatment begins.",
    },
  ],
};

export default config;
