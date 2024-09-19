const Product = require("./../models/productModel");
const cloudinary = require("./../utils/cloudinaryConfig");
const { Readable } = require("stream");

// Helper function to upload an image using buffer
const uploadImage = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { resource_type: "image" },
      (error, result) => {
        if (error) reject(error);
        else resolve(result.secure_url);
      }
    );

    // Convert buffer to readable stream
    const readableStream = new Readable();
    readableStream.push(fileBuffer);
    readableStream.push(null); // End of stream

    // Pipe the readable stream to Cloudinary upload stream
    readableStream.pipe(stream);
  });
};

exports.createProduct = async (req, res) => {
  const {
    title,
    price,
    type,
    collections,
    category,
    inStock,
    saleValue,
    saleDay,
    discountValue,
    descriptionMetaAr,
    descriptionMetaFr,
    descriptionMetaEn,
    keywordsMetaAr,
    keywordsMetaFr,
    keywordsMetaEn,
    descriptionAr,
    descriptionFr,
    descriptionEn,
  } = req.body;

  if (
    !req.files ||
    !req.files.whiteFront ||
    !req.files.whiteBack ||
    !req.files.blackFront ||
    !req.files.blackBack
  ) {
    return res.status(400).json({ error: "All images must be provided." });
  }

  // Upload images in parallel
  const [whiteFrontUrl, whiteBackUrl, blackFrontUrl, blackBackUrl] =
    await Promise.all([
      uploadImage(req.files.whiteFront[0].buffer),
      uploadImage(req.files.whiteBack[0].buffer),
      uploadImage(req.files.blackFront[0].buffer),
      uploadImage(req.files.blackBack[0].buffer),
    ]);

  const newProduct = new Product({
    title,
    price,
    images: {
      white: {
        front: whiteFrontUrl,
        back: whiteBackUrl,
      },
      black: {
        front: blackFrontUrl,
        back: blackBackUrl,
      },
    },
    type,
    collections,
    inStock,
    category,
    sale: type === "sale" ? { value: saleValue, day: saleDay } : undefined,
    discount: type === "discount" ? { value: discountValue } : undefined,
    descriptionMetaAr,
    descriptionMetaFr,
    descriptionMetaEn,
    keywordsMetaAr,
    keywordsMetaFr,
    keywordsMetaEn,
    descriptionAr,
    descriptionFr,
    descriptionEn,
  });

  await newProduct.save();
  res.status(201).json(newProduct);
};

exports.updateProduct = async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  const product = await Product.findById(id);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  console.log("receved update : ", updates);

  if (updates.type) {
    if (
      product.type === "new" ||
      product.type === "trend" ||
      product.type === "null"
    ) {
      if (updates.type === "sale") {
        // From new to sale
        updates.sale = { value: updates.saleValue || 0, day: updates.saleDay };
      } else if (updates.type === "discount") {
        // From new to discount
        updates.discount = { value: updates.discountValue || 0 };
      }
    } else if (product.type === "sale" && updates.type === "discount") {
      // From sale to discount
      updates.discount = { value: updates.discountValue || 0 };
      updates.$unset = { sale: "" }; // Remove sale object
    } else if (product.type === "discount" && updates.type === "sale") {
      // From discount to sale
      updates.sale = { value: updates.saleValue || 0, day: saleDay };
      updates.$unset = { discount: "" }; // Remove discount object
    } else if (
      (product.type === "sale" || product.type === "discount") &&
      ["new", "trend", "null"].includes(updates.type)
    ) {
      // From sale/discount to new/trend/null
      updates.$unset =
        product.type === "sale" ? { sale: "" } : { discount: "" };
    } else if (
      ["new", "trend", "null"].includes(product.type) &&
      ["new", "trend", "null"].includes(updates.type)
    ) {
      // From new/trend/null to new/trend/null - just update the type
      // No sale or discount field is involved, just a type change
      updates.$unset = { sale: "", discount: "" }; // Ensure no leftover sale/discount objects
    } else if (updates.type === "sale") {
      updates.sale = { value: updates.saleValue || 0, day: updates.saleDay };
    } else if (updates.type === "discount") {
      updates.discount = { value: updates.discountValue || 0 };
    }
  }

  // Check and update images if provided
  if (req.files) {
    const imageUpdates = {};

    if (req.files.whiteFront) {
      const whiteFrontUrl = await uploadImage(req.files.whiteFront[0].buffer);
      imageUpdates["images.white.front"] = whiteFrontUrl;
    }
    if (req.files.whiteBack) {
      const whiteBackUrl = await uploadImage(req.files.whiteBack[0].buffer);
      imageUpdates["images.white.back"] = whiteBackUrl;
    }
    if (req.files.blackFront) {
      const blackFrontUrl = await uploadImage(req.files.blackFront[0].buffer);
      imageUpdates["images.black.front"] = blackFrontUrl;
    }
    if (req.files.blackBack) {
      const blackBackUrl = await uploadImage(req.files.blackBack[0].buffer);
      imageUpdates["images.black.back"] = blackBackUrl;
    }

    // Merge image updates with other updates
    Object.assign(updates, imageUpdates);
  }

  // Update the product with the new fields
  const updatedProduct = await Product.findByIdAndUpdate(id, updates, {
    new: true,
  });

  res.status(200).json({
    message: "Product updated successfully",
  });
};

exports.getAllProduct = async (req, res) => {
  const {
    page = 1,
    limit = 10,
    category,
    collections,
    inStock,
    sortBy,
    type,
    selection,
  } = req.query;

  const query = {};

  if (category) query.category = category;
  if (collections) query.collections = collections;
  if (type) query.type = type;
  if (inStock) query.inStock = inStock;
  const sort = sortBy ? { [sortBy]: 1 } : { createdAt: -1 };

  let products = [];

  if (selection) {
    const parsedSelection = JSON.parse(selection);

    for (const { type: typ, count } of parsedSelection) {
      const selectedProducts = await Product.aggregate([
        { $match: { ...query, type: typ } },
        { $sample: { size: parseInt(count) } },
      ]);

      products = [...products, ...selectedProducts];
    }
  } else {
    if (!category && !collections && !type) {
      products = await Product.aggregate([
        { $match: query },
        { $sample: { size: parseInt(limit) + (page - 1) * limit } },
        { $skip: (page - 1) * limit },
        { $limit: parseInt(limit) },
      ]);
    } else {
      products = await Product.find(query)
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(parseInt(limit));
    }
  }

  const totalProducts = await Product.countDocuments(query);

  res.status(200).json({
    totalProducts,
    totalPages: Math.ceil(totalProducts / limit),
    currentPage: parseInt(page),
    products,
  });
};

exports.getProductBySlug = async (req, res) => {
  const slug = req.params.id;
  const product = await Product.findOne({ slug: slug });

  if (!product) {
    return res.status(404).json({ error: "product not found" });
  }
  res.status(200).json(product);
};

exports.deleteProduct = async (req, res) => {
  const { id } = req.params;

  const product = await Product.findByIdAndDelete(id);

  if (!product) {
    return res.status(404).json({ error: "product not found" });
  }

  res.status(200).json({ message: "product deleted successfully" });
};

exports.searchProducts = async (req, res) => {
  const { query, limit = 10, page = 1 } = req.query;

  const regex = new RegExp(`^${query}`, "i");
  const queryObj = {
    $or: [
      { category: regex },
      { collections: regex },
      { title: regex },
      { type: regex },
    ],
  };

  // const sortBy =
  //   sortType === "sales"
  //     ? { sales: sortValue === 'desc' ? -1 : 1 } // -1 for descending, 1 for ascending
  //     : { createdAt: sortValue === 'desc' ? -1 : 1 };

  // console.log('sortBy : ',sortBy)
  const products = await Product.find(queryObj)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  const totalProducts = await Product.countDocuments(queryObj);

  res.status(200).json({
    totalPages: Math.ceil(totalProducts / limit),
    totalProducts: totalProducts,
    products,
  });
};

exports.updatePrices = async (req, res) => {
  const { price, category, collections } = req.body;

  let filter = {};
  if (category) {
    filter.category = category;
  }

  if (collections) {
    filter.collections = collections;
  }

  const result = await Product.updateMany(filter, { $set: { price: price } });

  res.sendStatus(200);
};

exports.updateTypeToSale = async (req, res) => {
  const result = await Product.updateMany(
    {}, // Empty filter to match all documents
    [
      {
        $set: {
          type: "sale",
          sale: { value: 51 }, // Copies the price to sale.value
        },
      },
    ]
  );

  res.sendStatus(200);
};

exports.updateAllSaleDays = async (req, res) => {
  const { dayValue } = req.body;

  // Update all products by setting the sale.day to the received value
  const result = await Product.updateMany(
    { sale: { $exists: true } }, // Match products with sale field
    { $set: { "sale.day": dayValue } }, // Set or update the sale.day field
    { upsert: true } // If the field doesn't exist, create it
  );

  res.sendStatus(200);
};

exports.updateSaleOrDiscountType = async (req, res) => {
  const { newType, updateType, collections } = req.body;

  const validTypes = ["null", "trend", "new"];
  if (!validTypes.includes(newType)) {
    return res
      .status(400)
      .json({ error: "Invalid type. Must be 'null', 'trend', or 'new'." });
  }

  // Ensure updateType is either 'sale' or 'discount'
  // if (!["sale", "discount"].includes(updateType)) {
  //   return res
  //     .status(400)
  //     .json({ error: "Invalid update type. Must be 'sale' or 'discount'." });
  // }

  // Set the conditions based on the updateType ('sale' or 'discount')
  const updateCondition = {
    type: updateType,
  };

  if (collections !== "all") {
    updateCondition.collections = collections;
  }

  const unsetField = updateType === "sale" ? { sale: "" } : { discount: "" };

  const result = await Product.updateMany(
    updateCondition, // Match products with either 'sale' or 'discount' type
    {
      $set: { type: newType }, // Set the new type (null, trend, or new)
      $unset: unsetField, // Remove either the sale or discount field
    }
  );

  res.status(200).json({
    message: `Products with type '${updateType}' updated to '${newType}' successfully`,
    modifiedCount: result.nModified,
  });
};
