import { useState } from "react";
import "../components/style/Sell.css";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import { sellInquiry } from "../services/sellinquiries";

const Sell = () => {
    const navigate = useNavigate();

    const [isLoggedIn] = useState(
        !!localStorage.getItem("token")
    );
    const productOptions = {
        Headset: {
            brands: ["Jabra", "HP Poly", "Sennheiser", "GBH", "Other"],
            models: {
                Jabra: [
                    "Jabra Evolve 20",
                    "Jabra Evolve 30",
                    "Jabra Evolve 40",
                    "Jabra Evolve 65",
                    "Jabra Evolve2 30",
                    "Jabra Evolve2 40",
                    "Jabra Biz 1500",
                    "Other"
                ],
                "HP Poly": [
                    "Poly Blackwire 3220",
                    "Poly Blackwire 3320",
                    "Poly Blackwire 5220",
                    "Poly Voyager 5200",
                    "Other"
                ],
                Sennheiser: [
                    "Sennheiser SC 60 USB CTRL",
                    "Sennheiser SC 30",
                    "Sennheiser SC 75",
                    "Other"
                ],
                GBH: ["GBH USB Headset", "Other"]
            }
        },

        printer: {
            brands: ["HP", "Canon", "Epson", "Brother", "Samsung", "Other"],
            models: {
                HP: [
                    "HP LaserJet Pro M126nw",
                    "HP LaserJet Pro M202dw",
                    "HP LaserJet Pro M404dn",
                    "HP LaserJet M1005",
                    "HP OfficeJet Pro 9010",
                    "HP DeskJet 2331",
                    "Other"
                ],
                Canon: [
                    "Canon imageCLASS LBP6030",
                    "Canon imageCLASS MF3010",
                    "Canon PIXMA G2010",
                    "Canon PIXMA G3010",
                    "Other"
                ],
                Epson: [
                    "Epson EcoTank L3210",
                    "Epson EcoTank L3250",
                    "Epson EcoTank L3150",
                    "Epson WorkForce WF-2860",
                    "Other"
                ],
                Brother: [
                    "Brother HL-L2321D",
                    "Brother DCP-L2541DW",
                    "Brother MFC-L2701DW",
                    "Other"
                ],
                Samsung: [
                    "Samsung Xpress M2020",
                    "Samsung Xpress M2070",
                    "Other"
                ]
            }
        },

        Ip_Phone: {
            brands: ["Cisco", "Avaya", "Poly", "Grandstream", "Yealink", "Other"],
            models: {
                Cisco: [
                    "Cisco IP Phone 7821",
                    "Cisco IP Phone 7841",
                    "Cisco IP Phone 7861",
                    "Cisco IP Phone 8841",
                    "Other"
                ],
                Avaya: [
                    "Avaya 1608",
                    "Avaya 1616",
                    "Avaya 9608",
                    "Avaya 9611G",
                    "Other"
                ],
                Poly: [
                    "Poly VVX 250",
                    "Poly VVX 350",
                    "Poly VVX 450",
                    "Other"
                ],
                Grandstream: [
                    "Grandstream GXP1625",
                    "Grandstream GXP1630",
                    "Grandstream GRP2602",
                    "Other"
                ],
                Yealink: [
                    "Yealink T31P",
                    "Yealink T33G",
                    "Yealink T43U",
                    "Yealink T46U",
                    "Other"
                ]
            }
        },

        Laptop: {
            brands: ["HP", "Dell", "Lenovo", "Acer", "Asus", "Apple", "Other"],
            models: {
                HP: ["HP EliteBook 840", "HP ProBook 440", "HP EliteBook 850", "HP ProBook 450", "Other"],
                Dell: ["Dell Latitude 5420", "Dell Latitude 5400", "Dell Latitude 7490", "Dell Precision 3550", "Other"],
                Lenovo: ["Lenovo ThinkPad T480", "Lenovo ThinkPad T490", "Lenovo ThinkPad L14", "Lenovo ThinkPad X1 Carbon", "Other"],
                Acer: ["Acer Aspire 5", "Acer TravelMate P2", "Other"],
                Asus: ["Asus VivoBook 15", "Asus ExpertBook", "Other"],
                Apple: ["MacBook Air", "MacBook Pro", "Other"]
            }
        },

        Other: {
            brands: ["Other"],
            models: {}
        }
    };

    const printerTypes = [
        "Laser Printer",
        "Inkjet Printer",
        "Ink Tank Printer",
        "Dot Matrix Printer",
        "Thermal Printer",
        "Multifunction Printer",
        "Barcode Printer",
        "Other"
    ];

    const [formData, setFormData] = useState({
        productType: "",
        brand: "",
        printerType: "",
        model: "",
        quantity:"",
        condition: "",
        expectedPrice: "",
        description: "",
        name: "",
        phone: "",
        email: "",
        sellerType:"thirdParty"
    });

    const [productImages, setProductImages] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((currentData) => {
            if (name === "productType") {
                return {
                    ...currentData,
                    productType: value,
                    brand: "",
                    model: "",
                    printerType: ""
                };
            }
            if (name === "brand") {
                return {
                    ...currentData,
                    brand: value,
                    model: ""
                };
            }
            return {
                ...currentData,
                [name]: value
            };
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const data = new FormData();

        Object.entries(formData).forEach(([key, value]) => {
            data.append(key, value);
        });

        productImages.forEach((image) => {
            data.append("productImages", image);
        });

        

    try {
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login before submitting your product");
            navigate("/login");
            return;
        }

        setIsSubmitting(true);

        // console.log("Submitting form data:", formData);
        // console.log(data);

        const response = await sellInquiry(data, token);

        // Axios response
        const result = response;

        if (result.success) {
            setSubmitMessage("Your device has been submitted successfully.");
            alert("Your device has been submitted successfully.");

            setFormData({
                productType: "",
                brand: "",
                model: "",
                condition: "",
                expectedPrice: "",
                description: "",
                name: "",
                phone: "",
                email: "",
            });

            setProductImages([]);

            event.target.reset();

        } else {
            setSubmitMessage(result.message || "Submission failed.");
        }
        console.log("Backend response:", result);
    } catch (error) {
        console.error("Error submitting form:", error);

        alert(
            error.response?.data?.message ||
            error.message ||
            "Unable to submit your request. Please try again later."
        );

    } finally {
        setIsSubmitting(false);
    }
    };

    const handleImageChange = (event) => {
            const files = Array.from(event.target.files);
            setProductImages((previousImages) => {
                const combinedImages = [...previousImages, ...files];

                if (combinedImages.length > 10) {
                    alert("You can upload a maximum of 10 images.");
                    return previousImages;
                }

                return combinedImages;
            });

            event.target.value = "";
        };

    return (
        <main className="sell-page">

        <section className="sell-landing">

            <div className="sell-landing-content">

            <span className="sell-landing-label">
                SELL TO RefurbBharat
            </span>

            <h1>
                Turn Your Refurbished 
                <br />
                Device Into Value.
            </h1>

            <p>
                Have an unused headset or device?
                Sell it to <b>RefurbBharat</b> and get a fair
                value for your product.
            </p>

            <button
                className="sell-landing-button"
                onClick={() => {
                document
                    .getElementById("sell-form")
                    .scrollIntoView({
                    behavior: "smooth",
                    });
                }}
            >
                Sell Your Device
            </button>

            <div className="sell-trust">

                <span>✓ Easy Process</span>

                <span>✓ Quick Evaluation</span>

                <span>✓ Fair Value</span>

            </div>

            </div>

        </section>

        
        <section className="how-sell-works">
            <div className="how-sell-heading">
                <span>SELL WITH CONFIDENCE</span>
                <h2>How RefurbBharat Works</h2>
                <p>
                Selling your unused devices is simple. Follow these three easy steps.
                </p>
            </div>

            <div className="how-sell-cards">

                {/* STEP 1 */}
                <div className="how-sell-card">
                <div className="how-sell-illustration">
                    <div className="sell-illustration-circle">
                    <span className="sell-illustration-icon">📦</span>
                    </div>
                    <span className="sell-illustration-tag">Product Details</span>
                </div>

                <div className="how-sell-card-content">
                    <span className="how-sell-step">STEP 1</span>
                    <h3>Share Your Product Details</h3>
                    <p>
                    Tell us about your headset, laptop, printer or IP phone.
                    Upload at least 5 clear images and share your expected price.
                    </p>
                </div>
                </div>

                {/* STEP 2 */}
                <div className="how-sell-card">
                <div className="how-sell-illustration">
                    <div className="sell-illustration-circle">
                    <span className="sell-illustration-icon">🔍</span>
                    </div>
                    <span className="sell-illustration-tag">Under Review</span>
                    <span className="sell-illustration-check">✓</span>
                </div>

                <div className="how-sell-card-content">
                    <span className="how-sell-step">STEP 2</span>
                    <h3>Get Your Product Verified</h3>
                    <p>
                    Our team reviews your product details, condition and images.
                    Once approved, your product becomes eligible for listing.
                    </p>
                </div>
                </div>

                {/* STEP 3 */}
                <div className="how-sell-card">
                <div className="how-sell-illustration">
                    <div className="sell-illustration-circle">
                    <span className="sell-illustration-icon">🛒</span>
                    </div>
                    <span className="sell-illustration-tag">Ready to Sell</span>
                    <span className="sell-illustration-check">✓</span>
                </div>

                <div className="how-sell-card-content">
                    <span className="how-sell-step">STEP 3</span>
                    <h3>Sell Your Product & Earn</h3>
                    <p>
                    Your approved product gets listed on RefurbBharat.
                    Buyers can purchase it or place bids. Receive your payout
                    after a successful sale.
                    </p>
                </div>
                </div>

            </div>
            </section>


        {isLoggedIn ? (        
        <section
            className="sell-form-section-page"
            id="sell-form"
        >
            <div className="sell-form-wrapper"> 
                <div className="sell-form-heading">
                <span>GET STARTED</span>
                <h2>Tell Us About Your Device</h2>
                <p>
                Fill in the details below and our team
                will review your device and get back to you.
                </p>
            </div>

            <div className="sell-form-card">

                <form onSubmit={handleSubmit}>


                <div className="sell-form-section">

                    <h3>
                    Product Details
                    </h3>

                    <div className="form-row">

                        {/* PRODUCT TYPE */}

                        <div className="form-group">
                            <label>Product Type</label>

                            <select
                                name="productType"
                                value={formData.productType}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select product</option>
                                <option value="Headset">Headset</option>
                                <option value="printer">Printer</option>
                                <option value="Ip_Phone">IP Phone</option>
                                <option value="Laptop">Laptop</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        {/* BRAND */}

                        <div className="form-group">
                            <label>Brand</label>

                            <select
                                name="brand"
                                value={formData.brand}
                                onChange={handleChange}
                                disabled={!formData.productType}
                                required
                            >
                                <option value="">Select brand</option>

                                {(productOptions[formData.productType]?.brands || []).map(
                                    (brand) => (
                                        <option key={brand} value={brand}>
                                            {brand}
                                        </option>
                                    )
                                )}
                            </select>
                        </div>

                        {formData.productType === "printer" && (
                            <div className="form-group">
                                <label>Printer Type</label>
                                <select
                                    name="printerType"
                                    value={formData.printerType}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select printer type</option>
                                    {printerTypes.map((type) => (
                                        <option key={type} value={type}>
                                            {type}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}
                    </div>


                    <div className="form-group">
                        <label>Model / Product Name</label>
                        <input
                            type="text"
                            name="model"
                            list="product-models"
                            placeholder="Select or enter product model"
                            value={formData.model}
                            onChange={handleChange}
                            disabled={!formData.brand}
                            required
                        />
                        <datalist id="product-models">
                            {(
                                productOptions[formData.productType]
                                    ?.models?.[formData.brand] || []
                            ).map((model) => (
                                <option key={model} value={model} />
                            ))}
                        </datalist>
                    </div>

                    <div className="form-group">
                        <label>Quantity</label>
                        <input
                            type="text"
                            name="quantity"
                            placeholder="Enter Quantity"
                            value={formData.quantity}
                            onChange={handleChange}
                            required
                        />
                    </div>

                </div>

                            
                <div className="form-group">
                    <label>Product Condition</label>
                    <select
                        name="condition"
                        value={formData.condition}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select condition</option>
                        <option value="like_new">Like New</option>
                        <option value="good">Good</option>
                        <option value="fair">Fair</option>
                        <option value="poor">Poor</option>
                    </select>
                </div>
    

                <div className="form-group">
                    <label>Expected Selling Price (₹)</label>

                    <input
                        type="number"
                        name="expectedPrice"
                        placeholder="Enter expected price"
                        min="1"
                        value={formData.expectedPrice}
                        onChange={handleChange}
                        required
                    />

                    <p> RefurbBharat retains 15% of the final accepted selling price. Your estimated payout is 80%.</p>
                </div>

                <div className="form-group">
                    <label>Product Description</label>

                    <textarea
                        name="description"
                        placeholder="Describe your product, working condition, accessories, defects, etc."
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group product-image-upload">

                    <label>Product Images *</label>

                    <p className="image-upload-description">
                        Upload at least 5 clear images of your product
                        from different angles.
                    </p>

                    <div className="image-angle-list">
                        <span>1. Front View</span>
                        <span>2. Back View</span>
                        <span>3. Left Side</span>
                        <span>4. Right Side</span>
                        <span>5. microphone close shot </span>
                    </div>

                    <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple
                        onChange={handleImageChange}
                    />

                    <small>
                        Minimum 5 images required. Maximum 10 images.
                    </small>

                    <div className="image-preview-container">

                        {productImages.map((image, index) => (
                            <div className="image-preview" key={`${image.name}-${index}`}>

                                <img
                                    src={URL.createObjectURL(image)}
                                    alt={`Product ${index + 1}`}
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setProductImages((previousImages) =>
                                            previousImages.filter((_, i) => i !== index)
                                        )
                                    }
                                >
                                    ×
                                </button>

                                <span>Image {index + 1}</span>

                            </div>
                        ))}

                    </div>

                    <p className="image-count">
                        {productImages.length}/10 images uploaded
                    </p>

                </div>

                <div className="sell-form-section">

                    <h3>
                    Your Details
                    </h3>

                    <div className="form-row">

                    <div className="form-group">

                        <label>
                        Your Name
                        </label>

                        <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        />

                    </div>


                    <div className="form-group">

                        <label>
                        Phone Number
                        </label>

                        <input
                        type="tel"
                        name="phone"
                        placeholder="Enter phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        />

                    </div>

                    </div>


                    <div className="form-group">

                    <label>
                        Email Address
                    </label>

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    </div>

                </div>
                <button
                    type="submit"
                    className="sell-submit-button"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Submitting..." : "Submit Device for Evaluation"}
                </button>

                </form>

            </div>

            </div>

        </section>
        ) : (
            <section className="sell-login-required">
                <div className="sell-login-card">
                    <h2>Login Required</h2>

                    <p>
                        Please login to your RefurbBharat account
                        before submitting your product for sale.
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate("/login")}
                    >
                        Login to Continue
                    </button>
                </div>
            </section>
        )}
        <Footer/>
        </main>
        
    );
};

export default Sell;