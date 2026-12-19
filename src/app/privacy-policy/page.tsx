import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/app/components/SiteHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for TechSpiderHunter explaining how we handle personal information across our website, products, applications, and services.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | TechSpiderHunter",
    description:
      "Privacy Policy for TechSpiderHunter explaining how we handle personal information across our website, products, applications, and services.",
    url: "/privacy-policy",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="page-shell min-h-svh bg-[#F6F8FC] text-[#07142B]">
      <SiteHeader />

      <section className="mx-auto max-w-[1040px] px-6 py-12 lg:px-10">
        <article className="rounded-[24px] border border-[#DCE6F7] bg-white p-7 shadow-[0_20px_50px_rgba(15,23,42,0.06)] sm:p-11">
          <header className="border-b border-[#E2E8F0] pb-6">
            <span className="inline-flex rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#92400E]">
              Legal &amp; Privacy
            </span>
            <h1 className="mt-4 text-3xl font-black leading-tight text-[#07142B] sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-3 text-sm font-semibold text-[#475569]">
              <strong className="text-[#07142B]">Effective date:</strong> 19 December 2026
            </p>
          </header>

          <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-[#334155]">
            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">1. Introduction and scope</h2>
              <p>
                TechSpiderHunter (&quot;TechSpiderHunter&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;) is a technology business operated by Mayank Sarathe, with its principal business address at Seoni Madhya Pradesh.
              </p>
              <p>
                This Privacy Policy explains how we handle personal information when you visit our website, communicate with us, purchase or use our products, request a demonstration, or engage our professional technology services. It applies to{" "}
                <a className="font-semibold text-[#0A5BD7] underline hover:text-[#0844A4]" href="https://techspiderhunter.com/" rel="noreferrer" target="_blank">
                  https://techspiderhunter.com/
                </a>{" "}
                and the websites, subdomains, portals, applications and services operated by TechSpiderHunter that link to or adopt this policy.
              </p>
              <p>
                Our activities include custom web, mobile and desktop application development; software-as-a-service and licensed products; CRM, ERP, education, HR and payroll systems; e-commerce solutions; casual gaming applications; AI chatbots and business automation; browser extensions and integrations; cloud hosting, deployment and maintenance; digital marketing; and business software for market research and other industries.
              </p>
              <p>
                Individual products may provide a separate product-specific privacy notice that describes their particular data handling, permissions, service providers and retention practices. Read that notice together with this policy. Where a client operates a solution developed or licensed by us, the client&apos;s own privacy policy governs its independent handling of user information.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">2. Our role in processing information</h2>
              <p>
                We determine the purposes and methods of processing information for our own website, sales, support, products and business operations.
              </p>
              <p>
                When providing development, hosting, maintenance, analytics, marketing or other services on a customer&apos;s instructions, we may process personal data on the customer&apos;s behalf. Such processing is governed by the applicable customer agreement, authorized instructions and data protection requirements. The customer is responsible for the purposes of its own processing, lawful collection, required disclosures, permissions and handling of end-user requests. Where we independently determine a purpose for processing, we remain responsible for that processing.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-extrabold text-[#07142B]">3. Information we collect</h2>
              <p>
                The information collected depends on the service used, information you choose to provide and the features and permissions enabled.
              </p>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-[#07142B]">3.1 Contact and business information</h3>
                <ul className="list-disc space-y-1.5 pl-6">
                  <li>Name, telephone number, email address, business or organization name, role, city and preferred contact method.</li>
                  <li>Project requirements, requested features, software interests, budget range, enquiry details and meeting preferences.</li>
                  <li>Communications through contact forms, email, phone, messaging services, advertisements and support channels.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-[#07142B]">3.2 Account and subscription information</h3>
                <ul className="list-disc space-y-1.5 pl-6">
                  <li>Account identifiers, display names, contact information, authentication records, account preferences, role and access permissions.</li>
                  <li>Subscription details, license status, purchased services, account activity, support tickets, and communication preferences.</li>
                  <li>Authentication information needed to provide secure access. Never send passwords, API keys, OTPs or recovery codes through ordinary enquiries or support messages.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-[#07142B]">3.3 Billing and transaction information</h3>
                <ul className="list-disc space-y-1.5 pl-6">
                  <li>Billing name and address, invoice details, tax identifiers where necessary, order information, transaction references, amount and payment status.</li>
                  <li>Payment providers may process payment card, UPI or other payment details independently in accordance with their own privacy policies. We do not ask for card PINs, CVV codes, banking passwords or full payment credentials through enquiry forms.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-[#07142B]">3.4 Device and usage information</h3>
                <p>
                  Depending on the product configuration, this may include IP address, browser and operating system, device model, application version, language, session information, timestamps, website or application interactions, diagnostic information, crash logs, performance data and cookies or comparable identifiers.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-[#07142B]">3.5 Customer project information</h3>
                <p>
                  Depending on the contracted work, customers may provide specifications, designs, documents, authorized sample records, source files, test data, configuration information and content necessary to develop, deliver or support a solution.
                </p>
                <p>
                  Customers should share only the information necessary for the agreed work and use synthetic or de-identified test data whenever feasible. Sensitive or production information must be handled through approved, secure channels and only when appropriately authorized.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-[#07142B]">3.6 Product-specific and sensitive information</h3>
                <p>
                  Certain enterprise products may process customer records, educational records, employee or payroll information, digital documentation, onboarding data, transaction records, uploaded content or other personal information, depending on their purpose and configuration.
                </p>
                <p>
                  Sensitive information, such as identity documents, financial details or children&apos;s information, should only be processed where needed for a defined purpose, appropriately authorized, and supported by suitable safeguards and notices. Our general contact forms, advertising lead forms and public demonstrations are not intended for collection of such documents or credentials.
                </p>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">4. How we receive information</h2>
              <p>
                We may receive information directly from you; automatically from our websites or applications where enabled; from authorized business representatives; from contracted customers; from service providers assisting with an authorized activity; or from advertising lead forms and integrations where the relevant notice and permissions apply.
              </p>
              <p>
                We may also receive business contact details from legitimate public or professional sources where applicable law permits such use. We do not treat public availability as unrestricted permission to use personal data.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">5. Purposes of processing</h2>
              <p>We use relevant information to:</p>
              <ul className="list-disc space-y-1.5 pl-6">
                <li>Respond to enquiries, arrange consultations and demonstrations, understand requirements and prepare quotations.</li>
                <li>Create and manage accounts, subscriptions, software licenses, orders, invoices and payments.</li>
                <li>Design, develop, configure, test, deploy, host, maintain and support technology products.</li>
                <li>Provide the functions requested within our software, including authorized integrations, communications, reports and business workflows.</li>
                <li>Respond to technical issues, diagnose failures, improve usability and protect the reliability of services.</li>
                <li>Prevent fraud, abuse, unauthorized access and security incidents.</li>
                <li>Send service notices, requested communications and, where permitted, optional marketing communications.</li>
                <li>Maintain consent, contractual and business records; resolve complaints and disputes; and meet lawful regulatory or legal obligations.</li>
              </ul>
              <p>
                We process information on an applicable lawful basis. Where consent is required, we seek it for the relevant purpose. Optional marketing or tracking choices are separate from information necessary to respond to your enquiry or deliver a requested service. We provide additional notice and seek authorization where a new use requires it.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">6. Website enquiries, social media and digital marketing</h2>
              <p>
                We may receive enquiries through Facebook, Instagram, WhatsApp, LinkedIn, search advertising, website forms and other communication channels. When you submit a Meta Instant Form or other third-party lead form, the platform may provide the contact and enquiry information you choose to submit.
              </p>
              <p>
                We use this information for the purposes disclosed at collection, such as responding to your request, discussing software needs, demonstrating products, preparing quotations and providing relevant follow-up. Optional promotional communications are subject to applicable consent and opt-out requirements.
              </p>
              <p>
                We do not sell lead contact lists. We do not use general software enquiry forms to solicit investment transactions or to obtain sensitive personal financial information.
              </p>
              <p>
                Advertising and communication platforms may independently process information under their own terms. For example, Meta&apos;s Privacy Policy is available at{" "}
                <a className="font-semibold text-[#0A5BD7] underline hover:text-[#0844A4]" href="https://www.facebook.com/privacy/policy/" rel="noreferrer" target="_blank">
                  https://www.facebook.com/privacy/policy/
                </a>
                .
              </p>
              <p>
                When we manage advertising or analytics for another business, we handle data under the applicable contract and authorized instructions. The advertiser is responsible for the accuracy of its disclosures, permissions and independent use of lead information.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">7. Mobile applications, games and desktop software</h2>
              <p>
                Our applications may provide login, notifications, saved preferences, subscription management, gameplay, cloud synchronization, diagnostics and other product-specific features.
              </p>
              <p>
                Depending on the actual product, information may include profile data, saved progress, preferences, account activity, device information, crash diagnostics, subscription status, or permitted advertising identifiers. Applications that do not require account creation should not require users to create an account solely to access privacy information.
              </p>
              <p>
                Certain features may request permission to access notifications, files, photos, camera, microphone or location. A particular application should identify the permission, explain its purpose and request it at the appropriate time where required. Revoking a permission may affect the corresponding feature.
              </p>
              <p>
                Where an application uses analytics, advertising, crash reporting, authentication, payment or notification SDKs, its product-specific notice identifies the services actually enabled and describes the data they handle. Advertising and analytics settings depend on the application, device, age-appropriate requirements and applicable choices.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">8. AI, automation and browser extensions</h2>
              <p>
                AI-enabled features, automation tools and browser extensions may process user instructions, prompts, content, files, selected webpage information or authorized service data needed to perform the requested function.
              </p>
              <p>
                We limit access to information necessary for the stated feature. Extensions and integrations should request only the permissions required for their functionality and disclose any background processing or external transmission in their product-specific notices.
              </p>
              <p>
                If an external AI provider processes information, the relevant service notice or customer agreement should identify the provider, explain the intended data use, and describe applicable retention and model improvement settings.
              </p>
              <p>
                Please avoid submitting confidential information, credentials, sensitive personal data or proprietary third-party material to AI features unless the use is specifically authorized and appropriate to the service. Customer content may be used for model training or service improvement only as specifically disclosed and permitted by the applicable agreement and law.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">9. Client projects, hosting, SaaS and integrations</h2>
              <p>
                We may access customer systems and data when necessary to perform authorized development, deployment, hosting, support or maintenance services.
              </p>
              <p>
                Access and use are restricted to agreed purposes. Client-hosted or independently operated software may be governed by the client&apos;s own privacy, retention, account deletion and security procedures.
              </p>
              <p>
                Where integrated, third-party services may provide cloud infrastructure, authentication, payment processing, communication, digital onboarding, document verification, e-signatures, or data synchronization. The applicable product notice or agreement describes the provider&apos;s role and data involved.
              </p>
              <p>
                A software product is not a substitute for a customer&apos;s legal compliance obligations. Customers who operate regulated financial, educational, employment, healthcare or other services must establish the applicable legal permissions, notices and safeguards for their own activities.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">10. Demonstrations and test environments</h2>
              <p>
                Public product demonstrations, including market research management software demonstrations, are provided to illustrate software features. Sample records, charts, reports, account details and example workflows are illustrative and must not be treated as actual customer records or investment recommendations.
              </p>
              <p>
                Do not submit real identity documents, confidential business records, financial account credentials, payment details or sensitive information to public demonstration environments.
              </p>
              <p>
                TechSpiderHunter&apos;s software offerings do not themselves constitute investment advice, brokerage or authorization to provide regulated financial services. Customers operating regulated businesses are responsible for applicable registrations and their own disclosures.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">11. Cookies, analytics and advertising technologies</h2>
              <p>
                Our websites and applications may use cookies, local storage, pixels or similar technologies for essential functions, security, session management, user preferences, diagnostics, optional analytics and advertising measurement.
              </p>
              <p>
                Where applicable, optional technologies will be activated in accordance with the user&apos;s choices and legal requirements. Cookie controls, browser settings or application settings may allow users to manage preferences or withdraw optional consent.
              </p>
              <p>
                We provide details of the technologies actually enabled, including their providers, purposes, durations and relevant data sharing, in the applicable cookie notice, product-specific notice or settings.
              </p>
              <p>
                We do not knowingly transmit prohibited sensitive information such as KYC documents, confidential financial records or authentication credentials to advertising pixels or conversion measurement tools.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">12. Disclosure and sharing of information</h2>
              <p>We may disclose information necessary for the relevant service to:</p>
              <ul className="list-disc space-y-1.5 pl-6">
                <li>Authorized staff, developers and contractors.</li>
                <li>Hosting, cloud infrastructure and storage providers.</li>
                <li>Authentication, payment and billing providers.</li>
                <li>Email, messaging and notification providers.</li>
                <li>CRM, customer support, analytics, advertising and diagnostic providers.</li>
                <li>Authorized AI or integration providers used by a particular feature.</li>
                <li>Professional advisers, auditors or authorities when disclosure is lawful and necessary.</li>
                <li>A successor entity as part of a lawful business transfer, with appropriate safeguards and notice where required.</li>
              </ul>
              <p>
                Providers may act on our instructions or independently under their respective privacy terms. We use appropriate contractual and organizational safeguards where required.
              </p>
              <p>
                We do not sell personal information. Where advertising or analytics tools involve data disclosure, we provide relevant notices and choices and comply with applicable restrictions.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">13. International processing</h2>
              <p>
                Some technology providers may store or access information outside India. Where international transfers occur, we take account of applicable legal restrictions and appropriate safeguards. Further information about processing locations and service providers may be obtained through our privacy contact or applicable product notice.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">14. Information security and incidents</h2>
              <p>
                We use reasonable technical and organizational measures appropriate to the information processed, including authorized access, secure communication, credential protection, security updates, monitoring, and backup or recovery procedures where applicable.
              </p>
              <p>
                No electronic service can guarantee absolute security. Users and business customers should protect account credentials, maintain authorized access and report suspected security incidents promptly.
              </p>
              <p>
                We assess reported incidents and provide notifications to affected parties, customers or authorities when required by applicable law or contract.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">15. Data retention and deletion</h2>
              <p>
                We keep information only as long as reasonably necessary for the disclosed purposes, delivery of agreed services, lawful recordkeeping, resolution of disputes, security and other applicable obligations.
              </p>
              <p>
                Retention varies by data category, service and purpose. For example, enquiries may be retained for follow-up and dispute management, account and project records for the relevant service relationship, billing records for mandatory recordkeeping, and diagnostic logs for security and troubleshooting. Product-specific notices or agreements describe applicable retention periods and deletion procedures.
              </p>
              <p>
                When information is no longer required, we take reasonable steps to delete or de-identify it, including from backups in accordance with the applicable backup lifecycle. Information that must be retained for legal, contractual or security purposes is restricted to those purposes.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">16. Account deletion and privacy requests</h2>
              <p>
                Users of TechSpiderHunter-operated products may use available account settings to request deletion, or contact us through our official privacy contact or website contact form.
              </p>
              <p>
                Please identify the application or service and the account email or identifier necessary to locate your request. Do not send account passwords, OTPs or unnecessary sensitive information.
              </p>
              <p>
                We may reasonably verify your identity before acting. Deleting an account involves deletion of associated personal data, subject to applicable legal or legitimate retention obligations that we explain when relevant.
              </p>
              <p>
                Where the account is operated by a business customer, please contact that customer or follow its published account deletion process. We assist customers with authorized requests in accordance with our agreements.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">17. Your privacy rights and choices</h2>
              <p>
                Subject to applicable law, individuals may request information about processing, access to their personal data, correction or updating, deletion, withdrawal of consent, unsubscription from optional marketing, grievance resolution and nomination of a representative where provided by law.
              </p>
              <p>
                Consent withdrawal does not affect prior lawful processing. Certain services may require information to fulfill the requested transaction, and some information may need to be retained by law.
              </p>
              <p>
                Submit your request to our privacy contact below. We may reasonably verify your identity and will respond within the applicable period. If the issue remains unresolved, you may pursue available statutory grievance or regulatory mechanisms.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">18. Marketing preferences</h2>
              <p>
                We may send communications about requested quotations, demonstrations, orders, software updates and ongoing services. Promotional communications outside the requested service or enquiry will be sent only as permitted by applicable law and with consent where required.
              </p>
              <p>
                To stop optional promotions, use the available unsubscribe link, permitted STOP mechanism or contact our privacy contact. Essential account, transaction or security communications may continue where necessary.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">19. Children and age-appropriate services</h2>
              <p>
                General B2B sales, enquiries and professional services are intended for adults authorized to represent themselves or a business.
              </p>
              <p>
                Where a product is intended for or may be used by children, the product-specific notice and configuration must describe age-appropriate practices, parental or guardian permissions where required, and applicable restrictions on tracking, profiling, advertising and processing children&apos;s information.
              </p>
              <p>
                Educational or school management solutions may process student information under the authorized educational institution&apos;s instructions and applicable safeguards. An institution using the service remains responsible for its own lawful collection and communication with students and guardians.
              </p>
              <p>
                Please contact us if you believe a child has provided information without the required permission.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">20. External links and customer-operated services</h2>
              <p>
                Our websites and applications may contain links to third-party services, app stores or customer projects. Their independent data practices are governed by the relevant operator&apos;s privacy policy. Review the applicable notice before using those services or providing information.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">21. Applicable law and policy updates</h2>
              <p>
                We handle personal information in accordance with applicable Indian data protection and technology laws, including the Digital Personal Data Protection Act, 2023 and the rules and provisions thereunder as they become applicable, and other applicable laws.
              </p>
              <p>
                We may update this policy as services, technology, data handling or legal requirements change. The current version will be published with its revision date. Where required, we provide additional notice or obtain fresh consent for material changes.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-extrabold text-[#07142B]">22. Contact information and grievance redressal</h2>
              <p>
                For enquiries about this policy, privacy requests, consent withdrawal, data deletion or complaints, please contact:
              </p>
              <ul className="list-disc space-y-1.5 pl-6">
                <li>
                  <strong className="text-[#07142B]">Business name:</strong> TechSpiderHunter
                </li>
                <li>
                  <strong className="text-[#07142B]">Legal operator:</strong> Mayank Sarathe
                </li>
                <li>
                  <strong className="text-[#07142B]">Privacy and grievance contact:</strong> Mayank Sarathe
                </li>
                <li>
                  <strong className="text-[#07142B]">Email:</strong>{" "}
                  <a className="font-semibold text-[#0A5BD7] underline hover:text-[#0844A4]" href="mailto:techmayank75@gmail.com">
                    techmayank75@gmail.com
                  </a>
                </li>
                <li>
                  <strong className="text-[#07142B]">Telephone:</strong>{" "}
                  <a className="font-semibold text-[#0A5BD7] underline hover:text-[#0844A4]" href="tel:+918305546538">
                    +91 8305546538
                  </a>
                </li>
                <li>
                  <strong className="text-[#07142B]">Website:</strong>{" "}
                  <a className="font-semibold text-[#0A5BD7] underline hover:text-[#0844A4]" href="https://techspiderhunter.com/" rel="noreferrer" target="_blank">
                    https://techspiderhunter.com/
                  </a>
                </li>
                <li>
                  <strong className="text-[#07142B]">Contact page:</strong>{" "}
                  <Link className="font-semibold text-[#0A5BD7] underline hover:text-[#0844A4]" href="/contact">
                    https://techspiderhunter.com/contact
                  </Link>
                </li>
              </ul>
              <p>
                Please include the relevant product or service, a description of your request, and a preferred contact method. We will review it and respond as required by applicable law. If you remain dissatisfied, you may pursue available remedies under applicable law.
              </p>
            </section>
          </div>
        </article>
      </section>
    </main>
  );
}
