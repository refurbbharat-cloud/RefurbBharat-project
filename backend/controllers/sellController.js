const SellRequest = require("../models/sellInquiry");
const cloudinary = require("../config/cloudinary");
const transporter = require("./nodemailer");

console.log("Cloudinary loaded:", !!cloudinary);
console.log("Uploader available:", !!cloudinary?.uploader);


const sellProduct = async (req, res) => {

    console.log("BODY:", req.body);
    console.log("FILES:", req.files);
    try {
        const {
            productType,
            brand,
            printerType,
            model,
            quantity,
            condition,
            expectedPrice,
            description,
            name,
            phone,
            email
        } = req.body;

        const images = req.files;

        if (
            !productType ||
            !brand || 
            !model || 
            !condition || 
            !expectedPrice || 
            !description || 
            !name || 
            !phone || 
            !email) 
            {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        const price = Number(expectedPrice);

        if (!Number.isFinite(price) || price <=0 ) {
            return res.status(400).json({
                success: false,
                message: "Expected price must be a positive number."
            }); 
        } 

        if (!images || images.length < 5) {
            return res.status(400).json({
                success: false,
                message: "At least 5 images are required."
            });
        }

        const imageUrls = [];

        for (const image of images) {
                const result = await new Promise ((resolve, reject) => {
                    const stream = cloudinary.uploader.upload_stream(
                        { folder: "sell_images" },
                        (error, result) => {
                            if (error) {
                                reject(error);
                            } else {
                                resolve(result);
                            }
                        }
                    );
                    stream.end(image.buffer);
                })
            imageUrls.push(result.secure_url);
        }

        const newSellRequest = new SellRequest({
            productType,
            brand,
            printerType: printerType || null,
            model,  
            quantity,
            condition,
            expectedPrice: price,
            finalPrice: null,
            description,
            name,
            phone,
            email,
            images: imageUrls,
            status: "pending",
            emailSent: false
        });
        const savedSellRequest = await newSellRequest.save();
        console.log("email:", email);

        if(savedSellRequest) {
            const mailOptions = {
                from: process.env.SENDER_EMAIL,
                to: email,
                subject: "Sell Request Received",
                text: `Dear ${name},\n\nThank you for submitting your sell request for the ${brand} ${model}. We have received your request and will review it shortly. We will contact you with further details.\n\nBest regards,\nRefurb Team`
            };
            
            try{
                await transporter.sendMail(mailOptions);
                console.log("Email sent successfully.");
            }
            catch(error) {
                console.error("Error occurred while sending email:", error);
            }
        }

        return res.status(201).json({
            success: true,
            message: "Sell request submitted successfully.",
            data: savedSellRequest
        });
    }
    catch(error) {
        console.error("Error occurred while processing sell request:", error);
        
        return res.status(500).json(
            {   
                success: false,
                message: "something went wrong while processing your request"
            });
    }
}



const getApprovedProducts = async (req, res) => {
    try {
        const products = await SellRequest.find({
            status: "approved"
        });

        return res.status(200).json({
            success: true,
            count: products.length,
            data: products
        });

    } catch (error) {
        console.error("Error fetching approved products:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch approved products."
        });
    }
}



const buySellerProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await SellRequest.findOne({
            _id: id,
            status: "approved"
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Approved product not found"
            });
        }

        const sellingPrice = Number(
            product.finalPrice ?? product.expectedPrice
        );

        if (!Number.isFinite(sellingPrice) || sellingPrice <= 0) {
            return res.status(400).json({
                success: false,
                message: "Product selling price is invalid"
            });
        }

        const commissionRate = 15;

        const commissionAmount = Number(
            (sellingPrice * commissionRate / 100).toFixed(2)
        );
        
        const sellerAmount = Number(
            (sellingPrice - commissionAmount).toFixed(2)
        );
        // console.log(commissionAmount,sellerAmount)
        return res.status(200).json({
            success: true,
            message: "Product is available for purchase",
            data: {
                id: product._id,
                brand: product.brand,
                model: product.model,
                productType: product.productType,
                condition: product.condition,
                price: sellingPrice,    
                gstRate: product.gstRate,
                images: product.images,
                commissionRate,
                commissionAmount,
                sellerAmount
            }
        });

    } catch (error) {
        console.error("Buy seller product error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to process purchase"
        });
    }
};



const getApprovedProductById = async (req, res) => {
    try {
        const product = await SellRequest.findOne({
            _id: req.params.id,
            status:"approved"
        });

        if(!product) {
            return res.status(404).json({
                success:false,
                message:"Product not found"
            });
        }
        
        return res.status(200).json({
            success:true,
            data:product
        });
    }
    catch(error) 
    {
        console.error("Error fetching product:", error);

        return res.status(500).json({
            success:false,
            message:"Unable to fetch product"
        });
    }
};

module.exports = {
    sellProduct,
    getApprovedProducts,
    getApprovedProductById,
    buySellerProduct,
}