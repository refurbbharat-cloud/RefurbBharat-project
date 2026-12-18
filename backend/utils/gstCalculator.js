
const gstConfig = require("../config/gstConfig");

const calculateGST = (products, customerState) => {
    let subtotal = 0;
    let totalGST = 0;

    const processedProducts = products.map((product) => {
        const price = Number(product.price);
        const quantity = Number(product.quantity);
        const gstRate = Number(product.gstRate);

        if (
            !Number.isFinite(price) ||
            price <= 0 ||
            !Number.isInteger(quantity) ||
            quantity < 1 ||
            !Number.isFinite(gstRate) ||
            gstRate < 0
        ) {
            throw new Error("Invalid product price, quantity or GST rate.");
        }

        const taxableAmount = Number(
            (price * quantity).toFixed(2)
        );

        const gstAmount = Number(
            (taxableAmount * gstRate / 100).toFixed(2)
        );

        subtotal += taxableAmount;
        totalGST += gstAmount;

        return {
            ...product,
            price,
            quantity,
            gstRate,
            taxableAmount,
            gstAmount
        };
    });

    subtotal = Number(subtotal.toFixed(2));
    totalGST = Number(totalGST.toFixed(2));

    // Compare customer state with business state
    const isInterState =
        String(customerState).trim().toLowerCase() !==
        String(gstConfig.state).trim().toLowerCase();

    const cgstAmount = isInterState
        ? 0
        : Number((totalGST / 2).toFixed(2));

    const sgstAmount = isInterState
        ? 0
        : Number((totalGST - cgstAmount).toFixed(2));

    const igstAmount = isInterState ? totalGST : 0;

    const totalAmount = Number(
        (subtotal + totalGST).toFixed(2)
    );

    return {
        products: processedProducts,
        subtotal,
        totalGST,
        gstType: totalGST === 0
            ? "NONE"
            : isInterState
                ? "IGST"
                : "CGST_SGST",
        cgstAmount,
        sgstAmount,
        igstAmount,
        totalAmount
    };
};

module.exports = calculateGST;
