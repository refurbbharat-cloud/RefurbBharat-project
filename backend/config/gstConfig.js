
const gstConfig = {
    
    businessName: "RefurbBharat",

    gstin: process.env.GSTIN || "",

    businessAddress: process.env.BUSINESS_ADDRESS || "",

    state: process.env.BUSINESS_STATE || "Maharashtra",

    stateCode: process.env.BUSINESS_STATE_CODE || "27",

    invoicePrefix: "RB",

    currency: "INR",
};

module.exports = gstConfig;
