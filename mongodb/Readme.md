data sanitization & schema validadtion:

ensure the data is in correct format before storing it in database

----------------------------------------------------------------------------------------

schema example :

----------------------------------------------------------------------------------------

const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  // 1. Reference to another collection (Foreign Key)
  customer: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },

  // 2. String with strict Enum (only these values are allowed)
  status: { 
    type: String, 
    enum: ['PENDING', 'PAID', 'SHIPPED', 'DELIVERED', 'CANCELLED'], 
    default: 'PENDING' 
  },

  // 3. Array of Nested Objects (Cart Items)
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
      name: { type: String, required: true },
      quantity: { type: Number, required: true, min: 1 },
      priceAtPurchase: { type: mongoose.Schema.Types.Decimal128, required: true }
    }  --------   each field type in the obj also need to be defined. -------------
  ],

  // 4. Nested Single Object (Shipping Address)
  shippingAddress: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    pincode: { type: String, required: true },
    isDefault: { type: Boolean, default: false }
  },

  // 5. Simple Array of Strings (Promo codes or tracking tags)
  appliedCoupons: [String],

  // 6. Map (Dynamic key-value pairs for custom gift notes or metadata)
  extraDetails: {
    type: Map,
    of: String
  },

  // 7. Date & Boolean
  isGift: { type: Boolean, default: false },
  estimatedDelivery: { type: Date }

}, { timestamps: true }); // Automatically adds 'createdAt' and 'updatedAt' Date fields

module.exports = mongoose.model('Order', orderSchema);


----------------------------------------------------------------------------------------

Json data example :

----------------------------------------------------------------------------------------

{
  "customer": "65a1b2c3d4e5f67890123456",
  "status": "PAID",
  "items": [
    {
      "productId": "65a1b2c3d4e5f67890123499",
      "name": "Wireless Mechanical Keyboard",
      "quantity": 1,
      "priceAtPurchase": "4500.00"
    },
    {
      "productId": "65a1b2c3d4e5f67890123488",
      "name": "USB-C Braided Cable",
      "quantity": 2,
      "priceAtPurchase": "499.50"
    }
  ],
  "shippingAddress": {
    "street": "Linking Road, Bandra West",
    "city": "Mumbai",
    "pincode": "400050",
    "isDefault": true
  },
  "appliedCoupons": ["WELCOME10", "FREESHIP"],
  "extraDetails": {
    "giftMessage": "Happy Birthday!",
    "deliveryInstructions": "Leave with security"
  },
  "isGift": true,
  "estimatedDelivery": "2026-12-10T18:00:00.000Z"
}