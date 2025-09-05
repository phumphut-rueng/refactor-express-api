import ProductRepository from "../repositories/productRepository.js";

const ProductService = {
  async getAllProducts(keywords, category) {
    const query = {};
    if (keywords) query.name = { $regex: keywords, $options: "i" };
    if (category) query.category = { $regex: category, $options: "i" };
    return await ProductRepository.findAll(query);
  },

  async getProductById(id) {
    return await ProductRepository.findById(id);
  },

  async createProduct(productData) {
    const timestamp = new Date();
    return await ProductRepository.create({ ...productData, created_at: timestamp, modified_at: timestamp });
  },

  async updateProduct(id, productData) {
    productData.modified_at = new Date();
    return await ProductRepository.update(id, productData);
  },

  async deleteProduct(id) {
    return await ProductRepository.delete(id);
  },
};

export default ProductService;