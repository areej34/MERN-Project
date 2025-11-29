// libs/productLibrary.js
const Product = require("../backend/models/Product");

const DLL_PASSWORD = process.env.DLL_PASSWORD || "supersecret";

class ProductLibrary {
  // Internal authentication
  static async authenticate(password) {
    if (password !== DLL_PASSWORD) {
      throw new Error("Unauthorized: Invalid DLL password");
    }
  }

  // Insert a new product
  static async insertProduct(name, description, price, stock, password) {
    await this.authenticate(password);

    // Input validation
    if (!name || !description || price == null || stock == null) {
      throw new Error("All product fields are required");
    }

    const product = new Product({
      name,
      description,
      price,
      stock
    });

    return product.save();
  }

  // Update product
  static async updateProduct(id, name, description, price, stock, password) {
    await this.authenticate(password);

    if (!id) throw new Error("Product ID is required");

    const updated = await Product.findByIdAndUpdate(
      id,
      { name, description, price, stock },
      { new: true }
    );

    if (!updated) throw new Error("Product not found");
    return updated;
  }

  // Delete product
  static async deleteProduct(id, password) {
    await this.authenticate(password);

    if (!id) throw new Error("Product ID is required");

    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) throw new Error("Product not found");

    return deleted;
  }

  // Get single product
  static async getProduct(id, password) {
    await this.authenticate(password);

    if (!id) throw new Error("Product ID is required");

    const product = await Product.findById(id);
    if (!product) throw new Error("Product not found");

    return product;
  }

  // Get all products
  static async getAllProducts(password) {
    await this.authenticate(password);
    return Product.find({});
  }
}

module.exports = ProductLibrary;
