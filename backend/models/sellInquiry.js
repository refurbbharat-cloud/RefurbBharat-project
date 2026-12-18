const mongoose = require("mongoose");

const sellInquirySchema = new mongoose.Schema(
    {       
        productType:{
            type:String,
            required:true,
        },
        brand:{
            type:String,
            required:true,
        },
        printerType: {
            type: String,
            default: null
        },
        model:{
            type:String,
            required:true,
        },
        quantity:{
            type:Number,
            required:true,
        },
        condition:{
            type:String,
            required:true,
        },
        expectedPrice:{
            type:Number,
            required:true,
        },
        finalPrice:{
            type:Number,
            default:null,
        },
        gstRate: {
            type: Number,
            required: true,
            default: 18,
            min: 0
        },
        description:{
            type:String,
            required:true,
        },
        images:[{
            type:String,
            required:true,
            validate:{
                validator: function(images){
                    return images.length >= 5;
                },
                message: "At least 5 images are required."
            }
        }],
        name:{
            type:String,
            required:true,
        },
        phone:{
            type:String,
            required:true,
        },
        email:{
            type:String,
            required:true,
        },

        status:{
            type:String,
            enum:["pending", "approved", "rejected"],
            default:"pending"
        },
        emailSent:{
            type:Boolean,
            default:false
        }
    },
    {timestamps:true}
);

const SellRequest = mongoose.model("SellInquiry", sellInquirySchema);
module.exports = SellRequest;