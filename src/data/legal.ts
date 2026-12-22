// Privacy Policy and Terms & Conditions.
// The privacy text describes what the site does today: lead forms (src/lib/leads.ts, lead-capture/) sent to Google Sheets
// and email, one session-storage flag, and the Fontshare web font. Update it before adding analytics, cookies or new forms.

export type LegalPageContent = {
  title: string;
  intro: string;
  updated: string;
  sections: { heading: string; body: (string | string[])[] }[];
};

export const legalPages = {
  "privacy-policy": {
    title: "Privacy Policy",
    intro: "What we collect when you use this website, why we collect it, and the choices you have.",
    updated: "19 December 2026",
    sections: [
      {
        heading: "Who we are",
        body: [
          "This website is run by M/s. Finster Black Pvt. Ltd. (\"Finster Carbon\", \"we\", \"us\"). We decide how and why the personal information collected here is used.",
          "This policy covers this website only. It doesn't cover other websites we link to."
        ]
      },
      {
        heading: "Information we collect",
        body: [
          "We collect the details you choose to give us in our enquiry, datasheet and newsletter forms. Depending on the form, this can include:",
          [
            "Your name, work email address, phone number and company.",
            "The product, grade, application or quantity you're interested in.",
            "Anything you write in the message box.",
            "The page you sent the form from, the date and time, and your consent."
          ],
          "If you email or call us, we also receive the details you share that way. Please don't send us sensitive information, such as bank details or identity documents, through the website forms."
        ]
      },
      {
        heading: "How we use it",
        body: [
          "We use your information to:",
          [
            "Reply to your enquiry and prepare quotes, samples or datasheets.",
            "Send you updates, if you signed up for our newsletter.",
            "Keep a record of our business conversations with you.",
            "Protect the website and its forms from spam and misuse.",
            "Meet our legal obligations."
          ],
          "We rely on the consent you give when you submit a form, and on other grounds the law allows. We don't sell your personal information."
        ]
      },
      {
        heading: "Who we share it with",
        body: [
          "Your details are seen by the people at Finster Carbon who handle enquiries. We also use outside services to run the website:",
          [
            "Google, which stores form submissions in a spreadsheet and delivers them to us by email.",
            "Fontshare, which supplies the website's font. Your browser contacts it directly, so it receives your IP address.",
            "Our website hosting provider, which may keep standard technical logs such as IP address and browser type."
          ],
          "These providers may store or process information outside India. We may also share information when the law requires it, or with professional advisers who need it to help us."
        ]
      },
      {
        heading: "Cookies and browser storage",
        body: [
          "We don't currently use advertising or analytics cookies on this website.",
          "We save one small note in your browser to remember that you've seen the opening animation, so it doesn't play again. It doesn't identify you, and it is cleared when you close the tab.",
          "If we add analytics or similar tools later, we'll update this policy and ask for your consent where the law requires it."
        ]
      },
      {
        heading: "How long we keep it",
        body: [
          "We keep enquiry details for as long as we need them to deal with your enquiry, manage our business relationship and meet our legal obligations. After that we delete them.",
          "We keep newsletter details until you unsubscribe or ask us to remove them."
        ]
      },
      {
        heading: "How we protect it",
        body: [
          "We limit access to your information to people who need it for their work, and it is sent to us over an encrypted connection.",
          "No website or email system is completely secure, so we can't guarantee absolute security."
        ]
      },
      {
        heading: "Your choices and rights",
        body: [
          "You can ask us to:",
          [
            "Tell you what personal information we hold about you.",
            "Correct or update it.",
            "Delete it, unless we have to keep it by law.",
            "Stop sending you the newsletter.",
            "Withdraw your consent. This doesn't affect anything we did before you withdrew it."
          ],
          "Email us to make a request. We may need to confirm who you are first. Depending on where you live, you may have further rights, including the right to complain to your data protection authority. If you're in India, these rights come from laws including the Digital Personal Data Protection Act, 2023, as its provisions take effect."
        ]
      },
      {
        heading: "Children",
        body: ["This website is for businesses. It isn't meant for anyone under 18, and we don't knowingly collect their information. If you think a child has sent us their details, tell us and we'll delete them."]
      },
      {
        heading: "Changes to this policy",
        body: ["We may update this policy as the website or the law changes. The date at the top of the page shows when it was last updated."]
      },
      {
        heading: "Contact us",
        body: ["For privacy questions, requests or complaints, contact us at:"]
      }
    ]
  },
  terms: {
    title: "Terms & Conditions",
    intro: "The terms that apply when you use this website. Product orders are covered by their own written agreements.",
    updated: "19 December 2026",
    sections: [
      {
        heading: "About these terms",
        body: [
          "This website is run by M/s. Finster Black Pvt. Ltd. (\"Finster Carbon\", \"we\", \"us\"). By using it, you agree to these terms. If you don't agree, please don't use the website.",
          "If you use the website for a company, you confirm that you're allowed to act for it."
        ]
      },
      {
        heading: "Using the website",
        body: [
          "You may browse the website and use its content to learn about our company and products. You agree not to:",
          [
            "Break the law or infringe anyone's rights.",
            "Send false, misleading or harmful information through our forms.",
            "Try to gain unauthorised access to the website or the systems behind it.",
            "Introduce malware, send spam or disrupt the website for others.",
            "Copy large parts of the website by automated means without our written permission."
          ]
        ]
      },
      {
        heading: "Product information",
        body: [
          "We try to keep product descriptions, figures and images accurate. They are general information, not a specification, guarantee or promise of results.",
          "Properties can vary by grade and batch, and some images are illustrations. Ask us for current test data, and run your own trials to check that a material suits your use before you rely on it."
        ]
      },
      {
        heading: "Enquiries, quotes and orders",
        body: [
          "Nothing on this website is an offer to sell. Sending a form doesn't create an order or a contract.",
          "Prices, specifications, delivery, payment, inspection, returns and product warranties are set out in the written quote, order confirmation or agreement for each sale. If that document conflicts with these terms, that document applies."
        ]
      },
      {
        heading: "Articles and technical content",
        body: ["Our blog and other articles are for general information. They aren't engineering, safety, legal or investment advice. Get advice from a qualified professional before acting on them."]
      },
      {
        heading: "Intellectual property",
        body: [
          "The Finster Carbon name and logo, and the text, graphics and design of this website, belong to us or to the people who license them to us.",
          "You may view, download or print pages for your own business reference. Any other use needs our written permission."
        ]
      },
      {
        heading: "Links to other websites",
        body: ["We link to other websites for convenience. We don't control them and aren't responsible for their content or how they handle your information."]
      },
      {
        heading: "Our responsibility to you",
        body: [
          "We provide this website as it is. We can't promise that it will always be available, secure or free of errors.",
          "As far as the law allows, we aren't liable for indirect loss, or for loss of profit, business or data, that comes from using this website or relying on its content.",
          "Nothing in these terms limits liability that can't be limited by law."
        ]
      },
      {
        heading: "Privacy",
        body: ["Our Privacy Policy explains how we handle the personal information you send us through this website."]
      },
      {
        heading: "Governing law",
        body: ["These terms are governed by the laws of India. Any dispute about them will be handled by the courts in Maharashtra, India."]
      },
      {
        heading: "Changes to these terms",
        body: ["We may update these terms from time to time. The date at the top of the page shows when they were last updated. If you keep using the website after a change, the new terms apply."]
      },
      {
        heading: "Contact us",
        body: ["If you have a question about these terms, contact us at:"]
      }
    ]
  }
} satisfies Record<string, LegalPageContent>;

export type LegalSlug = keyof typeof legalPages;
