import ProductService from "../services/productService.js";

const ProductController = {
    async getAllProducts(req, res) {
      try {
        const { keywords, category } = req.query;
        const products = await ProductService.getAllProducts(keywords, category);
        res.json({ data: products });
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    },
  
    async getProductById(req, res) {
      try {
        const product = await ProductService.getProductById(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json({ data: product });
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    },
  
    async createProduct(req, res) {
      try {
        const { name, price, image, description, category } = req.body;
        const product = await ProductService.createProduct({ name, price, image, description, category });
        res.status(201).json({ data: product });
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    },
  
    async updateProduct(req, res) {
      try {
        const { name, price, image, description, category } = req.body;
        const updatedProduct = await ProductService.updateProduct(req.params.id, { name, price, image, description, category });
        if (!updatedProduct) return res.status(404).json({ message: "Product not found" });
        res.json({ data: updatedProduct });
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    },
  
    async deleteProduct(req, res) {
      try {
        const deleted = await ProductService.deleteProduct(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Product not found" });
        res.json({ message: "Product deleted successfully" });
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    },
  };
  
  export default ProductController;