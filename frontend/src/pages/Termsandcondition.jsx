    import { useState } from "react";
    import {
    ShieldCheck,
    Package,
    CreditCard,
    Truck,
    RefreshCcw,
    FileText,
    UserRound,
    Scale,
    ChevronRight,
    Headphones,
    } from "lucide-react";
    import "../components/style/TermsAndConditions.css";

    const sections = [
    { id: "acceptance", title: "Acceptance of Terms", icon: FileText },
    { id: "eligibility", title: "Eligibility & Accounts", icon: UserRound },
    { id: "products", title: "Product Information", icon: Package },
    { id: "orders", title: "Orders & Availability", icon: FileText },
    { id: "pricing", title: "Pricing & Payments", icon: CreditCard },
    { id: "shipping", title: "Shipping & Delivery", icon: Truck },
    { id: "returns", title: "Returns & Refunds", icon: RefreshCcw },
    { id: "warranty", title: "Warranty", icon: ShieldCheck },
    { id: "responsibilities", title: "Customer Responsibilities", icon: UserRound },
    { id: "liability", title: "Liability & Force Majeure", icon: Scale },
    { id: "privacy", title: "Privacy & Data", icon: ShieldCheck },
    { id: "complaints", title: "Complaints & Grievance", icon: Headphones },
    { id: "law", title: "Governing Law", icon: Scale },
    ];

    const TermsAndConditions = () => {
    const [activeSection, setActiveSection] = useState("acceptance");

    const goToSection = (id) => {
        setActiveSection(id);
        document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
        });
    };

    return (
        <main className="terms-page">
        <header className="terms-hero">
            <div className="terms-hero-icon">
            <ShieldCheck size={34} />
            </div>

            <span className="terms-eyebrow">REFURBBHARAT POLICIES</span>
            <h1>Terms & Conditions</h1>
            <p>
            Please review these terms before purchasing refurbished
            electronics from RefurbBharat.
            </p>

            <div className="terms-meta">
            <span>Effective date: 14/10/2026 </span>
            <span>Last updated: 14/10/2026 </span>
            </div>
        </header>

        <div className="terms-layout">
            <aside className="terms-sidebar">
            <h2>On this page</h2>

            <nav aria-label="Terms and conditions sections">
                {sections.map((section, index) => {
                const Icon = section.icon;

                return (
                    <button
                    key={section.id}
                    type="button"
                    className={`terms-nav-link ${
                        activeSection === section.id ? "active" : ""
                    }`}
                    onClick={() => goToSection(section.id)}
                    aria-current={
                        activeSection === section.id ? "location" : undefined
                    }
                    >
                    <Icon size={17} />
                    <span>{index + 1}. {section.title}</span>
                    <ChevronRight size={15} className="terms-nav-arrow" />
                    </button>
                );
                })}
            </nav>

            <div className="terms-help-card">
                <Headphones size={23} />
                <h3>Need help?</h3>
                <p>Contact our support team for questions about your order.</p>
                <a href="mailto:[refurbbharat@gmail.com]">Contact support</a>
            </div>
            </aside>

            <article className="terms-content">
            <section id="acceptance" className="terms-section">
                <h2>1. Acceptance of Terms</h2>
                <p>
                These Terms and Conditions govern your access to and use of
                the RefurbBharat website and the purchase of products offered
                through it. By using our website or placing an order, you agree
                to these terms and our applicable Privacy Policy, Shipping
                Policy, Return and Refund Policy, and Warranty Policy.
                </p>
                <p>
                If you do not agree, please discontinue using the website.
                These terms do not remove any rights available to consumers
                under applicable law.
                </p>
            </section>

            <section id="eligibility" className="terms-section">
                <h2>2. Eligibility & Accounts</h2>
                <ul>
                <li>
                    You must have the legal capacity to enter into a binding
                    contract under applicable Indian law.
                </li>
                <li>
                    Provide accurate and current contact, billing, and delivery
                    information when placing an order.
                </li>
                <li>
                    Keep your login credentials confidential and notify us if
                    you suspect unauthorised access to your account.
                </li>
                <li>
                    We may restrict or suspend access where reasonably necessary
                    to investigate fraud, misuse, or security concerns, subject
                    to applicable law.
                </li>
                </ul>
            </section>

            <section id="products" className="terms-section">
                <h2>3. Product Information & Refurbished Condition</h2>
                <p>
                RefurbBharat offers refurbished and, where expressly stated,
                other electronic products. Refurbished products are not
                necessarily equivalent to brand-new products.
                </p>
                <ul>
                <li>
                    Product listings should describe the model, specifications,
                    condition or grade, included accessories, warranty, and
                    material limitations.
                </li>
                <li>
                    Product photographs are illustrative where indicated.
                    Actual appearance, colour, or minor cosmetic marks may vary.
                </li>
                <li>
                    Battery performance, wear, packaging, and accessories may
                    differ between refurbished units. Any material limitation
                    must be disclosed in the relevant listing.
                </li>
                <li>
                    Customers should review compatibility, connectivity,
                    specifications, and the contents of the package before
                    purchasing.
                </li>
                </ul>
                <p>
                Nothing in this section permits misleading descriptions or
                limits rights relating to defective, misrepresented, or
                non-conforming products.
                </p>
            </section>

            <section id="orders" className="terms-section">
                <h2>4. Orders & Product Availability</h2>
                <ul>
                <li>
                    Placing an order constitutes an offer to purchase. An order
                    confirmation does not necessarily mean that dispatch has
                    occurred.
                </li>
                <li>
                    Product availability may depend on stock held by our
                    suppliers or fulfilment partners. We will communicate
                    material availability issues and applicable options.
                </li>
                <li>
                    If an order cannot be fulfilled, we may cancel it and
                    arrange a refund for amounts paid, as applicable.
                </li>
                <li>
                    We may contact you to clarify order details, delivery
                    information, or a suspected payment issue.
                </li>
                <li>
                    We will not use stock, pricing, or technical errors as a
                    reason to disregard applicable consumer rights.
                </li>
                </ul>
            </section>

            <section id="pricing" className="terms-section">
                <h2>5. Pricing & Payments</h2>
                <ul>
                <li>
                    Prices are displayed in Indian Rupees (INR). Applicable
                    taxes and delivery charges will be disclosed as required.
                </li>
                <li>
                    Payments may be processed through Cashfree or another
                    payment method expressly offered at checkout.
                </li>
                <li>
                    An order may remain pending until payment confirmation is
                    received. A payment authorisation alone does not always
                    mean that a payment has been settled.
                </li>
                <li>
                    Do not share your OTP, password, card PIN, or payment
                    credentials with anyone claiming to represent us.
                </li>
                <li>
                    Duplicate payments, failed transactions, and <b>eligible
                    refunds will be reviewed and handled through the relevant
                    payment provider and applicable procedures.</b>
                </li>
                </ul>
            </section>

            <section id="shipping" className="terms-section">
                <h2>6. Shipping & Delivery</h2>
                <ul>
                <li>
                    Delivery estimates will be provided where available and
                    may depend on location, courier operations, and supplier
                    dispatch.
                </li>
                <li>
                    Customers are responsible for providing a complete and
                    accurate delivery address and reachable contact number.
                </li>
                <li>
                    Delays may occur due to weather, transport disruption,
                    regional restrictions, or other circumstances beyond
                    reasonable control.
                </li>
                <li>
                    Please inspect the package on arrival and promptly report
                    visible shipping damage, missing items, or an incorrect
                    product.
                </li>
                <li>
                    <b>
                    Please inspect the package before accepting—do not accept delivery of a damaged product or sign the proof-of-delivery receipt.
                    </b>
                </li>
                <li>
                    Delivery issues will be investigated fairly. This section
                    does not exclude remedies available under applicable law.
                </li>
                </ul>
            </section>

            <section id="returns" className="terms-section">
                <h2>7. Cancellations, Returns & Refunds</h2>
                <p>
                Return eligibility, cancellation timelines, pickup procedures,
                and refund methods are governed by the applicable Return and
                Refund Policy displayed on our website and at purchase.
                </p>
                <ul>
                <li>
                    Cancellation requests should be submitted as early as
                    possible. A request made after dispatch may need to follow
                    the return procedure.
                </li>
                <li>
                    Products reported as defective, damaged, incorrect, or
                    materially different from their description will be assessed
                    under the applicable policy and consumer law.
                </li>
                <li>
                    Where a return is approved, we may request the product,
                    supplied accessories, order details, and reasonable evidence
                    needed to assess the claim.
                </li>
                <li>
                    Refunds will be processed through the original payment
                    method where feasible, subject to payment-provider
                    procedures and applicable law.
                </li>
                <li>
                    The actual refund timeline may depend on the bank or
                    payment provider. We will communicate the applicable
                    process.
                </li>
                </ul>
                <p>
                We will not deny a remedy required by law merely because a
                product is refurbished. Any exclusions must be lawful,
                disclosed, and consistent with applicable consumer rights.
                </p>
            </section>

            <section id="warranty" className="terms-section">
                <h2>8. Warranty & After-Sales Support</h2>
                <ul>
                <li>
                    A product is covered by a warranty only to the extent
                    described in its listing, warranty document, or order
                    confirmation, in addition to any rights provided by law.
                </li>
                <li>
                    The applicable warranty period, coverage, exclusions,
                    service process, and responsible warranty provider should
                    be checked before purchase.
                </li>
                <li>
                    Warranty coverage may not extend to damage caused by
                    accidents, liquid, misuse, unauthorised repair, or
                    alterations, where those exclusions are valid and
                    applicable.
                </li>
                <li>
                    Keep your invoice and order number when requesting service.
                </li>
                </ul>
            </section>

            <section id="responsibilities" className="terms-section">
                <h2>9. Customer Responsibilities</h2>
                <p>You agree not to:</p>
                <ul>
                <li>Use the website for unlawful or fraudulent activities.</li>
                <li>
                    Submit false information or make fraudulent payment,
                    return, or warranty claims.
                </li>
                <li>
                    Attempt to disrupt website security, access restricted
                    systems, or interfere with other users.
                </li>
                <li>
                    Copy, exploit, or misuse website content or branding
                    without permission or lawful authority.
                </li>
                </ul>
            </section>

            <section id="liability" className="terms-section">
                <h2>10. Liability & Force Majeure</h2>
                <p>
                We will take reasonable steps to maintain accurate listings,
                process orders, and provide customer support. To the extent
                permitted by law, RefurbBharat is not responsible for indirect
                losses that could not reasonably have been anticipated.
                </p>
                <p>
                Nothing in these terms excludes or restricts liability where
                such exclusion or restriction is prohibited by law, including
                applicable consumer remedies.
                </p>
                <p>
                We are not responsible for delays caused by events beyond
                reasonable control, such as natural disasters, major
                transport interruptions, or government restrictions. We will
                take reasonable steps to communicate significant impacts
                on affected orders.
                </p>
            </section>

            <section id="privacy" className="terms-section">
                <h2>11. Privacy & Personal Data</h2>
                <p>
                We process personal information as described in our Privacy
                Policy, including information needed to manage accounts,
                fulfil orders, arrange delivery, process payments, prevent
                fraud, and respond to customer requests.
                </p>
                <p>
                Personal information may be shared with relevant service
                providers, such as payment processors and delivery partners,
                where necessary and lawful. Please read our Privacy Policy
                for details about data handling and applicable rights.
                </p>
            </section>

            <section id="complaints" className="terms-section">
                <h2>12. Complaints & Grievance Redressal</h2>
                <p>
                If you have a concern about an order, product, payment,
                return, or service, contact us using the details below.
                Please include your order number and a description of the
                issue.
                </p>
                <div className="terms-contact-box">
                <h3>RefurbBharat Customer Support</h3>
                <p>
                    Email: <a href="mailto:[refurbbharat@gmail.com]">
                    refurbbharat@gmail.com
                    </a>
                </p>
                <p>Business address: Office No. 102, B-69, Sector-1, Shanti Ngaar, Mira Road(E), Mumbai- 401107, Maharashtra, India.</p>
                <p>
                    Grievance email: refurbbharat@gmail.com
                </p>
                <p>
                    Phone: +91 77188 81528
                </p>
                </div>
                <p>
                Complaints will be acknowledged and handled within the
                timelines required by applicable law. Replace the placeholders
                above with valid details before publishing.
                </p>
            </section>

            <section id="law" className="terms-section">
                <h2>13. Governing Law & Disputes</h2>
                <p>
                These terms are governed by the laws of India. Disputes
                will be handled by the courts or other competent forums
                having jurisdiction under applicable law. Nothing in these
                terms prevents a consumer from exercising statutory rights
                or approaching an appropriate consumer dispute redressal
                forum.
                </p>
            </section>

            <section className="terms-section terms-final-note">
                <h2>14. Updates to These Terms</h2>
                <p>
                We may update these terms when our services, business
                practices, or legal obligations change. The revised version
                will be published on this page with an updated effective
                date. Changes will apply as permitted by law and will not
                retrospectively remove rights already accrued to customers.
                </p>
                <p>
                For questions, please contact RefurbBharat using the support
                details provided above.
                </p>
            </section>
            </article>
        </div>
        </main>
    );
    };

    export default TermsAndConditions;
