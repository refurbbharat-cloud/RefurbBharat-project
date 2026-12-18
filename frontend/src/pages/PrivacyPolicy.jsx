
import { useState } from "react";
import { ShieldCheck, ChevronRight } from "lucide-react";
import "../components/style/PrivacyPolicy.css";

const sections = [
    { id: "overview", label: "Overview" },
    { id: "information", label: "Information We Collect" },
    { id: "usage", label: "How We Use Information" },
    { id: "sharing", label: "Information Sharing" },
    { id: "cookies", label: "Cookies & Security" },
    { id: "rights", label: "Data Retention & Rights" },
    { id: "third-party", label: "Third-Party Services" },
    { id: "changes", label: "Policy Updates" },
    { id: "contact", label: "Contact Us" },
    ];

    const PrivacyPolicy = () => {
    const [activeSection, setActiveSection] = useState("overview");

    const handleNavigation = (id) => {
        setActiveSection(id);

        document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
        });
    };

    return (
        <main className="privacy-page">

        <header className="privacy-header">
            
            <div className="privacy-header-icon">
            <ShieldCheck size={34} strokeWidth={1.7} />
            </div>

            <div>
            <p className="privacy-eyebrow">REFURBBHARAT / LEGAL</p>
            <h1>Privacy Policy</h1>
            <p className="privacy-header-description">
                Your privacy matters to us. Learn how we protect and manage
                your personal information.
            </p>
            <span className="privacy-updated">
                Last updated: 9 October 2026
            </span>
            </div>

        </header>

        <div className="privacy-layout">
    
            <aside className="privacy-sidebar">
            <p className="privacy-sidebar-title">ON THIS PAGE</p>

            <nav aria-label="Privacy policy sections">
                {sections.map((section) => (
                <button
                    key={section.id}
                    type="button"
                    className={`privacy-nav-link ${
                    activeSection === section.id ? "active" : ""
                    }`}
                    onClick={() => handleNavigation(section.id)}
                    aria-current={
                    activeSection === section.id ? "location" : undefined
                    }
                >
                    <span>{section.label}</span>
                    <ChevronRight size={16} />
                </button>
                ))}
            </nav>

            <div className="privacy-sidebar-note">
                <ShieldCheck size={22} />
                <p>
                We respect your privacy and handle your information
                responsibly.
                </p>
            </div>
            </aside>

            {/* Policy Content */}
            <article className="privacy-content">
            <section id="overview" className="privacy-section">
                <span className="privacy-section-number">01</span>
                <h2>Overview</h2>
                <p>
                RefurbBharat respects your privacy and is committed to
                protecting your personal information. This policy explains
                how we collect, use, and share your information when you
                browse our website, create an account, purchase products,
                or contact us.
                </p>
            </section>

            <section id="information" className="privacy-section">
                <span className="privacy-section-number">02</span>
                <h2>Information We Collect</h2>
                <p>We may collect the following information:</p>
                <ul>
                <li>
                    <strong>Personal details:</strong> Name, email address,
                    phone number, and delivery address.
                </li>
                <li>
                    <strong>Account information:</strong> Login credentials
                    and account details.
                </li>
                <li>
                    <strong>Order information:</strong> Products purchased,
                    order history, payment status, and delivery details.
                </li>
                <li>
                    <strong>Technical information:</strong> Browser, device,
                    and website usage information, where applicable.
                </li>
                </ul>
            </section>

            <section id="usage" className="privacy-section">
                <span className="privacy-section-number">03</span>
                <h2>How We Use Your Information</h2>
                <p>We use your information to:</p>
                <ul>
                <li>Create and manage customer accounts.</li>
                <li>Process orders and payments.</li>
                <li>Confirm product availability with suppliers.</li>
                <li>Arrange shipping, delivery, and order tracking.</li>
                <li>Handle support requests, returns, refunds, and warranties.</li>
                <li>Improve website functionality and security.</li>
                <li>
                    Send order updates and promotional communications
                    where permitted.
                </li>
                </ul>
            </section>

            <section id="sharing" className="privacy-section">
                <span className="privacy-section-number">04</span>
                <h2>Information Sharing</h2>
                <p>
                We may share necessary information with trusted third
                parties to operate our business and fulfil your orders.
                </p>
                <ul>
                <li>
                    <strong>Suppliers:</strong> To confirm availability
                    and fulfil your order.
                </li>
                <li>
                    <strong>Payment providers:</strong> To process and
                    verify transactions.
                </li>
                <li>
                    <strong>Delivery partners:</strong> To ship products
                    to your address.
                </li>
                <li>
                    <strong>Service providers:</strong> To operate and
                    maintain our website.
                </li>
                <li>
                    <strong>Legal authorities:</strong> Where disclosure
                    is required by law.
                </li>
                </ul>
                <p className="privacy-highlight">
                We do not sell personal information as a business practice.
                </p>
            </section>

            <section id="cookies" className="privacy-section">
                <span className="privacy-section-number">05</span>
                <h2>Cookies & Security</h2>
                <p>
                Our website may use cookies to support login sessions,
                shopping cart functionality, and website performance.
                You can manage cookies through your browser settings.
                </p>
                <p>
                We take reasonable measures to protect your personal
                information against unauthorized access, loss, or misuse.
                However, no online system can guarantee complete security.
                </p>
            </section>

            <section id="rights" className="privacy-section">
                <span className="privacy-section-number">06</span>
                <h2>Data Retention & Your Rights</h2>
                <p>
                We retain personal information only as long as necessary
                for order fulfilment, customer support, and legal
                obligations.
                </p>
                <p>
                Subject to applicable law, you may request access to,
                correction of, or deletion of your personal information
                by contacting us. Some information may need to be retained
                for legal or business purposes.
                </p>
            </section>

            <section id="third-party" className="privacy-section">
                <span className="privacy-section-number">07</span>
                <h2>Third-Party Services</h2>
                <p>
                Our website may use third-party payment, delivery, or
                other services. Their handling of information is governed
                by their respective privacy policies.
                </p>
            </section>

            <section id="changes" className="privacy-section">
                <span className="privacy-section-number">08</span>
                <h2>Policy Updates</h2>
                <p>
                We may update this Privacy Policy when our services or
                legal requirements change. Updates will be published on
                this page with a revised date.
                </p>
            </section>

            <section id="contact" className="privacy-section">
                <span className="privacy-section-number">09</span>
                <h2>Contact Us</h2>
                <p>
                For privacy-related questions or requests, contact us
                using the details below.
                </p>

                <div className="privacy-contact-card">
                <div>
                    <span>Business name</span>
                    <strong>RefurbBharat</strong>
                </div>
                <div>
                    <span>Email address</span>
                    <a href="mailto:refurbbharat@gmail.com">
                    refurbbharat@gmail.com
                    </a>
                </div>
                <div>
                    <span>Phone number</span>
                    <a href="tel:+917718881528">
                    +91 77188 81528
                    </a>
                </div>
                </div>

                <p className="privacy-contact-note">
                We will review and respond to privacy requests in
                accordance with applicable law.
                </p>
            </section>

            <footer className="privacy-footer">
                <ShieldCheck size={20} />
                <p>
                Thank you for choosing RefurbBharat. Your trust matters
                to us.
                </p>
            </footer>
            </article>
        </div>
        </main>
    );
};

export default PrivacyPolicy;
