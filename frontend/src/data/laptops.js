// import dell3490Image from "/products/laptops/dell_lattitude_3490.png";
// import dell5410Image from "/products/laptops/dell_inspiron_14_5410.png";
// import macbookAirImage from "/products/laptops/macbook_air_I5.png";
// import Hpnotebook347g7 from "/products/laptops/Hp_notebook_348_g7.png";
// import dellPrecision5520Image from "/products/laptops/dell_precision_5520.png";
// import dell5440Image from "/products/laptops/dell_latitude_5440.png";

// import Dell34001 from "/products/laptops/dell_lattitude_3400/1.png";



const laptop =[
        {
            id: "dell-latitude-3400",
            name: "Dell Latitude 3400 ",
            brand: "Dell",
            category: "laptops",
            
            refurbishedPrice: 45000,
            refurbishedOriginalPrice: 54399,

            newPrice: 49999,
            newOriginalPrice: 54999,

            rating: 4,
            reviews: 5,
            condition: "Available",
            gstRate: 18,
            specifications : {
                ram: "8 GB DDR4",
                processor: "Intel Core i5-8th Generation",
                graphics: "NVIDIA",
                storage: "256GB SSD",
                memory: "8GB",
                display: "14 Inch",
                dimensions: "330mm x 238mm x 19mm",
                weight: "1.75Kg",
            },
            benefits: [
                "2 GB NVIDIA Graphics",
                "6 Months Warranty",
                "100% Tested & Certified",
                "Free Shipping",
                "Battery Health Checked"
            ],
            images: [
                "/products/laptops/dell_lattitude_3400/1.png",
                "/products/laptops/dell_lattitude_3400/2.png",
                "/products/laptops/dell_lattitude_3400/3.png",
                "/products/laptops/dell_lattitude_3400/4.png"
            ]
        },
        {
            id: "dell-latitude-3420",
            name: "Dell Latitude 3420",
            brand: "Dell",
            category: "laptops",
            sku: "DL3420-I5-8-256",
            condition: "Available",
            rating: 4,
            reviews: 5,
            price: 27999,
            originalPrice: 44999,
            warranty: "6 Months",
            gstRate: 18,
            specifications: {
                processor: "Intel Core i5-1135G7 (11th Gen)",
                ram: "8GB DDR4",
                storage: "256GB NVMe SSD",
                display: "14 Inch FHD",
                graphics: "Intel Iris Xe Graphics",
                dimensions: "326mm x 226mm x 17.6mm",
                weight: "1.52Kg"
            },
            images: [
                "/products/laptops/dell_latitude_3420/1.png",
                "/products/laptops/dell_latitude_3420/2.png",
                "/products/laptops/dell_latitude_3420/3.png",
                "/products/laptops/dell_latitude_3420/4.png"
            ],
            benefits: [
                "100% Tested & Certified",
                "Genuine Charger Included",
                "Battery Health Checked",
                "Free Shipping"
            ]
        },
        {
            id: "dell-latitude-5290",
            name: "Dell Latitude 5290",
            brand: "Dell",
            category: "laptops",
            sku: "DL5290-I5-8-256",
            condition: "Available",
            rating: 4,
            reviews: 5,
            price: 19999,
            originalPrice: 34999,
            warranty: "6 Months",
            gstRate: 18,
            specifications: {
                processor: "Intel Core i5-8350U (8th Gen)",
                ram: "8GB DDR4",
                storage: "256GB NVMe SSD",
                display: "12.5 Inch HD",
                graphics: "Intel UHD Graphics 620",
                dimensions: "305.1mm x 211.3mm x 21.4mm",
                weight: "1.36Kg"
            },
            images: [
                "/products/laptops/dell_lattitude_5290/1.png",
                "/products/laptops/dell_lattitude_5290/2.png",
                "/products/laptops/dell_lattitude_5290/3.jpeg",
                "/products/laptops/dell_lattitude_5290/4.jpeg"
            ],
            benefits: [
                "100% Tested & Certified",
                "Genuine Charger Included",
                "Battery Health Checked",
                "Free Shipping"
            ]
        },
        {
            id: "dell-latitude-3490",
            name: "Dell Latitude 3490 ",
            brand: "Dell",
            category: "laptops",
            price: 18999,
            originalPrice: 29999,
            rating: 4,
            reviews: 5,
            condition: "Available",
            gstRate: 18,

            specifications: {
                ram: "8 GB DDR4",
                processor: "Intel Core i5-8th Generation",
                graphics: "Intel UHD Graphics 620",
                storage: "256GB SSD",
                memory: "8GB",
                display: "14 Inch",
                dimensions: "339.6mm x 235mm x 20.3mm",
                weight: "1.76Kg",
            },

            benefits: [
                "Intel UHD Graphics 620",
                "6 Months Warranty",
                "100% Tested & Certified",
                "Free Shipping",
                "Battery Health Checked"
            ],

            images: [
                "/products/laptops/dell_lattitude_3490/1.png",
                "/products/laptops/dell_lattitude_3490/2.png",
                "/products/laptops/dell_lattitude_3490/3.png",
                "/products/laptops/dell_lattitude_3490/4.png"
            ]
        },
        {
            id: "dell-latitude-5440",
            name: "Dell Latitude 5440 ",
            brand: "Dell",
            category: "laptops",
            price: 0, // add your actual selling price
            originalPrice: 0, // add original price if available
            rating: 4,
            reviews: 5,
            condition: "Available",
            gstRate: 18,
            specifications: {
                ram: "16 GB DDR4",
                processor: "Intel Core i5-13th Generation",
                graphics: "Intel Iris Xe Graphics",
                storage: "512 GB SSD",
                memory: "16GB",
                display: "14 Inch FHD",
                dimensions: "321.4mm x 212mm x 19.1mm",
                weight: "1.39Kg"
            },

            benefits: [
                "Intel Iris Xe Graphics",
                "6 Months Warranty",
                "100% Tested & Certified",
                "Free Shipping",
                "Battery Health Checked"
            ],

            images: [
                "/products/laptops/dell_lattitude_5440/1.png",
                "/products/laptops/dell_lattitude_5440/2.png",
                "/products/laptops/dell_lattitude_5440/3.png",
                "/products/laptops/dell_lattitude_5440/4.png"
            ]
        },
        {
            id: "dell-inspiron-14-5410",
            name: "Dell Inspiron 14 5410 ",
            brand: "Dell",
            category: "laptops",
            price: 29999,
            originalPrice: 39999,
            rating: 4,
            reviews: 5,
            condition: "Available",
            gstRate: 18,
            specifications: {
                ram: "8 GB DDR4",
                processor: "Intel Core i5-11th Generation",
                graphics: "Intel Iris Xe Graphics",
                storage: "512 GB SSD",
                memory: "8GB",
                display: "14 Inch FHD",
                dimensions: "321.27mm x 212.68mm x 17.99mm",
                weight: "1.44Kg"
            },

            benefits: [
                "Intel Iris Xe Graphics",
                "6 Months Warranty",
                "100% Tested & Certified",
                "Free Shipping",
                "Battery Health Checked"
            ],

            images: [
                "/products/laptops/dell_inspiron_14_5410/1.png",
                "/products/laptops/dell_inspiron_14_5410/2.png",
                "/products/laptops/dell_inspiron_14_5410/3.png",
                "/products/laptops/dell_inspiron_14_5410/4.png"
            ]
        },
        {
            id: "dell-precision-5520",
            name: "Dell Precision 5520 ",
            brand: "Dell",
            category: "laptops",
            price: 0, // add your actual selling price
            originalPrice: 0, // add original price if available
            rating: 4,
            reviews: 5,
            condition: "Available",
            gstRate: 18,
            specifications: {
                ram: "16 GB DDR4",
                processor: "Intel Core i7-7th Generation",
                graphics: "NVIDIA Quadro M1200 4 GB",
                storage: "256 GB SSD",
                memory: "16GB",
                display: "15.6 Inch Touchscreen",
                dimensions: "357mm x 235mm x 11.48mm",
                weight: "1.78Kg"
            },

            benefits: [
                "NVIDIA Quadro M1200 4 GB Graphics",
                "6 Months Warranty",
                "100% Tested & Certified",
                "Free Shipping",
                "Battery Health Checked"
            ],

            images: [
                "/products/laptops/dell_precision_5520/1.png",
                "/products/laptops/dell_precision_5520/2.png",
                "/products/laptops/dell_precision_5520/3.png",
                "/products/laptops/dell_precision_5520/4.png"
            ]
        },
        {
            id: "apple-macbook-air-2020",
            name: "Apple MacBook Air I5",
            brand: "Apple",
            category: "laptops",
            price: 18500,
            originalPrice: 29999,
            rating: 4,
            reviews: 5,
            condition: "Available",
            gstRate: 18,
            specifications: {
                ram: "8 GB LPDDR4X",
                processor: "Intel Core i5",
                graphics: "Intel Iris Plus Graphics",
                storage: "256 GB SSD",
                memory: "8GB",
                display: "13.3 Inch Retina",
                dimensions: "304.1mm x 212.4mm x 16.1mm",
                weight: "1.29Kg"
            },

            benefits: [
                "Intel Iris Plus Graphics",
                "6 Months Warranty",
                "100% Tested & Certified",
                "Free Shipping",
                "Battery Health Checked"
            ],

            images: [
                "/products/laptops/apple_macbook_air_2020/1.png",
                "/products/laptops/apple_macbook_air_2020/2.png",
                "/products/laptops/apple_macbook_air_2020/3.png",
                "/products/laptops/apple_macbook_air_2020/4.png"
            ]
        },
        {
            id: "hp-348-g7",
            name: "HP 348 G7 ",
            brand: "HP",
            category: "laptops",
            price: 0, // add your actual selling price
            originalPrice: 0, // add original price if available
            rating: 4,
            reviews: 5,
            condition: "Available",
            gstRate: 18,
            specifications: {
                ram: "8 GB DDR4",
                processor: "Intel Core i5-10th Generation",
                graphics: "Intel UHD Graphics",
                storage: "256 GB SSD",
                memory: "8GB",
                display: "14 Inch HD",
                dimensions: "324.2mm x 237.7mm x 19.9mm",
                weight: "1.5Kg"
            },

            benefits: [
                "Intel UHD Graphics",
                "6 Months Warranty",
                "100% Tested & Certified",
                "Free Shipping",
                "Battery Health Checked"
            ],

            images: [
                "/products/laptops/hp_348_g7/1.png",
                "/products/laptops/hp_348_g7/2.png",
                "/products/laptops/hp_348_g7/3.png",
                "/products/laptops/hp_348_g7/4.png"
            ]
        }, 
        {
            id: "lenovo-thinkbook-14-iil",
            name: "Lenovo ThinkBook 14 IIL",
            brand: "Lenovo",
            category: "laptops",

            price: 19999,
            originalPrice: 45999,

            rating: 4,
            reviews: 5,

            condition: "Available",
            gstRate: 18,
            specifications: {
                ram: "4 GB DDR4",
                processor: "Intel Core i3-1005G1 10th Generation",
                graphics: "Intel UHD Graphics",
                storage: "1 TB HDD",
                memory: "4GB",
                display: "14 Inch Full HD",
                dimensions: "323 x 218 x 17.9 mm",
                weight: "1.5 Kg"
            },

            benefits: [
                "Intel UHD Graphics",
                "6 Months Warranty",
                "100% Tested & Certified",
                "Free Shipping",
                "Battery Health Checked"
            ],

            images: [
                "/products/laptops/lenovo_thinkbook_14/1.png",
                "/products/laptops/lenovo_thinkbook_14/2.png",
                "/products/laptops/lenovo_thinkbook_14/3.png",
            ]
        },
        {
            id: "dell-latitude-3500",
            name: "Dell Latitude 3500",
            brand: "Dell",
            category: "laptops",
            price: 18999,
            originalPrice: 42999,
            rating: 4,
            reviews: 5,
            condition: "Available",
            gstRate: 18,
            specifications: {
                ram: "8 GB DDR4",
                processor: "Intel Core i5-8th Generation",
                graphics: "Intel UHD Graphics 620",
                storage: "256 GB SSD",
                memory: "8GB",
                display: "15.6 Inch Full HD",
                dimensions: "377.6mm x 255.3mm x 22.0mm",
                weight: "1.98 Kg",
                keyboard: "Full Size Numerical Keyboard"
            },

            benefits: [
                "Intel UHD Graphics 620",
                "6 Months Warranty",
                "100% Tested & Certified",
                "Free Shipping",
                "Battery Health Checked",
                "Full Size Numerical Keyboard"
            ],

            images: [
                "/products/laptops/dell_latitude_3500/1.png",
                "/products/laptops/dell_latitude_3500/2.png",
                "/products/laptops/dell_latitude_3500/3.jpg",
                "/products/laptops/dell_latitude_3500/4.jpg"
            ]
            }
]

export default laptop;