// Content config for /services/childrens-dentistry-in-milton, follows the dental-implants master template.
const config = {
  slug: "childrens-dentistry",
  name: "Children's Dentistry",
  testIdPrefix: "kids",

  meta: {
    title: "Children's Dentistry in Milton, ON - Hawthorne Village Dental Care",
    description:
      "Warm, unhurried children's dentistry in Milton. Dr. Sarna and the Hawthorne Village Dental Care team make dental visits comfortable, relaxing and fun for kids from age one.",
    procedure: {
      alternateName: "Pediatric Dental Care",
      description:
        "Children's dentistry at Hawthorne Village Dental Care makes dental visits enjoyable and builds lifelong healthy habits, managing the early growth and development of your child's dentition through adolescence.",
      howPerformed:
        "A gentle introductory tour where children and parents meet Dr. Sarna, followed by short, reassuring visits that monitor growth and development, identify potential problems early and build positive dental habits at the office and at home.",
    },
  },

  hero: {
    eyebrow: "Children's dentistry in Milton",
    titleA: "Little smiles,",
    titleB: "lifelong habits.",
    intro:
      "Dr. Sarna and his team want your children to have a broad, beautiful, healthy smile, and to actually enjoy coming to the dentist. Our friendly, caring and fun office makes visits comfortable, relaxing and pressure-less, building a positive attitude towards dental health that lasts a lifetime.",
    bookLabel: "Book a Visit",
    image: {
      src: "https://images.unsplash.com/photo-1758205307836-0829c799890b?w=800&q=75&auto=format&fit=crop",
      alt: "A child enjoying a friendly dental visit at Hawthorne Village Dental Care in Milton",
    },
    stats: [
      { k: "1 yr", v: "Recommended first visit" },
      { k: "10+", v: "Years working with kids" },
      { k: "90%", v: "Less radiation, digital X-rays" },
      { k: "Sat", v: "2nd & 4th Saturday appointments" },
    ],
    floatBottomLeft: { icon: "Baby", label: "First visits", value: "welcome from age one" },
    floatTopRight: { icon: "Heart", title: "Comfortable & fun", sub: "short, reassuring visits" },
  },

  awards: {
    titleA: "Kids' dentistry from an",
    titleB: "award-winning team.",
    subtitle:
      "Milton families have voted for this team 12 years running, Milton Champion, Hamilton Spectator and Three Best Rated awards, and their kids are a big part of why.",
  },

  intro: {
    eyebrow: "What children's dentistry looks like here",
    titleA: "Visits kids look",
    titleB: "forward to.",
    paragraph:
      "Introducing children to dentistry in an engaging environment enhances a positive attitude towards dental health, at the office and at home. Dr. Sarna has over 10 years of experience working with children, and every young patient's care follows the same gentle arc:",
    image: {
      src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1000&q=80&auto=format&fit=crop",
      alt: "A calm, comfortable dental visit designed to put young patients at ease",
    },
    floatCards: [
      { icon: "Baby", title: "From age one", sub: "or the first tooth" },
      { icon: "SmilePlus", title: "Fun first visits", sub: "short and reassuring" },
    ],
    parts: [
      {
        icon: "Hand",
        image: { src: "https://images.unsplash.com/photo-1758205307836-0829c799890b?w=800&q=80&auto=format&fit=crop", alt: "A dentist making a young patient comfortable" },
        kicker: "Stage 1",
        title: "A gentle introduction",
        desc: "Children and parents tour the office and meet Dr. Sarna and the team, whose reassuring approach makes that first visit comfortable, relaxing and fun.",
      },
      {
        icon: "Ruler",
        image: { src: "https://images.pexels.com/photos/5355839/pexels-photo-5355839.jpeg?auto=compress&cs=tinysrgb&w=800", alt: "A gentle dental treatment in progress" },
        kicker: "Stage 2",
        title: "Growth and development",
        desc: "We manage the early growth and development of your child's dentition through adolescence, identifying potential problems early to support overall dental function.",
      },
      {
        icon: "Sparkles",
        image: { src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=80&auto=format&fit=crop", alt: "Daily home care with dental floss" },
        kicker: "Stage 3",
        title: "Habits that stick",
        desc: "An engaging environment builds a positive attitude towards dental health, encouraging kids to take part in their own care at the office and at home.",
      },
    ],
    closingNote:
      "Bring the whole crew, our waiting area has a small kids' corner, and our team is happy to hold your little one for a quick moment if needed.",
  },

  context: {
    eyebrow: "Why early visits matter",
    titleA: "The first visits shape",
    titleB: "a lifetime of dental health.",
    feature: {
      image: {
        src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1000&q=80&auto=format&fit=crop",
        alt: "Gentle, reassuring dental care for young patients at Hawthorne Village Dental Care",
      },
      headline: "How a child feels at the dentist tends to follow them into adulthood.",
      caption:
        "That is why our team keeps early visits short, positive and pressure-less, the habit matters as much as the checkup.",
    },
    cards: [
      {
        icon: "ZoomIn",
        image: { src: "https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=800", alt: "A patient smiling with his dentist in a bright clinic" },
        title: "Problems are caught early",
        desc: "Regular visits let Dr. Sarna identify potential problems with growth and development early, when they are simplest to address.",
      },
      {
        icon: "Heart",
        image: { src: "https://images.unsplash.com/photo-1629909615957-be38d48fbbe6?w=800&q=80&auto=format&fit=crop", alt: "A calm, welcoming dental treatment room" },
        title: "Comfort prevents fear",
        desc: "A reassuring, fun first experience means no dental anxiety to unlearn later, kids who like the dentist become adults who keep going.",
      },
      {
        icon: "Ruler",
        image: { src: "https://images.unsplash.com/photo-1657470179447-0f5aa16daa91?w=800&q=80&auto=format&fit=crop", alt: "Gentle treatment in a calm operatory" },
        title: "Dentition changes fast",
        desc: "From the first tooth through adolescence, a child's mouth is constantly developing, and consistent monitoring keeps everything on track.",
      },
      {
        icon: "Droplets",
        image: { src: "https://images.pexels.com/photos/3881449/pexels-photo-3881449.jpeg?auto=compress&cs=tinysrgb&w=800", alt: "A patient having her bite examined" },
        title: "Home care starts here",
        desc: "Kids who take part in their care at the office carry those brushing and flossing habits home, the real foundation of a healthy smile.",
      },
    ],
  },

  benefits: {
    eyebrow: "Benefits for your child",
    titleA: "Why Milton families",
    titleB: "bring their kids here.",
    stat: {
      icon: "Baby",
      value: "1 yr",
      label: "recommended age for a first visit",
      note: "The Canadian Dental Association recommends the first visit by age one, or within six months of the first tooth.",
    },
    cards: [
      {
        icon: "SmilePlus",
        title: "Visits that feel like fun",
        desc: "A friendly, caring and fun office where the team's reassuring approach makes appointments comfortable and relaxing.",
      },
      {
        icon: "ZoomIn",
        title: "Early problem spotting",
        desc: "Dr. Sarna monitors your child's dentition from early growth through adolescence, catching potential problems before they grow.",
      },
      {
        icon: "Zap",
        title: "Gentler cavity care",
        desc: "A DIAGNOdent laser finds cavities at their earliest stage, so less tooth structure needs repair, and The Wand makes freezing barely noticeable.",
      },
      {
        icon: "Shield",
        title: "Kid-safe imaging",
        desc: "Digital X-rays use up to 90% less radiation than traditional film and are considered safe for children when clinically indicated.",
      },
      {
        icon: "CalendarCheck",
        title: "Scheduling built for families",
        desc: "Evenings until 7 PM, the 2nd and 4th Saturday until 2 PM and a kids' corner in the waiting area, appointments without the school-day scramble.",
      },
    ],
    cta: {
      title: "Ready for your child's first visit?",
      sub: "Book a short, friendly introduction, meet Dr. Sarna, tour the office and let your child set the pace.",
    },
  },

  options: {
    eyebrow: "Care for growing smiles",
    titleA: "Everything a growing",
    titleB: "mouth needs.",
    cards: [
      {
        title: "First visits and checkups",
        desc: "Short, reassuring appointments from age one that keep little teeth healthy and make the dentist a familiar, friendly place.",
      },
      {
        title: "Growth and development monitoring",
        desc: "Dr. Sarna manages the early growth and development of your child's dentition through adolescence, flagging concerns early.",
      },
      {
        title: "Gentle cavity detection and repair",
        desc: "DIAGNOdent laser detection finds decay at its earliest stage, and The Wand delivers computer-controlled freezing kids barely feel.",
      },
      {
        title: "Custom sports mouthguards",
        desc: "Custom-fitted protection for hockey, football and every sport in between, stronger and more comfortable than boil-and-bite guards.",
      },
    ],
  },

  galleryId: null,

  whyHere: {
    titleA: "Kids feel safe here.",
    titleB: "That is the whole point.",
    paragraph:
      "Dr. Sarna has over 10 years of experience working with children, and the whole office, from the front desk to the operatories, is set up so young patients leave smiling. Add family-friendly hours and technology chosen for gentleness, and dental visits stop being a battle.",
    items: [
      {
        icon: "Heart",
        name: "A reassuring, experienced team",
        benefit:
          "Dr. Sarna's 10+ years working with children shape a gentle first-visit routine designed for kids from age one, comfortable, relaxing and fun.",
      },
      {
        icon: "Zap",
        name: "DIAGNOdent early cavity detection",
        benefit:
          "A laser finds cavities at their earliest stage, meaning smaller repairs, less drilling and easier visits for small patients.",
      },
      {
        icon: "Shield",
        name: "Low-radiation digital X-rays",
        benefit:
          "Up to 90% less radiation than traditional film with instant results, imaging that is considered safe for children when clinically indicated.",
      },
      {
        icon: "Clock",
        name: "Hours and space for families",
        benefit:
          "Open until 7 PM weeknights and the 2nd and 4th Saturday until 2 PM, with a kids' corner in the waiting area for siblings in tow.",
      },
    ],
  },

  cost: {
    paragraph:
      "Most dental insurance plans cover children's checkups and cleanings, and we bill your provider directly so there is no paperwork or reimbursement wait. We are also a participating provider in the Canadian Dental Care Plan (CDCP), which covers many Milton children, and you always receive a written estimate before any treatment begins.",
  },

  faqEyebrow: "Children's dentistry questions",
  faqs: [
    {
      q: "At what age should my child first see the dentist?",
      a: "The Canadian Dental Association recommends the first visit by age one, or within six months of the first tooth. Our team makes those early visits fun, short and pressure-less.",
    },
    {
      q: "What happens at my child's first visit?",
      a: "It starts as an introduction, not a procedure. You and your child tour the office and meet Dr. Sarna, who has over 10 years of experience working with children. The team's reassuring approach makes the visit comfortable, relaxing and fun, so the dentist becomes a familiar place from day one.",
    },
    {
      q: "How do you help nervous kids feel comfortable?",
      a: "Our office is friendly, caring and fun by design. Visits are kept short and unhurried, children set the pace, and we use gentle technology like The Wand computer-controlled freezing so nothing feels scary. Introducing dentistry in an engaging environment builds a positive attitude that lasts.",
    },
    {
      q: "Are dental X-rays safe for children?",
      a: "Yes. Our digital X-rays use up to 90% less radiation than traditional film and are considered safe for children when clinically indicated, with instant results.",
    },
    {
      q: "Will you monitor how my child's teeth are developing?",
      a: "Yes. Our office manages the early growth and development of your child's dentition through adolescence. Dr. Sarna identifies potential problems early to support overall dental function, so anything that needs attention is caught while it is still simple to address.",
    },
    {
      q: "Does the CDCP cover my child's dental care?",
      a: "Hawthorne Village Dental Care is a participating CDCP provider, and the Canadian Dental Care Plan covers many children. Bring your CDCP welcome letter and Government of Canada Dental Benefits card, and our front desk will confirm your child's coverage before treatment begins.",
    },
    {
      q: "Can I bring my baby or toddler along to my own appointment?",
      a: "Absolutely. Our waiting area has a small kids' corner, and our team is happy to hold your little one for a quick moment if needed.",
    },
  ],
};

export default config;
