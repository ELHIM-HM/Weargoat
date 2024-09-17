const mongoose = require("mongoose");
const Category = require("./categoryModel");
const Collection = require("./collectionModel");
const slug = require("mongoose-slug-updater");
mongoose.plugin(slug);

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: { type: String, slug: ["title", "collections"], unique: true },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    images: {
      white: {
        front: { type: String, required: true },
        back: { type: String, required: true },
      },
      black: {
        front: { type: String, required: true },
        back: { type: String, required: true },
      },
    },
    type: {
      type: String,
      enum: ["sale", "discount", "trend", "new", "null"],
      default: "new",
    },
    discount: {
      value: { type: Number, min: 0 },
    },
    sale: {
      value: { type: Number, min: 0 },
      day: { type: Number, min: 0 },
    },
    sales: {
      type: Number,
      default: 0,
    },
    collections: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    inStock: {
      type: Boolean,
      required: true,
      default: true,
    },
    descriptionMetaAr: {
      type: String,
    },
    descriptionMetaFr: {
      type: String,
    },
    descriptionMetaEn: {
      type: String,
    },
    keywordsMetaAr: {
      type: String,
    },
    keywordsMetaFr: {
      type: String,
    },
    keywordsMetaEn: {
      type: String,
    },
    descriptionAr: {
      type: String,
    },
    descriptionFr: {
      type: String,
    },
    descriptionEn: {
      type: String,
    },
  },
  { timestamps: true }
); // add created at and updated at

productSchema.post("save", async function (doc) {
  await Category.findOneAndUpdate(
    { categoryEn: doc.category }, // Find by category name
    { $inc: { totalProducts: 1 } } // Increment totalProducts
  );

  await Collection.findOneAndUpdate(
    { collectionEn: doc.collections }, // Find by collection name
    { $inc: { totalProducts: 1 } } // Increment totalProducts
  );
});

productSchema.post("remove", async function (doc) {
  await Category.findOneAndUpdate(
    { categoryEn: doc.category }, // Find by category name
    { $inc: { totalProducts: -1 } } // Decrement totalProducts
  );

  await Collection.findOneAndUpdate(
    { collectionEn: doc.collections }, // Find by collection name
    { $inc: { totalProducts: -1 } } // Decrement totalProducts
  );
});

productSchema.index({
  category: 1,
  collections: 1,
  title: 1,
  type: 1,
  slug: 1,
});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
