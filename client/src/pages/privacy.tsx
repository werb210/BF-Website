// BF_WEBSITE_MAIN_LINE_866_v162 - public number is the 866 main line.
// BF_WEBSITE_PRIVACY_v20
// Drafted against PIPEDA and Alberta PIPA. Counsel has not signed this off yet;
// the Quebec / Law 25 position in particular is unresolved. It replaces a
// two-sentence placeholder that disclosed none of the tracking the site runs.
import SEO from "@/components/SEO";

// BF_WEBSITE_LEGAL_NAME_v179 - the legal entity is 2630108 Alberta Ltd. (the old name used here was not a registered company). Carriers and
// regulators compare this with the business registration, the terms of service and the Twilio/RCS forms.
const LEGAL_NAME = "Boreal Financial, a trade name of 2630108 Alberta Ltd.";
const MAILING_ADDRESS = "450 Sparling Crt SW, Edmonton, AB T6X 1G9";
const CONTACT_EMAIL = "info@boreal.financial";
const PHONE_DISPLAY = "+1 (866) 631-8939";
// BF_WEBSITE_v789_CONSENT - cookie section rewritten to match what the site does.
const LAST_UPDATED = "October 11, 2026"; // BF_WEBSITE_LEGAL_NAME_v179 - legal name corrected // BF_WEBSITE_PRIVACY_MATCHED_AUDIENCES_v170

type Section = { heading: string; paras?: string[]; bullets?: string[] };

const SECTIONS: Section[] = [
  {
    heading: "Who is responsible for your information",
    paras: [
      `${LEGAL_NAME}, ${MAILING_ADDRESS}. You can reach our privacy contact at ${CONTACT_EMAIL} or on ${PHONE_DISPLAY}.`,
      "This policy covers boreal.financial, client.boreal.financial, and any communication you have with us by phone, SMS or email.",
    ],
  },
  {
    heading: "What we collect",
    paras: [
      "Information you give us. When you use the credit readiness check, the contact form or the application, you provide business and personal details. Depending on how far you go, that can include your name, business name, email address, telephone number, business address, industry, revenue figures, the amount and purpose of the financing you are seeking, ownership details, and the business bank statements and financial documents you upload.",
      "Information about owners and guarantors. Where a financing request requires it, we collect information about business owners, directors and personal guarantors, including name, date of birth, home address and, where a lender requires it, government identification numbers. Where you give us information about another person, you confirm you are authorised to do so.",
      "Information collected automatically. IP address, browser and device type, pages viewed, time on page, referring URL, and the advertising click identifiers described below.",
      "Information from other sources. Business information from public registries and commercial credit reference agencies, and information from the lenders you ask us to present your application to.",
    ],
  },
  {
    heading: "Why we use it",
    bullets: [
      "To review your request and recommend financing options",
      "To send your application, on your behalf, to the lenders you ask us to approach",
      "To communicate with you about your application by phone, email or SMS",
      "To meet legal, regulatory, anti-money-laundering and record-keeping obligations",
      "To detect and prevent fraud",
      "To measure and improve our website and our advertising",
      "With your consent, to send you marketing communications",
    ],
  },
  {
    heading: "Credit checks",
    paras: [
      "Boreal does not obtain a consumer credit report on you. A lender may obtain one only with your permission, before making you an offer, under its own consent arrangements with you. We may access commercial credit information about the business itself.",
    ],
  },
  {
    heading: "Cookies, analytics and advertising",
    paras: [
      "Strictly necessary storage keeps the site working and cannot be switched off. It includes remembering your cookie choice and keeping an open chat with an advisor connected while the tab is open.",
      // BF_WEBSITE_v789_CONSENT - this paragraph describes exactly what index.html,
      // /js/head-init.js, analytics/consent.ts and main.tsx do. Change them together.
      "Before you choose, and if you choose Decline. Our banner asks before anything non-essential runs. Until you click Accept, Google Consent Mode keeps analytics storage, ad storage, ad user data and ad personalisation all set to denied. Google Analytics 4 and Google Ads then set no analytics or advertising cookies and receive only cookieless signals (for example that a page was viewed), with no identifier that recognises your browser. Microsoft Clarity is not loaded at all, nor is the LinkedIn Insight Tag, and our own site analytics described below do not run.",
      "If you click Accept. Those four Consent Mode settings change to granted, Microsoft Clarity and the LinkedIn Insight Tag load, and our own site analytics start. Your choice is stored in your browser. On later visits it is applied automatically: Clarity and our own site analytics load again only if the stored choice is Accept.",
      "Analytics. With your consent we use Google Analytics 4 and Microsoft Clarity to understand how the site is used. Clarity records session activity including mouse movement, scrolling and clicks. Both set cookies and receive your IP address. With your consent we also use the LinkedIn Insight Tag (LinkedIn Ireland Unlimited Company and LinkedIn Corporation), which sets cookies and tells LinkedIn about your visit so we can measure our LinkedIn ads and show them to people who have visited this site; LinkedIn does not share your identity with us. With your consent, our own site analytics also record which pages, sections and buttons you view and click, how far you scroll, and which form fields you complete (never what you type in them); if you apply, this is linked to your application.",
      "Advertising. With your consent we use Google Ads conversion tracking and remarketing. This sets cookies that let Google recognise your browser across our sites and on other websites, and show you Boreal advertising elsewhere. Separately, if you arrive from an advertisement, the Google click identifier and campaign parameters in the link you clicked are stored in your browser and passed to our application so we can attribute the enquiry. This happens whether or not you accept, because it is part of the link you followed.",
      "Matched audiences. If you apply and accept advertising cookies, we may share your email address with Google in hashed (scrambled, one-way encoded) form, so Google can measure our advertising and show relevant Boreal advertising. Google does not receive the readable address, and you can opt out at any time by emailing us. We never share your mobile number with Google or any other advertiser.", // BF_WEBSITE_v806_TFV
      "Consent. We operate Google Consent Mode. Choosing Accept on our banner grants advertising and analytics storage and turns on Clarity, the LinkedIn Insight Tag and our own site analytics; choosing Decline refuses all of them. You can change your choice at any time by clearing site data for this site and making a new selection.",
      "We do not sell your personal information, and we do not display third-party advertising on our own websites.",
    ],
  },
  // BF_WEBSITE_SMS_POLICY_v160 - carrier toll-free requirements for text messaging.
  {
    heading: "Text messages (SMS)",
    paras: [
      // BF_WEBSITE_v809_SMS_UPDATES_CONSENT - texting is the applicant's choice: separate, unticked boxes.
      "When you enter your mobile number to start or sign in to your application, we text you a one-time sign-in code. We text you updates about your application (status updates, document requests and signing reminders) only if you tick the optional \"Text me updates about my application\" box. Message frequency varies. Message and data rates may apply.",
      "Marketing texts are sent only if you tick the separate, optional \"Text me news, tips and offers from Boreal Financial\" box (up to 4 messages per month). Neither box is required to apply.",
      "Reply STOP at any time to stop texts, or HELP for help. You can also contact us at " + CONTACT_EMAIL + ". If you opt out, we keep you updated by email and in your client portal instead.",
      "We do not share, sell or rent your mobile number or your text-messaging consent to third parties or affiliates for their marketing or promotional purposes.",
      // BF_WEBSITE_v806_TFV - the carriers' required statements, word for word.
      "No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging opt-in data and consent will not be shared with any third parties.",
      "Boreal Financial collects your consent to text you directly, on our own application. We do not buy, receive or use phone numbers from lead sellers or other third parties, and we do not send texts on behalf of lenders or anyone else.",
    ],
  },
  {
    heading: "Who we share it with",
    bullets: [
      "Lenders you ask us to present your application to, so they can make a credit decision. They receive your application file, not your consent to be texted or marketed to. Once a lender receives your file it handles that information under its own privacy policy, which we do not control.",
      "Service providers who host, secure and operate our systems, including Microsoft Azure for hosting and document storage, Twilio for telephony and SMS, SignNow for document signing, SendGrid for email, and Google and Microsoft for the analytics and advertising described above.",
      "Professional advisers, regulators and law enforcement, where we are required or permitted by law.",
      "A purchaser, if the business or its assets are sold.",
    ],
  },
  {
    heading: "Where your information is held",
    paras: [
      "Our systems are hosted on Microsoft Azure. Some of our service providers process information in the United States and other countries, where it may be subject to lawful access requests by foreign authorities.",
    ],
  },
  {
    heading: "How long we keep it",
    paras: [
      "We keep financing applications and supporting documents for as long as we need them to provide the service and to meet our legal, regulatory and anti-money-laundering obligations. We keep marketing contact details until you withdraw consent.",
    ],
  },
  {
    heading: "Your choices",
    paras: [
      "You can ask us for access to the personal information we hold about you, ask us to correct it, or withdraw consent to marketing at any time. To stop SMS, reply STOP. To stop marketing email, use the unsubscribe link. If you withdraw consent for information we need in order to process an application, we cannot continue with it.",
      `Send requests to ${CONTACT_EMAIL}. We respond within 30 days.`,
      "If you are not satisfied with our response, you can complain to the Office of the Privacy Commissioner of Canada, or to the Office of the Information and Privacy Commissioner of Alberta.",
    ],
  },
  {
    heading: "Security",
    paras: [
      "We use encryption in transit and at rest, access controls, and multi-factor authentication on internal systems. No system is completely secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    heading: "Children",
    paras: [
      "Our services are for businesses. We do not knowingly collect information from anyone under 18.",
    ],
  },
  {
    heading: "Changes to this policy",
    paras: [
      "We will post any changes on this page and update the date above.",
    ],
  },
];

export default function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="How Boreal Financial (2630108 Alberta Ltd.) collects, uses, shares and protects personal information, including cookies, analytics and advertising."
        url="https://www.boreal.financial/privacy"
      />
      <main className="bg-white font-sans text-boreal-ink">
        <section className="bg-gradient-to-br from-boreal-ink via-boreal-inkDeep to-[#0d233f]">
          <div className="mx-auto max-w-[820px] px-6 py-14 md:py-20">
            <h1 className="font-display text-4xl font-bold leading-tight text-white md:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 text-[15px] text-[#c3cfe0]">{`Last updated ${LAST_UPDATED}`}</p>
          </div>
        </section>

        <section className="mx-auto max-w-[820px] px-6 py-16 md:py-20">
          <p className="text-[17px] leading-relaxed text-boreal-body">
            {`${LEGAL_NAME} arranges commercial financing for businesses in Canada and the United States. This policy explains what personal information we collect, why we collect it, who we share it with, and the choices available to you.`}
          </p>

          {SECTIONS.map((section) => (
            <div key={section.heading} className="mt-12">
              <h2 className="font-display text-2xl font-bold">{section.heading}</h2>
              {section.paras?.map((text) => (
                <p key={text.slice(0, 40)} className="mt-4 text-[16px] leading-relaxed text-boreal-body">
                  {text}
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-4 space-y-2.5">
                  {section.bullets.map((text) => (
                    <li
                      key={text.slice(0, 40)}
                      className="flex gap-3 text-[16px] leading-relaxed text-boreal-body"
                    >
                      <span aria-hidden className="text-boreal-goldInk">
                        &bull;
                      </span>
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </section>

        <section className="border-t border-boreal-line bg-boreal-mist">
          <div className="mx-auto max-w-[820px] px-6 py-12">
            <h2 className="font-display text-xl font-bold">Contact us about privacy</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-boreal-body">
              {`${LEGAL_NAME}, ${MAILING_ADDRESS}. Email ${CONTACT_EMAIL} or call ${PHONE_DISPLAY}.`}
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
