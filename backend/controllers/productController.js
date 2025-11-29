const ProductLibrary = require("../../libs/productLibrary");

const DLL_PASSWORD = process.env.DLL_PASSWORD;

// Admin-only product CRUD
exports.insertProduct = async (req, res) => {
  try {
    const { name, description, price, stock } = req.body;
    const product = await ProductLibrary.insertProduct(name, description, price, stock, DLL_PASSWORD);
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, stock } = req.body;
    const product = await ProductLibrary.updateProduct(id, name, description, price, stock, DLL_PASSWORD);
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    await ProductLibrary.deleteProduct(id, DLL_PASSWORD);
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await ProductLibrary.getProduct(id, DLL_PASSWORD);
    res.json(product);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const products = await ProductLibrary.getAllProducts(DLL_PASSWORD);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
