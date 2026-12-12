import type { Metadata } from "next";
import Link from "next/link";
import ProductEquation from "@/components/products/ProductEquation";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "CFLabs OS for food testing laboratories",
  description:
    "CFLabs OS answers customer enquiries instantly, captures every lead, and prepares quotation drafts from your own catalogue — built for food testing laboratories.",
  alternates: { canonical: "/products" },
};

const OUTCOMES = [
  {
    code: "01",
    title: "Replies that arrive in seconds",
    description:
      "Customers get clear answers on services, sample requirements, turnaround times and next steps across WhatsApp and email — at any hour, without waiting for someone to come online.",
  },
  {
    code: "02",
    title: "No lead left behind",
    description:
      "Every enquiry is captured with the customer's details, requirement and status. Follow-ups happen automatically, so nothing goes cold and your team always picks up the conversation with full context.",
  },
  {
    code: "03",
    title: "Quotation drafts, already prepared",
    description:
      "When an enquiry is ready to quote, your admin receives a draft built from your service catalogue, pricing rules, discounts and customer details. No manual price search. No profit calculations by hand.",
  },
];

const CAPABILITIES = [
  {
    code: "01",
    title: "Enquiry AI",
    summary:
      "Answers FAQs on services, sample requirements and turnaround time, asks only for the details it needs, and keeps the full conversation context ready for your team.",
    guardrail: "Grounded in your lab's catalogue",
  },
  {
    code: "02",
    title: "Quotation AI Engine",
    summary:
      "Prepares a ready-to-review quotation draft from your service catalogue, pricing rules, discounts and customer details. Calculations run in deterministic backend code.",
    guardrail: "No manual price hunt · No guessed totals",
  },
  {
    code: "03",
    title: "Legal AI Agent",
    summary:
      "Verifies new and existing customers against company credentials such as GST and legal company name, so quotations and customer records begin from a trusted profile.",
    guardrail: "Custom checks where your systems need them",
  },
  {
    code: "04",
    title: "Marketing AI Agent",
    summary:
      "Runs WhatsApp and email campaigns to existing and new customers using templates you control in Studio, keeping your lab present between testing cycles.",
    guardrail: "Templates set in Studio · Your team stays in control",
  },
];

const STEPS = [
  {
    step: "01",
    title: "The enquiry arrives",
    description: "A customer asks about a test, sample requirement or turnaround time on WhatsApp or email.",
  },
  {
    step: "02",
    title: "CFLabs OS answers with context",
    description: "It answers from your service catalogue, captures the lead, and asks only for the details needed to quote.",
  },
  {
    step: "03",
    title: "The draft is prepared",
    description: "Your catalogue, pricing rules, discounts and verified customer details come together in one quotation draft.",
  },
  {
    step: "04",
    title: "Your admin reviews and sends",
    description: "One review, then it goes out under your lab's name. The lead and follow-up stay tracked in the system.",
  },
];

const LAB_CONTEXT = [
  "Services and test methods",
  "Sample requirements",
  "Turnaround time commitments",
  "Pricing rules and discounts",
  "Customer records and history",
  "Company name and GST checks",
];

const FAQS = [
  {
    q: "Does CFLabs OS send quotations without approval?",
    a: "No. It prepares the draft for your team. A named admin reviews the line items, pricing and customer details before anything leaves your lab.",
  },
  {
    q: "Where do the prices and turnaround times come from?",
    a: "From your own service catalogue and pricing rules. The AI reads the conversation; deterministic backend code handles the numbers, discounts and totals.",
  },
  {
    q: "Which channels does it cover?",
    a: "Customer enquiries are handled on WhatsApp and email, with lead capture and follow-ups running alongside the conversation.",
  },
  {
    q: "How does it verify new customers?",
    a: "The Legal AI Agent checks company credentials such as GST and legal company name. If your systems need a different check, we build it with custom code.",
  },
  {
    q: "Is CFLabs OS available now?",
    a: "CFLabs OS is in its build phase. Food testing laboratories can talk to us about early access and a focused pilot on their own enquiry workflow.",
  },
];

export default function ProductsPage() {
  return (
    <>
      <section className="product-masthead" id="top" aria-labelledby="productTitle">
        <div className="wrap product-masthead-in">
          <p className="product-masthead-kicker">
            <span>CosmIQ OS · Product 01</span>
            <span>Customer enquiry &amp; support</span>
          </p>

          <div className="product-masthead-grid">
            <div className="product-masthead-brand">
              <h1 className="product-masthead-word" id="productTitle">
                CFLabs<sup>OS</sup>
              </h1>
            </div>

            <div className="product-masthead-outcomes" aria-label="What CFLabs OS delivers">
              <p className="product-masthead-outcomes-label">What CFLabs OS delivers</p>
              <ul>
                <li>
                  <span className="product-masthead-outcome-num">01</span>
                  <span>
                    <strong>Instant replies</strong>
                    <span>FAQs, sample needs and TAT, 24/7</span>
                  </span>
                </li>
                <li>
                  <span className="product-masthead-outcome-num">02</span>
                  <span>
                    <strong>Zero missed leads</strong>
                    <span>Every enquiry captured and followed up</span>
                  </span>
                </li>
                <li>
                  <span className="product-masthead-outcome-num">03</span>
                  <span>
                    <strong>Quote drafts ready</strong>
                    <span>Priced from your catalogue, ready to review</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="product-masthead-foot">
            <span>For food testing laboratories</span>
            <span>Always on</span>
            <span>Built around your catalogue</span>
          </div>
        </div>
      </section>

      <section className="product-intro" aria-labelledby="introTitle">
        <div className="wrap">
          <div className="product-intro-grid">
            <div className="product-intro-copy">
              <p className="min-kicker">INTRODUCING CFLABS</p>

              <h2 className="product-intro-title" id="introTitle">
                Every enquiry answered.
                <span>Every quote drafted.</span>
              </h2>

              <p className="product-intro-sub">
                CFLabs OS is an always-on customer desk for food testing laboratories. It replies to WhatsApp and email
                enquiries with real context, captures every lead, and prepares <strong>quotation drafts</strong> from
                your own catalogue — so no one hunts for prices or recalculates profit by hand.
              </p>

              <div className="min-ctas">
                <Link className="btn solid" href="#how-it-works">
                  See how it works
                </Link>
                <Link className="btn" href="/contact">
                  Contact us
                </Link>
              </div>
            </div>

            <div className="product-intro-art">
              <ProductEquation />
            </div>
          </div>
        </div>
      </section>

      <section className="min-section" id="outcomes" aria-labelledby="outcomesTitle">
        <div className="wrap">
          <div className="min-section-head">
            <p className="min-kicker">WHAT CHANGES IN YOUR LAB</p>
            <h2 className="min-h2" id="outcomesTitle">
              Less waiting. Less admin. More enquiries turned into work.
            </h2>
            <p className="min-lede">
              CFLabs OS takes the repetitive customer work off your team while keeping every number and every approval
              under your control.
            </p>
          </div>

          <div className="outcome-grid">
            {OUTCOMES.map((item) => (
              <article key={item.code} className="outcome-card">
                <span className="outcome-code">{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="min-section" id="how-it-works" aria-labelledby="howTitle">
        <div className="wrap">
          <div className="min-section-head">
            <p className="min-kicker">FROM MESSAGE TO APPROVED QUOTE</p>
            <h2 className="min-h2" id="howTitle">
              One continuous flow, with your team still in charge.
            </h2>
            <p className="min-lede">
              The customer gets a fast, useful reply. Your admin gets a quotation draft instead of a blank page. Nothing
              is sent without review.
            </p>
          </div>

          <ol className="product-flow">
            {STEPS.map((item) => (
              <li key={item.step} className="product-step">
                <span className="product-step-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>

          <div className="product-demo-grid" aria-label="Illustrative CFLabs OS conversation and quotation draft">
            <div className="panel">
              <div className="panel-h">
                <span>● Customer chat · WhatsApp</span>
                <span>Automatic</span>
              </div>
              <div className="panel-b product-chat">
                <p className="bubble in">
                  <small>Customer · 21:42</small>
                  Do you test pesticide residue and aflatoxin on black pepper? What sample quantity do you need, and
                  what is the turnaround time?
                </p>
                <p className="bubble out">
                  <small>CFLabs OS · 21:42</small>
                  Yes. We cover LC-MS/MS pesticide residue screening and aflatoxin testing for black pepper. Please
                  share 500 g per sample. Standard turnaround is 48 hours. I can prepare a quotation for you now.
                </p>
                <p className="check">✓ Requirement captured · Customer context kept · Follow-up scheduled</p>
                <p className="bubble in">
                  <small>Customer</small>
                  Please send a quotation for 3 samples.
                </p>
              </div>
            </div>

            <div className="panel">
              <div className="panel-h">
                <span>Quotation draft · Internal system</span>
                <span>Awaiting review</span>
              </div>
              <div className="panel-b">
                <div className="quote product-quote">
                  <div className="quote-row product-quote-head">
                    <span>DRAFT QUOTATION</span>
                    <span>3 SAMPLES</span>
                  </div>
                  <div className="quote-row">
                    <span>Pesticide residue screen</span>
                    <span>catalogue rate</span>
                  </div>
                  <div className="quote-row">
                    <span>Aflatoxin testing</span>
                    <span>catalogue rate</span>
                  </div>
                  <div className="quote-row">
                    <span>Customer discount</span>
                    <span>rule applied</span>
                  </div>
                  <div className="quote-row">
                    <span>Totals &amp; tax</span>
                    <span>calculated</span>
                  </div>
                  <div className="quote-row total">
                    <span>READY FOR ADMIN REVIEW</span>
                    <span>→</span>
                  </div>
                </div>
                <p className="tiny">
                  Prices, discounts and calculations come from your catalogue and backend rules — not from the AI. A
                  staff member reviews before the quote is sent.
                </p>
              </div>
            </div>
          </div>
          <p className="product-demo-note">
            Illustrative conversation. Service names and figures are configured from each laboratory&apos;s own
            catalogue.
          </p>
        </div>
      </section> */}

      <section className="min-section" id="capabilities" aria-labelledby="capabilitiesTitle">
        <div className="wrap">
          <div className="min-section-head">
            <p className="min-kicker">INSIDE CFLABS OS</p>
            <h2 className="min-h2" id="capabilitiesTitle">
              4 in 1. Unbeatable outcome.
            </h2>
            <p className="min-lede">
              Each part handles a specific piece of the customer journey, so your lab can respond faster without
              loosening its standards.
            </p>
          </div>

          <div className="services-grid">
            {CAPABILITIES.map((item) => (
              <article key={item.code} className="service-card">
                <div className="service-code">{item.code}</div>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
                <div className="service-guardrail">
                  <span className="trust-dot" aria-hidden="true" />
                  <span>{item.guardrail}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="min-section" id="for-labs" aria-labelledby="labsTitle">
        <div className="wrap">
          <div className="product-context">
            <div className="product-context-copy">
              <p className="min-kicker">BUILT FOR FOOD TESTING LABORATORIES</p>
              <h2 className="min-h2" id="labsTitle">
                Your lab&apos;s knowledge, always on.
              </h2>
              <p className="min-lede">
                This is not a generic chatbot. CFLabs OS is grounded in how a food testing laboratory actually works —
                the tests you offer, the samples you need, the timelines you promise and the pricing rules you apply.
              </p>
              <p className="product-context-note">
                Built for laboratories with 20–100+ people, domestic and international clients, and enquiries that do
                not stop at 6pm.
              </p>
              <p className="product-context-note">
                Your catalogue stays the source of truth. CFLabs OS does not invent a price, a method or a turnaround
                commitment.
              </p>
            </div>

             <div className="product-context-panel">
              <div className="product-context-head">YOUR LAB CONTEXT</div>
              <ul className="product-context-list">
                {LAB_CONTEXT.map((item) => (
                  <li key={item}>
                    <span className="product-context-pip" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="product-context-foot">Used to answer, capture and draft — never to guess.</p>
            </div>
          </div>
        </div>
      </section> */}

      <section className="min-section" aria-labelledby="controlTitle">
        <div className="wrap">
          <div className="min-section-head">
            <p className="min-kicker">NUMBERS AND APPROVALS</p>
            <h2 className="min-h2" id="controlTitle">
              Speed for the customer. Control for the lab.
            </h2>
          </div>

          <div className="security-band">
            <p className="security-label">IMPLEMENTED WITH YOUR RULES AT THE CENTRE</p>
            <div className="security-grid">
              <div className="security-card">
                <h3>Your catalogue is the source of truth</h3>
                <p>
                  Services, prices, discounts and turnaround commitments are read from your own records — never
                  improvised by the AI.
                </p>
              </div>
              <div className="security-card">
                <h3>Calculations are deterministic</h3>
                <p>
                  Backend code handles the arithmetic and business rules, so quotation totals are consistent and
                  repeatable.
                </p>
              </div>
              <div className="security-card">
                <h3>A human approves every send</h3>
                <p>
                  Your admin reviews the draft and customer details before anything reaches the customer. No silent
                  dispatch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="min-section" id="faq" aria-labelledby="faqTitle">
        <div className="wrap">
          <div className="min-section-head">
            <p className="min-kicker">QUESTIONS</p>
            <h2 className="min-h2" id="faqTitle">
              What lab teams ask us first.
            </h2>
          </div>

          <div className="faq-grid">
            {FAQS.map((item) => (
              <details key={item.q} className="faq">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="product-cta-section" aria-labelledby="productCtaTitle">
        <div className="wrap">
          <div className="product-cta">
            <div>
              <p className="min-kicker">EARLY ACCESS · FOOD TESTING LABORATORIES</p>
              <h2 id="productCtaTitle">See CFLabs OS on your own enquiries.</h2>
              <p>
                Tell us how your lab handles enquiries today. We&apos;ll show you what an instant reply and a
                ready-made quotation draft would look like for your services.
              </p>
            </div>
            <div className="product-cta-actions">
              <Link className="btn solid" href="/contact">
                Contact us for more details →
              </Link>
              <a
                className="btn product-wa-btn"
                href="https://wa.me/919895574573"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={18} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
