/**
 * Temporary replacement copy for the support pages
 * ("/warranty-service" and "/contact").
 * Meant to be swapped later — no strings are hardcoded in the JSX.
 */

export type FaqEntry = { question: string; answer: string };

export type SupportContent = {
  warranty: {
    intro: { heading: string; body: string; link: string };
    coverage: { heading: string; subheading: string };
    process: { heading: string; bodies: Record<string, string> };
    options: { heading: string; bodies: Record<string, string>; button: string };
    register: { heading: string; body: string; button: string; success: string };
    support: { heading: string; bodies: Record<string, string> };
  };
  contact: {
    intro: { heading: string; body: string };
    faq: { categories: { name: string; entries: FaqEntry[] }[]; empty: { heading: string; link: string } };
    form: {
      heading: string;
      button: string;
      success: { heading: string; body: string };
    };
    clientCare: { heading: string; values: Record<string, string> };
    boutique: { heading: string; address: string; mapLabel: string };
    social: { heading: string; imageLabels: string[] };
  };
};

const social = (n: string) => `Social ${n} — square lifestyle crop, watch in context, no faces`;

export const SUPPORT: SupportContent = {
  warranty: {
    intro: {
      heading: "Protected beyond purchase",
      body: "Every Paul Rohanson timepiece is covered from the date of purchase, and serviceable long after that.",
      link: "Register a watch",
    },
    coverage: {
      heading: "What is covered",
      subheading: "Two years from the date of purchase",
    },
    process: {
      heading: "How servicing works",
      bodies: {
        Register: "Submit your serial number and we confirm coverage.",
        Ship: "We send an insured, pre-paid shipping label.",
        Assess: "A watchmaker inspects the movement and case and reports back.",
        Service: "Work proceeds once you approve the estimate.",
        Return: "The watch is timed, sealed, and shipped back insured.",
      },
    },
    options: {
      heading: "Service options",
      bodies: {
        "Complete service": "Full disassembly, cleaning, lubrication, and regulation.",
        "Partial service": "Movement regulation, seal replacement, and refinishing.",
        "Strap and battery": "Strap replacement and quartz battery changes.",
      },
      button: "Book a service",
    },
    register: {
      heading: "Register your watch",
      body: "Registration confirms your warranty start date and speeds up any future service request.",
      button: "Register watch",
      success: "Watch registered",
    },
    support: {
      heading: "Support",
      bodies: {
        "Client care": "Questions about orders, delivery, and returns.",
        "Service centre": "Repairs, servicing, and warranty claims.",
        "Authorised retailers": "See and try the collection in person.",
      },
    },
  },
  contact: {
    intro: {
      heading: "How can we help",
      body: "Answers to the questions we are asked most, and a direct line if yours is not here.",
    },
    faq: {
      categories: [
        {
          name: "Orders and shipping",
          entries: [
            {
              question: "How long does delivery take?",
              answer:
                "Orders are dispatched within two business days. Delivery is typically three to five business days nationwide.",
            },
            {
              question: "Is shipping insured?",
              answer:
                "Yes. Every order is fully insured in transit and requires a signature on delivery.",
            },
            {
              question: "Can I change my delivery address?",
              answer:
                "Yes, if the order has not been dispatched. Contact client care as soon as possible.",
            },
            {
              question: "Do you ship internationally?",
              answer: "Not at this time. We currently deliver within the Philippines only.",
            },
          ],
        },
        {
          name: "Returns and exchanges",
          entries: [
            {
              question: "What is your returns window?",
              answer:
                "Fourteen days from delivery, provided the watch is unworn and in its original packaging.",
            },
            {
              question: "How do I start a return?",
              answer: "Contact client care and we will send a pre-paid insured return label.",
            },
            {
              question: "Can I exchange for a different size?",
              answer: "Yes, within the same fourteen-day window and subject to availability.",
            },
            {
              question: "When is a refund processed?",
              answer: "Within five business days of the returned watch passing inspection.",
            },
          ],
        },
        {
          name: "Warranty and service",
          entries: [
            {
              question: "What does the warranty cover?",
              answer: "Mechanical defects and factory assembly faults for two years from purchase.",
            },
            {
              question: "What is not covered?",
              answer:
                "Accidental damage, normal wear, and any work carried out by an unauthorised watchmaker.",
            },
            {
              question: "How often should I service my watch?",
              answer: "A complete service every five years is recommended for mechanical movements.",
            },
            {
              question: "Do I need to register my watch?",
              answer:
                "Registration is not required, but it confirms your start date and speeds up any claim.",
            },
          ],
        },
        {
          name: "Product and sizing",
          entries: [
            {
              question: "How do I know which case size fits?",
              answer:
                "Measure your wrist circumference. Under 17cm suits 38 to 40mm; above that, 42mm and up.",
            },
            {
              question: "Are the straps interchangeable?",
              answer:
                "Yes. All straps use quick-release spring bars and can be changed without tools.",
            },
            {
              question: "What is the water resistance rating?",
              answer: "Ratings vary by reference and are listed on each product page.",
            },
            {
              question: "Is the crystal scratch resistant?",
              answer:
                "All models use sapphire crystal, which resists scratching but is not unbreakable.",
            },
          ],
        },
        {
          name: "Account and payment",
          entries: [
            {
              question: "Do I need an account to order?",
              answer: "No. You can check out as a guest.",
            },
            {
              question: "What payment methods do you accept?",
              answer: "Cash on delivery, credit and debit cards, GCash, and bank transfer.",
            },
            {
              question: "Is cash on delivery available everywhere?",
              answer: "It is available nationwide. A ₱100.00 handling fee applies.",
            },
            {
              question: "Are prices inclusive of VAT?",
              answer: "Yes. All prices shown include VAT.",
            },
          ],
        },
      ],
      empty: {
        heading: "No questions match that search",
        link: "Clear search",
      },
    },
    form: {
      heading: "Send a message",
      button: "Send message",
      success: { heading: "Message sent", body: "We reply within one business day." },
    },
    // Stand-in contact details — pending confirmed hours, telephone line, and boutique address.
    clientCare: {
      heading: "Client care",
      values: {
        Hours: "Monday to Saturday, 9:00 to 18:00",
        Telephone: "+63 900 000 0000",
        Email: "care@paulrohanson.com",
        "Response time": "Within one business day",
      },
    },
    boutique: {
      heading: "Boutique",
      address: "Address to be confirmed",
      mapLabel: "Map — dark-mode street map, single marker, no labels",
    },
    social: {
      heading: "Follow",
      imageLabels: ["01", "02", "03", "04"].map(social),
    },
  },
};
