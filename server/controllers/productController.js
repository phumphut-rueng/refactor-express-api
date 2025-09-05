import { ProductService } from '../services/productService.js'
import { ObjectId } from 'mongodb'

export class ProductController {
  constructor() {
    this.productService = new ProductService()
  }

  async getAllProducts(req, res) {
    try {
      const name = req.query.keywords
      const category = req.query.category

      const products = await this.productService.getAllProducts(name, category)

      return res.json({ data: products })
    } catch (error) {
      return res.json({ message: `${error}` })
    }
  }

  async getProductById(req, res) {
    try {
      if (!ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: 'Invalid id format' })
      }
      const product = await this.productService.getProductById(req.params.id)

      return res.json({ data: product })
    } catch (error) {
      return res.json({ message: `${error}` })
    }
  }

  async createProduct(req, res) {
    try {
      const { name, price, image, description, category } = req.body
      const productData = { name, price, image, description, category }

      const result = await this.productService.createProduct(productData)

      return res.json({
        message: `Product Id ${result.insertedId} has been created successfully`,
      })
    } catch (error) {
      return res.json({ message: `${error}` })
    }
  }

  async updateProduct(req, res) {
    try {
      if (!ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: 'Invalid id format' })
      }
      const { name, price, image, description, category } = req.body
      const productData = { name, price, image, description, category }

      await this.productService.updateProduct(req.params.id, productData)

      return res.json({
        message: `Movie record ${req.params.id} has been updated successfully`,
      })
    } catch (error) {
      return res.json({ message: `${error}` })
    }
  }

  async deleteProduct(req, res) {
    try {
      if (!ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: 'Invalid id format' })
      }
      await this.productService.deleteProduct(req.params.id)

      return res.json({
        message: `Movie record ${req.params.id} has been deleted successfully`,
      })
    } catch (error) {
      return res.json({ message: `${error}` })
    }
  }
}
