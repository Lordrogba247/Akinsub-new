import { Link } from '../nav.js'

// Content transcribed verbatim from the previous Akinsub website
// (TermsOfUse.jsx / Privacy.jsx in the original Akinsub repo).
const PRIVACY_SECTIONS = [
    {
        title: "Introduction",
        blocks: [
            {
                p: "Akinsub Nigeria Limited (“Akinsub”, “we”, “our”, or “us”) is committed to protecting the privacy and personal information of visitors to our website, clients, business partners, suppliers, and other individuals who interact with our company.",
            },
            {
                p: "This Privacy Policy explains how we collect, use, store, process, and protect personal information when you visit our website, contact us, request a quotation, or engage our services.",
            },
            {
                p: "By using our website or providing your personal information to us, you acknowledge that you have read and understood this Privacy Policy.",
            },
        ],
    },
    {
        title: "Information We Collect",
        blocks: [
            {
                p: "We may collect personal and business-related information when you interact with our website or communicate with us.",
            },
            { p: "The information we may collect includes:" },
            { h: "Personal Information" },
            {
                list: [
                    "Full name.",
                    "Email address.",
                    "Telephone number.",
                    "Contact address.",
                    "Other information you voluntarily provide through our contact forms or communications.",
                ],
            },
            { h: "Business Information" },
            {
                list: [
                    "Company or organisation name.",
                    "Business address.",
                    "Nature of business or project.",
                    "Project specifications and requirements.",
                    "Information submitted when requesting quotations or our professional services.",
                ],
            },
            { h: "Technical Information" },
            {
                p: "When you visit our website, certain technical information may be collected automatically, including:",
            },
            {
                list: [
                    "IP address.",
                    "Browser type and version.",
                    "Device information.",
                    "Website usage and browsing activities.",
                    "Pages visited and time spent on the website.",
                ],
            },
        ],
    },
    {
        title: "How We Use Your Information",
        blocks: [
            {
                p: "Akinsub Nigeria Limited may use the information collected for the following purposes:",
            },
            {
                list: [
                    "To respond to enquiries and customer requests.",
                    "To provide information about our industrial engineering services.",
                    "To prepare quotations, proposals, and project estimates.",
                    "To communicate with clients, suppliers, contractors, and business partners.",
                    "To manage projects and deliver contracted services.",
                    "To improve our website, customer experience, and business operations.",
                    "To comply with applicable legal and regulatory requirements.",
                    "To protect our business against fraudulent or unauthorised activities.",
                ],
            },
        ],
    },
    {
        title: "Legal Basis for Processing Information",
        blocks: [
            {
                p: "We process personal information in accordance with applicable data protection laws, including the Nigeria Data Protection Act 2023.",
            },
            {
                p: "Depending on the circumstances, our lawful basis for processing personal information may include:",
            },
            {
                list: [
                    "Your consent.",
                    "The performance of a contract or steps taken before entering into a contract.",
                    "Compliance with legal obligations.",
                    "Our legitimate business interests, provided these do not override your fundamental privacy rights.",
                ],
            },
        ],
    },
    {
        title: "Sharing of Personal Information",
        blocks: [
            {
                p: "Akinsub Nigeria Limited does not sell, rent, or trade personal information to third parties.",
            },
            {
                p: "However, we may share relevant information with trusted third parties where necessary to:",
            },
            {
                list: [
                    "Deliver our services and fulfil contractual obligations.",
                    "Work with authorised contractors, suppliers, and business partners.",
                    "Maintain our website and associated technology infrastructure.",
                    "Meet legal, regulatory, or governmental requirements.",
                    "Protect our legal rights, property, and business interests.",
                ],
            },
            {
                p: "Any such sharing will be limited to what is reasonably necessary for the relevant purpose.",
            },
        ],
    },
    {
        title: "Data Protection and Security",
        blocks: [
            {
                p: "We implement reasonable technical and organisational measures to protect personal information against unauthorised access, disclosure, alteration, loss, or misuse.",
            },
            {
                p: "While we make reasonable efforts to safeguard information, no method of electronic transmission or internet storage is completely secure. Therefore, we cannot guarantee absolute security of information transmitted through our website.",
            },
        ],
    },
    {
        title: "Data Retention",
        blocks: [
            {
                p: "We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected, including contractual, operational, administrative, and legal obligations.",
            },
            {
                p: "When information is no longer required, we will take reasonable steps to securely delete or anonymise it.",
            },
        ],
    },
    {
        title: "Your Data Protection Rights",
        blocks: [
            { p: "Subject to applicable laws, you may have the right to:" },
            {
                list: [
                    "Request access to personal information we hold about you.",
                    "Request correction of inaccurate or incomplete information.",
                    "Request deletion of personal information where legally applicable.",
                    "Withdraw consent where processing is based on consent.",
                    "Object to certain forms of data processing.",
                    "Request restriction of processing in applicable circumstances.",
                    "Request information about how your personal data is being processed.",
                    "Lodge a complaint with the relevant data protection authority.",
                ],
            },
            {
                p: "To exercise any of these rights, please contact us using the details provided below.",
            },
        ],
    },
    {
        title: "Cookies and Website Technologies",
        blocks: [
            {
                p: "Our website may use cookies and similar technologies to improve functionality, understand visitor behaviour, and enhance user experience.",
            },
            { p: "Cookies are small files stored on your device when you visit a website." },
            {
                p: "You may control or disable cookies through your browser settings. However, disabling certain cookies may affect some website functionalities.",
            },
            {
                p: "Where required by applicable law, we will obtain appropriate consent before using non-essential cookies.",
            },
        ],
    },
    {
        title: "Third-Party Websites",
        blocks: [
            {
                p: "Our website may contain links to external websites or third-party platforms.",
            },
            {
                p: "Akinsub Nigeria Limited is not responsible for the privacy practices, content, or security of external websites. We encourage visitors to review the privacy policies of any third-party websites they access.",
            },
        ],
    },
    {
        title: "Changes to This Privacy Policy",
        blocks: [
            {
                p: "We reserve the right to update or modify this Privacy Policy when necessary to reflect changes in our business operations, website functionality, or applicable legal requirements.",
            },
            {
                p: "Any updates will be published on this page, together with the revised effective date.",
            },
        ],
    },
    {
        title: "Contact Information",
        blocks: [
            {
                p: "For questions, concerns, or requests relating to this Privacy Policy or the handling of your personal information, please contact us through the following channels:",
            },
            { h: "Akinsub Nigeria Limited" },
            {
                contact: [
                    ["Head Office", "No. 12 Akinlolu Street, Abiola Way, Ring-road, Ibadan, Oyo State, Nigeria."],
                    ["Phone", "08039103016, 08066413338"],
                    ["Email", "akinsubnigeria@gmail.com"],
                ],
            },
        ],
    },
]

function renderBlock(block, index) {
  if (block.p) return <p key={index}>{block.p}</p>
  if (block.h) return <h3 key={index}>{block.h}</h3>
  if (block.list) return (
    <ul key={index}>
      {block.list.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
  if (block.contact) return (
    <ul key={index}>
      {block.contact.map(([label, value]) => (
        <li key={label}><strong>{label}:</strong> {value}</li>
      ))}
    </ul>
  )
  return null
}

export function TermsPage() {
  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <p className="eyebrow eyebrow-light reveal">Legal / Website use</p>
          <h1 className="reveal">Terms of <em>use</em></h1>
          <p className="page-hero-lede reveal">Guidance for using the Akinsub website and its content.</p>
        </div>
      </header>
      <section className="section legal-section">
        <div className="wrap legal-wrap">
        <p className="legal-date">
          <strong>Effective Date:</strong> December 8, 2026
        </p>

        <div className="legal-block">
          <h2>Introduction</h2>
          <p>
            Welcome to the official website of Akinsub Nigeria Limited
            (&quot;Akinsub&quot;, &quot;we&quot;, &quot;our&quot;, or
            &quot;us&quot;).
          </p>
          <p>
            Akinsub Nigeria Limited provides professional industrial
            engineering, fabrication, installation, and technical contracting
            services, including:
          </p>
          <ul>
            <li>Pipe Fitting and Welding.</li>
            <li>Metal Fabrication.</li>
            <li>Industrial Installation.</li>
            <li>Fabrication and Installation.</li>
            <li>HVAC and Ductwork.</li>
            <li>Fire Protection Services.</li>
          </ul>
          <p>These Terms of Use govern your access to and use of our website.</p>
          <p>
            By accessing or using this website, you agree to comply with these
            Terms. If you do not agree with any part of these Terms, please
            discontinue using the website.
          </p>
        </div>

        <div className="legal-block">
          <h2>Purpose of the Website</h2>
          <p>
            This website is designed to provide information about Akinsub
            Nigeria Limited, its services, areas of expertise, business
            activities, and contact information.
          </p>
          <p>Visitors may use the website to:</p>
          <ul>
            <li>Learn about our industrial engineering services.</li>
            <li>Make general enquiries.</li>
            <li>Request quotations or project consultations.</li>
            <li>Contact our representatives.</li>
            <li>Explore potential business and contractual opportunities.</li>
          </ul>
          <p>
            Information provided on this website is for general informational
            purposes and does not automatically constitute a contractual offer
            or commitment to provide services.
          </p>
        </div>

        <div className="legal-block">
          <h2>Use of Website</h2>
          <p>You agree to use this website responsibly and for lawful purposes.</p>
          <p>You must not:</p>
          <ul>
            <li>Use the website for fraudulent, illegal, or unauthorised activities.</li>
            <li>Attempt to gain unauthorised access to the website or its systems.</li>
            <li>Distribute malicious software, viruses, or harmful code.</li>
            <li>Interfere with the website&apos;s functionality or security.</li>
            <li>Copy, reproduce, or commercially exploit website content without permission.</li>
            <li>Submit false, misleading, or inaccurate information through our contact channels.</li>
          </ul>
          <p>
            We reserve the right to restrict access to the website where misuse
            or suspicious activity is identified.
          </p>
        </div>

        <div className="legal-block">
          <h2>Services and Project Engagements</h2>
          <p>
            Akinsub Nigeria Limited offers industrial engineering and technical
            contracting services, including pipe fitting, welding, metal
            fabrication, industrial installation, HVAC systems, ductwork, and
            fire protection services.
          </p>
          <p>
            All services are subject to project assessment, technical
            requirements, availability, agreed specifications, and contractual
            arrangements.
          </p>
          <p>
            Any quotation, proposal, or estimate provided by us shall be
            subject to its stated validity period, scope, pricing, and
            conditions.
          </p>
          <p>
            A formal agreement, purchase order, or other written confirmation
            may be required before work commences.
          </p>
        </div>

        <div className="legal-block">
          <h2>Accuracy of Information</h2>
          <p>
            We make reasonable efforts to ensure that information published on
            this website is accurate and up to date.
          </p>
          <p>
            However, we do not guarantee that all website content will always
            be complete, current, or free from errors.
          </p>
          <p>
            Service descriptions, project information, images, and other
            materials are provided for general guidance and may be updated or
            modified without prior notice.
          </p>
        </div>

        <div className="legal-block">
          <h2>Intellectual Property Rights</h2>
          <p>Unless otherwise stated, all content on this website, including:</p>
          <ul>
            <li>Text and written materials.</li>
            <li>Company logos and branding.</li>
            <li>Images and graphics.</li>
            <li>Website design and layout.</li>
            <li>Company profiles and promotional materials.</li>
          </ul>
          <p>are owned by or used under licence by Akinsub Nigeria Limited.</p>
          <p>
            You may not reproduce, distribute, modify, publish, or commercially
            exploit any website content without obtaining prior written
            permission from the company, except where permitted by applicable
            law.
          </p>
        </div>

        <div className="legal-block">
          <h2>Third-Party Links</h2>
          <p>
            Our website may contain links to external websites and third-party
            resources for convenience and informational purposes.
          </p>
          <p>
            We do not control or endorse all content, services, or policies
            available on these external platforms.
          </p>
          <p>
            Accessing third-party websites is at your own discretion and
            subject to their respective terms and conditions.
          </p>
        </div>

        <div className="legal-block">
          <h2>Limitation of Liability</h2>
          <p>
            To the extent permitted by applicable law, Akinsub Nigeria Limited
            shall not be liable for any direct or indirect loss, damage, or
            inconvenience arising from:
          </p>
          <ul>
            <li>The use of or inability to access this website.</li>
            <li>Reliance on general information published on the website.</li>
            <li>Errors, omissions, or temporary interruptions in website availability.</li>
            <li>Unauthorised access to or alteration of information transmitted through the website.</li>
            <li>The use of third-party websites linked from our platform.</li>
          </ul>
          <p>
            Nothing in these Terms excludes or limits any liability that cannot
            legally be excluded or limited under applicable Nigerian law.
          </p>
        </div>

        <div className="legal-block">
          <h2>Website Availability</h2>
          <p>
            We endeavour to keep our website accessible and operational at all
            times.
          </p>
          <p>
            However, we do not guarantee uninterrupted availability and reserve
            the right to temporarily suspend, modify, update, or discontinue
            any part of the website for maintenance, security, or operational
            reasons.
          </p>
        </div>

        <div className="legal-block">
          <h2>Indemnification</h2>
          <p>
            You agree to indemnify and hold Akinsub Nigeria Limited, its
            directors, employees, representatives, and authorised agents
            harmless against reasonable claims, liabilities, losses, and
            expenses arising from your unlawful use of the website, violation
            of these Terms, or infringement of third-party rights.
          </p>
          <p>This provision applies only to the extent permitted by applicable law.</p>
        </div>

        <div className="legal-block">
          <h2>Privacy and Personal Information</h2>
          <p>
            Your use of this website is also governed by our{" "}
            <Link to="/privacy">Privacy Policy</Link>, which explains
            how we collect, process, use, and protect personal information.
          </p>
          <p>
            By using our website, you acknowledge that you have had the
            opportunity to review our Privacy Policy.
          </p>
        </div>

        <div className="legal-block">
          <h2>Governing Law</h2>
          <p>
            These Terms of Use shall be governed by and interpreted in
            accordance with the laws of the Federal Republic of Nigeria.
          </p>
          <p>
            Any dispute arising from the use of this website shall be subject
            to the jurisdiction of the competent courts in Nigeria.
          </p>
        </div>

        <div className="legal-block">
          <h2>Changes to These Terms</h2>
          <p>
            Akinsub Nigeria Limited reserves the right to revise or update
            these Terms of Use at any time.
          </p>
          <p>
            Changes will become effective once published on this page. We
            encourage visitors to review these Terms periodically.
          </p>
        </div>

        <div className="legal-block">
          <h2>Contact Information</h2>
          <p>
            For questions, clarifications, complaints, or concerns regarding
            these Terms of Use or the services provided by Akinsub Nigeria
            Limited, please contact us:
          </p>
          <p>
            <strong>Akinsub Nigeria Limited</strong>
          </p>
          <ul>
            <li>
              <strong>Head Office:</strong> No. 12 Akinlolu Street, Abiola Way,
              Ring-road, Ibadan, Oyo State, Nigeria.
            </li>
            <li>
              <strong>Phone:</strong>{" "}
              <a href="tel:+2348039103016">08039103016</a>,{" "}
              <a href="tel:+2348066413338">08066413338</a>
            </li>
            <li>
              <strong>Email:</strong>{" "}
              <a href="mailto:akinsubnigeria@gmail.com">
                akinsubnigeria@gmail.com
              </a>
            </li>
          </ul>
        </div>
      
        </div>
      </section>
    </>
  )
}

export function PrivacyPage() {
  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <p className="eyebrow eyebrow-light reveal">Legal / Privacy</p>
          <h1 className="reveal">Privacy <em>policy</em></h1>
          <p className="page-hero-lede reveal">Understanding how your enquiry information is handled.</p>
        </div>
      </header>
      <section className="section legal-section">
        <div className="wrap legal-wrap">
          <p className="legal-date"><strong>Effective Date:</strong> December 8, 2026</p>
          {PRIVACY_SECTIONS.map((section) => (
            <div className="legal-block" key={section.title}>
              <h2>{section.title}</h2>
              {section.blocks.map(renderBlock)}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
