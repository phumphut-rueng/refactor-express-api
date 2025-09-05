import { ProductRepository } from '../repositories/productRepository.js'

export class ProductService {
  constructor() {
    this.productRepository = new ProductRepository()
  }

  async getAllProducts(name, category) {
    const query = {}

    if (name) {
      query.name = new RegExp(name, 'i')
    }
    if (category) {
      query.category = new RegExp(category, 'i')
    }

    return await this.productRepository.findAll(query)
  }

  async getProductById(id) {
    return await this.productRepository.findById(id)
  }

  async createProduct(productData) {
    const dataWithTimestamp = {
      ...productData,
      created_at: new Date(),
    }

    return await this.productRepository.create(dataWithTimestamp)
  }

  async updateProduct(id, productData) {
    const dataWithTimestamp = {
      ...productData,
      modified_at: new Date(),
    }

    return await this.productRepository.update(id, dataWithTimestamp)
  }

  async deleteProduct(id) {
    return await this.productRepository.delete(id)
  }
}
