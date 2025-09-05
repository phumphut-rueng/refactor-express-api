import { ObjectId } from "mongodb";
import { getDB } from "../utils/db.js";

const collectionName = "products";

const ProductRepository = {
  async findAll(query) {
    const db = getDB();
    return await db.collection(collectionName).find(query).limit(10).toArray();
  },

  async findById(id) {
    const db = getDB();
    return await db.collection(collectionName).findOne({ _id: new ObjectId(id) });
  },

  async create(productData) {
    const db = getDB();
    const result = await db.collection(collectionName).insertOne(productData);
    return result.ops[0];
  },

  async update(id, productData) {
    const db = getDB();
    const result = await db.collection(collectionName).findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: productData },
      { returnDocument: "after" }
    );
    return result.value;
  },

  async delete(id) {
    const db = getDB();
    const result = await db.collection(collectionName).deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  },
};

export default ProductRepository;
