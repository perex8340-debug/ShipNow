const mongoose = require('mongoose');
const { PRODUCT_STATES } = require('../constants');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, trim: true, maxlength: 1000, default: '' },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    status: {
      type: String,
      enum: Object.values(PRODUCT_STATES),
      default: PRODUCT_STATES.AVAILABLE
    }
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.models.Product || mongoose.model('Product', productSchema);
