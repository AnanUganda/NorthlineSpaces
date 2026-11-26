/**
 * Default text for the Privacy Policy, Terms of Use and Accessibility pages.
 * The CMS ("Page: Privacy Policy", …) overrides any of it.
 *
 * Writing format for the section texts (same in the CMS):
 *  - a blank line starts a new paragraph
 *  - lines starting with "- " become a bulleted list
 *  - [SQUARE BRACKETS IN CAPITALS] mark facts still to confirm; they show highlighted
 *  - {email}, {phone}, {town}, {businessHours} fill in from Business details
 */

export type LegalSection = [heading: string, text: string];
export type LegalDoc = {
  keyword: string;
  headline: string;
  accent: string;
  intro: string;
  updated: string;
  summary: string;
  sections: LegalSection[];
};

const UPDATED = "Last updated November 26, 2026";

export const privacy: LegalDoc = {
  keyword: "Privacy policy",
  headline: "Your information,",
  accent: "handled with care.",
  intro: "What we collect when you use our website, why, and the choices you have. Written in plain English.",
  updated: UPDATED,
  summary:
    "We only collect what you give us to answer your request: your name, contact details and delivery details. We use it to quote, deliver and look after your unit. We don't sell it, and we don't share it for advertising. You can ask us to see, correct or delete it at any time.",
  sections: [
    [
      "Who we are",
      "Northline Spaces (\"we\", \"us\") is a portable storage company based in {town}, California. This policy explains what information we collect through northlinespaces.com, how we use it, and the choices you have.\n\nQuestions about your privacy? Email {email} or call {phone}.",
    ],
    [
      "What we collect",
      "Information you give us. When you request a quote or send us a message, we collect:\n- your name, phone number and email address\n- your delivery address or zip code and preferred delivery date\n- the unit, size and service you're interested in\n- anything you write in the notes or message box\n\nInformation collected automatically. Like most websites, our site and its hosting provider automatically receive basic technical information, such as your IP address, browser and device type, the pages you visit and when. Some of this is collected through cookies (see \"Cookies\" below).\n\nWe don't collect payment card details through this website.",
    ],
    [
      "How we use it",
      "We use your information to:\n- reply to your quote request or message by phone, text or email\n- prepare your quote, schedule delivery and pickup, and provide our service\n- keep records of our conversations and agreements with you\n- keep the website secure, block spam and fix problems\n- understand, in general terms, how the website is used so we can improve it\n- meet our legal, tax and accounting obligations\n\nWe'll only send you marketing messages if you've asked to receive them, and you can opt out at any time.",
    ],
    [
      "Calls and text messages",
      "When you give us your phone number in a form, you agree that we may call or text you about your request and about your rental or purchase. These are service messages, not marketing. Message and data rates may apply.\n\nReply STOP to any text to stop receiving texts, or tell us how you'd rather be contacted. We won't send marketing texts unless you separately agree to receive them.",
    ],
    [
      "Who we share it with",
      "We don't sell your personal information, and we don't share it for advertising.\n\nWe share it only:\n- with service providers that help us run the business, such as Wix.com, which hosts our website and stores form submissions and contact records, our email and phone providers, and our website analytics provider (see \"Cookies and analytics\"). They may use it only to provide their services to us.\n- when the law requires it, or to protect the rights, property or safety of our customers, our business or others\n- if our business is sold or reorganized, in which case this policy keeps applying to your information",
    ],
    [
      "Cookies and analytics",
      "Cookies are small files a website stores in your browser. Our website uses essential cookies set by our hosting platform, Wix, to keep the site secure, working and fast.\n\nWe also use analytics tools, such as Google Analytics, to understand how visitors find and use our website: for example, which pages are viewed, for how long, and roughly where visitors are located. These tools set their own cookies and receive information such as your device, browser, approximate location and the pages you visit. We use this information only in summary form, to improve the website, and we don't use it to identify you.\n\nWhere the law requires it, we'll ask for your consent before setting analytics cookies. You can block or delete cookies in your browser settings, and you can opt out of Google Analytics on any website with Google's browser add-on at tools.google.com/dlpage/gaoptout. The site will still work, though some features may not.",
    ],
    [
      "Do Not Track and privacy signals",
      "Some browsers send a \"Do Not Track\" signal. There's no common standard for how websites should respond to it, so our website doesn't change its behavior when it receives one. We don't track you across other websites.\n\nIf your browser sends a Global Privacy Control signal, we treat it as a request to opt out of the sale or sharing of your personal information, which we don't do in any case.",
    ],
    [
      "How we protect it",
      "Your information is stored with Wix, which uses industry-standard security, including encrypted connections (HTTPS). Only the people at Northline Spaces who need it to serve you can see it.\n\nNo way of sending or storing information online is completely secure, but we take reasonable care to protect yours.",
    ],
    [
      "Your choices and rights",
      "You can ask us at any time to:\n- tell you what personal information we have about you\n- correct anything that's wrong\n- delete your information\n- stop calling, texting or emailing you\n\nEmail {email} or call {phone}. We may need to confirm your identity first. We'll respond within 45 days, and we'll never treat you differently for making a request.\n\nCalifornia residents. California privacy laws, including the California Consumer Privacy Act where it applies, give you the right to know, correct and delete your personal information and to opt out of its sale or sharing. We honor these requests for everyone, and we don't sell or share personal information. Under California's \"Shine the Light\" law, you may also ask whether we've disclosed personal information to others for their direct marketing. We haven't.",
    ],
    [
      "Children",
      "Our website and services are meant for adults. We don't knowingly collect information from children under 16. If you believe a child has sent us information, contact us and we'll delete it.",
    ],
    [
      "Other websites",
      "Our site may link to other websites. We're not responsible for their content or how they handle your information, so please read their privacy policies.",
    ],
    [
      "Changes to this policy",
      "We may update this policy from time to time. When we do, we'll post the new version on this page and change the \"Last updated\" date above. If a change is significant, we'll make that clear on the website.",
    ],
    [
      "Contact us",
      "Northline Spaces\n{town}, California\n{email}\n{phone}",
    ],
  ],
};

export const terms: LegalDoc = {
  keyword: "Terms of use",
  headline: "The fine print,",
  accent: "kept simple.",
  intro: "The terms for using our website. Your rental or purchase has its own written agreement.",
  updated: UPDATED,
  summary:
    "Use the website to learn about our units and to ask for a quote. Prices on the site are a guide: your written quote and the agreement you sign with us are what count.",
  sections: [
    [
      "About these terms",
      "These terms apply to your use of northlinespaces.com, run by Northline Spaces (\"we\", \"us\"). By using the website, you agree to them. If you don't agree, please don't use the site.",
    ],
    [
      "Prices, quotes and availability",
      "Prices, sizes, fees and delivery areas on the website are given in good faith as a guide. They may change without notice, and they are not an offer.\n\nYour price is confirmed in your written quote. Your rental or purchase is governed by the agreement you sign with us, which takes priority over anything on this website. Delivery fees, mileage fees and any other charges are set out in your quote and agreement.\n\nAvailability depends on our inventory and schedule at the time you book.",
    ],
    [
      "Photos and descriptions",
      "We work hard to show our units accurately, but photos and illustrations are a guide. Colors, finishes, features and dimensions may vary slightly, and some images show optional features or are illustrations.",
    ],
    [
      "Requesting a quote",
      "When you send us a form, please give accurate information. Sending a request doesn't commit you to anything, and neither does our reply: an agreement only exists once we've both signed it.\n\nOur Privacy Policy explains how we use the information you send.",
    ],
    [
      "Using the website",
      "Please don't misuse the website. That means not trying to break into it or interfere with how it works, not sending spam or false information through our forms, and not copying our content for commercial use.",
    ],
    [
      "Our content",
      "The text, photos, logo, design and other content on this website belong to Northline Spaces or are used with permission. You're welcome to view and share our pages for personal use, but please don't copy or reuse our content without written permission. \"Northline Spaces\" and our logo are our brand.",
    ],
    [
      "Other websites",
      "Our website may link to other websites. We don't control them and aren't responsible for their content.",
    ],
    [
      "No guarantees about the website",
      "We aim to keep the website accurate and available, but it's provided \"as is\". To the extent the law allows, we don't promise it will always be available, error-free or up to date.",
    ],
    [
      "Limits on our liability",
      "To the extent the law allows, Northline Spaces isn't liable for any indirect or consequential loss arising from your use of this website. Nothing in these terms limits any liability that can't be limited by law. Our responsibilities for your unit and our service are set out in your rental or purchase agreement.",
    ],
    [
      "Governing law",
      "These terms are governed by the laws of the State of California.",
    ],
    [
      "Changes to these terms",
      "We may update these terms from time to time. The current version is always on this page, with the date it was last updated.",
    ],
    [
      "Contact us",
      "Northline Spaces\n{town}, California\n{email}\n{phone}",
    ],
  ],
};

export const accessibility: LegalDoc = {
  keyword: "Accessibility",
  headline: "A website for",
  accent: "everyone.",
  intro: "How we make this website easy to use, and how to reach us if something gets in your way.",
  updated: "Last reviewed November 26, 2026",
  summary:
    "We want everyone to be able to use our website. If anything makes it hard for you, tell us and we'll help, and you can always call us instead.",
  sections: [
    [
      "Our commitment",
      "Northline Spaces wants northlinespaces.com to be easy to use for as many people as possible, including people with disabilities. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA.",
    ],
    [
      "What we've done",
      "- clear headings and page structure that work with screen readers\n- strong color contrast for text and buttons\n- text descriptions for meaningful images\n- forms with labels and clear error messages\n- full keyboard navigation, with a visible focus outline\n- respect for your device's \"reduce motion\" setting\n- layouts that work on phones, tablets and computers, and when you zoom in",
    ],
    [
      "Known limitations",
      "We review the website regularly, but some content may not yet be fully accessible. Content from other companies, such as embedded maps or tools, may not meet the same standard.",
    ],
    [
      "Need help? Tell us",
      "If you have trouble using any part of the website, or need information in a different format, contact us at {email} or {phone}. Let us know the page and the problem. We'll reply within 2 business days and work to fix it.\n\nYou can always call us to get a quote or ask a question instead of using the website.",
    ],
  ],
};
