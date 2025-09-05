import { db } from "../utils/db.js"
import { ObjectId } from "mongodb"

export class ProductRepository {
  constructor() {
    this.collection = db.collection("products")
  }

  async findAll(query = {}) {
    return await this.collection.find(query).limit(10).toArray()
  }

  async findById(id) {
    const objectId = new ObjectId(id)
    return await this.collection.findOne({ _id: objectId })
  }

  async create(productData) {
    return await this.collection.insertOne(productData)
  }

  async update(id, productData) {
    const objectId = new ObjectId(id)
    return await this.collection.updateOne({ _id: objectId }, { $set: productData })
  }

  async delete(id) {
    const objectId = new ObjectId(id)
    return await this.collection.deleteOne({ _id: objectId })
  }
}
