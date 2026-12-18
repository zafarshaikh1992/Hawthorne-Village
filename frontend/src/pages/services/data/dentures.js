import { readersChoice2026 } from "@/lib/site-data";

// Content config for /services/dentures-in-milton.
const config = {
  slug: "dentures",
  name: "Dentures",
  testIdPrefix: "dentures",

  meta: {
    title: "Denture Clinic in Milton, ON - Hawthorne Village Dental Care",
    description:
      "Need affordable denture? Hawthorne Village Dental Care specializes in dentures repairing; designing custom fitted full and partial dentures services.",
    procedure: {
      alternateName: "Full and Partial Dentures",
      description:
        "Complete full and partial denture services, including fabrication of new custom-fitted dentures with high function and beautiful aesthetics, denture repairs, and implant stabilization for loose dentures.",
      howPerformed:
        "Custom-fitted full or partial dentures are designed and fabricated for the patient. Existing dentures can be repaired, and loose dentures can be stabilized with dental implants.",
    },
  },

  hero: {
    eyebrow: "Denture clinic in Milton",
    titleA: "Custom dentures,",
    titleB: "made to be smiled in.",
    intro:
      "Dentures remain the most common and most affordable way to replace missing teeth. Dr. Sarna provides complete full and partial denture services, new custom-fitted dentures with high function and beautiful aesthetics, repairs when you need them, and implant stabilization for dentures that won't stay put.",
    bookLabel: "Book a Consultation",
    award: {
      text: "Voted Milton's 2026 Readers' Choice Platinum winner for Best Denture Clinic.",
      href: readersChoice2026.awards.find((a) => a.tier === "Platinum").href,
      seal: readersChoice2026.seal,
      sealAlt: readersChoice2026.sealAlt,
    },
    image: {
      src: "https://images.unsplash.com/photo-1562330743-fbc6ef07ca78?w=1200&q=80&auto=format&fit=crop",
      alt: "Custom-fitted denture fabrication at Hawthorne Village Dental Care in Milton",
    },
    stats: [
      { k: "Full", v: "and partial dentures" },
      { k: "Repairs", v: "Done in-house" },
      { k: "Implant", v: "Stabilization available" },
      { k: "0%", v: "Financing available" },
    ],
    floatBottomLeft: { icon: "Gem", label: "Custom fitted", value: "Function and aesthetics" },
    floatTopRight: { icon: "CreditCard", title: "Most affordable", sub: "tooth replacement option" },
  },

  awards: {
    titleA: "Denture care from an",
    titleB: "award-winning team.",
    subtitle:
      "The Milton clinic families have voted for in 12 consecutive community awards fabricates, fits and repairs dentures with the same care it gives every smile.",
  },

  intro: {
    eyebrow: "What are dentures",
    titleA: "A removable prosthetic,",
    titleB: "fitted properly.",
    paragraph:
      "A denture is a removable prosthetic that replaces missing teeth, the most affordable option compared with fixed bridgework or implant-supported restorations, and especially practical when several teeth are missing. What separates a good denture from a frustrating one is the fit, and that's where we obsess:",
    image: {
      src: "https://images.unsplash.com/photo-1593022356769-11f762e25ed9?w=1200&q=80&auto=format&fit=crop",
      alt: "Dental implants that can stabilize a loose denture",
    },
    floatCards: [
      { icon: "Ruler", title: "Custom fitted", sub: "to your mouth, not a mould bin" },
      { icon: "Wrench", title: "Repairs available", sub: "when life happens" },
    ],
    parts: [
      {
        icon: "Scan",
        image: { src: "https://images.unsplash.com/photo-1562330743-fbc6ef07ca78?w=800&q=80&auto=format&fit=crop", alt: "A dental appliance model" },
        kicker: "Step 1",
        title: "Assess and design",
        desc: "Dr. Sarna evaluates your mouth and designs a full or partial denture around your bite, your gums and your face.",
      },
      {
        icon: "Gem",
        image: { src: "https://images.pexels.com/photos/4269365/pexels-photo-4269365.jpeg?auto=compress&cs=tinysrgb&w=800", alt: "A dental model and planning instruments" },
        kicker: "Step 2",
        title: "Fabricate your denture",
        desc: "Your new denture is custom-fabricated for high function and beautiful aesthetics, teeth that look like they've always been yours.",
      },
      {
        icon: "RefreshCw",
        image: { src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80&auto=format&fit=crop", alt: "A dentist walking a patient through their treatment on screen" },
        kicker: "Step 3",
        title: "Fit, adjust, maintain",
        desc: "We fine-tune the fit and stay with you: repairs, relines and adjustments keep the denture comfortable for years.",
      },
    ],
    closingNote:
      "If your denture ever feels loose, it can be stabilized with dental implants, eliminating the worry that it might slip out of place.",
  },

  context: {
    eyebrow: "When dentures make sense",
    titleA: "Missing teeth,",
    titleB: "and practical choices.",
    feature: {
      image: {
        src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1000&q=80&auto=format&fit=crop",
        alt: "A dental model used to plan tooth replacement options",
      },
      headline: "The most affordable path back to a full smile.",
      caption:
        "Compared with fixed bridgework or implant-supported restorations, dentures are the most accessible way to replace missing teeth.",
    },
    cards: [
      {
        icon: "Layers",
        image: { src: "https://images.pexels.com/photos/3881449/pexels-photo-3881449.jpeg?auto=compress&cs=tinysrgb&w=800", alt: "A patient having her bite examined" },
        title: "Several missing teeth",
        desc: "Dentures shine when a few or many teeth are gone, one prosthetic restores the whole picture.",
      },
      {
        icon: "CreditCard",
        image: { src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80&auto=format&fit=crop", alt: "A close-up dental examination with a mirror" },
        title: "Budget matters",
        desc: "Perhaps the most common and inexpensive option to replace missing teeth, with financing if you need it.",
      },
      {
        icon: "Feather",
        image: { src: "https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=800", alt: "A patient smiling with his dentist in a bright clinic" },
        title: "Easy to wear",
        desc: "A well-made removable prosthetic is worn relatively easily, and ours are fitted until they feel right.",
      },
      {
        icon: "Anchor",
        image: { src: "https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&w=800", alt: "A patient laughing with confidence in her smile" },
        title: "Loose denture already?",
        desc: "Implant stabilization anchors your existing denture so it stops slipping when you talk or eat.",
      },
    ],
  },

  benefits: {
    eyebrow: "Benefits of well-made dentures",
    titleA: "Why patients smile",
    titleB: "in our dentures.",
    stat: {
      icon: "Gem",
      value: "Custom",
      label: "fitted, always",
      note: "New dentures are fabricated custom for high function and beautiful aesthetics, never one-size-fits-most.",
    },
    cards: [
      {
        icon: "Smile",
        title: "Natural-looking teeth",
        desc: "Shaped and shaded to suit your face, so the smile people see is simply yours.",
      },
      {
        icon: "Utensils",
        title: "High function",
        desc: "A properly fitted denture lets you chew and speak with confidence, meal after meal.",
      },
      {
        icon: "CreditCard",
        title: "The affordable option",
        desc: "The most economical tooth replacement there is, especially compared to bridges or implant restorations.",
      },
      {
        icon: "Wrench",
        title: "Repairs and relines",
        desc: "Denture repairs are available here, so a crack or a change in fit never sidelines your smile for long.",
      },
      {
        icon: "Anchor",
        title: "Upgradeable stability",
        desc: "Loose dentures can be stabilized with dental implants, comfort and security without starting over.",
      },
    ],
    cta: {
      title: "Ready for a denture that actually fits?",
      sub: "Book a consultation with Dr. Sarna and get ready to smile.",
    },
  },

  options: {
    eyebrow: "Denture services",
    titleA: "Every denture need,",
    titleB: "handled here.",
    cards: [
      {
        title: "Full dentures",
        desc: "A complete upper and/or lower arch of custom-fabricated replacement teeth.",
      },
      {
        title: "Partial dentures",
        desc: "Replaces a few missing teeth while your natural teeth stay right where they are.",
      },
      {
        title: "Denture repairs",
        desc: "Cracks, chips and worn fits repaired so your denture keeps working like it should.",
      },
      {
        title: "Implant stabilization",
        desc: "Dental implants anchor a loose denture in place, no more worrying it might slip.",
      },
    ],
  },

  galleryId: null,

  whyHere: {
    titleA: "Denture craft,",
    titleB: "backed by implant expertise.",
    paragraph:
      "Because Dr. Sarna is an ICOI Implantology Fellow as well as a restorative dentist, your denture options don't stop at removable. From custom fabrication to implant stabilization, and Teeth In a Day when you're ready to go fixed, every path is available under one roof.",
    items: [
      {
        icon: "Award",
        name: "25+ years of restorative care",
        benefit:
          "Dr. Sarna has designed and fitted dentures for Milton families for decades, with aesthetics that look natural.",
      },
      {
        icon: "Anchor",
        name: "Implant stabilization in-house",
        benefit:
          "An ICOI Implantology Fellow can anchor your loose denture with implants, no referral needed.",
      },
      {
        icon: "Wrench",
        name: "Repairs without the runaround",
        benefit:
          "Denture repairs are handled by the same team that knows your mouth and your prosthetic.",
      },
      {
        icon: "Clock",
        name: "Evenings and select Saturdays",
        benefit:
          "Open until 7 PM weekdays and 2 PM on the 2nd and 4th Saturday, so fittings and adjustments fit your schedule.",
      },
    ],
  },

  cost: {
    paragraph:
      "Dentures are the most affordable way to replace missing teeth, and we keep it transparent: a written estimate before fabrication begins, direct billing to your insurer, CDCP accepted, and 0% financing over 6 to 24 months if you'd like to spread the cost.",
  },

  faqEyebrow: "Denture questions",
  faqs: [
    {
      q: "What types of dentures do you offer?",
      a: "Both full and partial dentures, custom-fabricated for high function and beautiful aesthetics. We also repair existing dentures and can stabilize loose dentures with dental implants.",
    },
    {
      q: "Are dentures the cheapest way to replace missing teeth?",
      a: "Generally, yes. Dentures are perhaps the most common and inexpensive option to replace missing teeth, the most affordable choice compared with fixed bridgework or implant-supported restorations.",
    },
    {
      q: "My denture keeps slipping. What can be done?",
      a: "Loose dentures can be stabilized with dental implants, eliminating worries that your denture may slip out of place. It's a significant comfort upgrade without replacing the denture concept entirely.",
    },
    {
      q: "Do you repair dentures?",
      a: "Yes, denture repairs are available in-house. If your denture cracks, chips or stops fitting well, bring it in, the team that fits dentures every week will put it right.",
    },
    {
      q: "How long does it take to get used to a new denture?",
      a: "There's an adjustment period of a few weeks while your mouth adapts, especially for speaking and eating. A custom fit shortens that curve considerably, and we adjust anything that isn't comfortable.",
    },
    {
      q: "What's the difference between a partial and full denture?",
      a: "A full denture replaces an entire upper or lower arch; a partial replaces a few missing teeth and works alongside the natural teeth you still have.",
    },
    {
      q: "Are dentures covered by insurance or the CDCP?",
      a: "Most dental plans contribute toward dentures, and we're a participating CDCP provider. You'll get a written estimate first and we bill your insurer directly.",
    },
  ],
};

export default config;
