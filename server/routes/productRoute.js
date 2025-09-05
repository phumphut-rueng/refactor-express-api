import express from "express"
import { ProductController } from "../controllers/productController.js"
import { ProductValidation } from "../middlewares/productValidation.js"

const router = express.Router()
const productController = new ProductController()

router.get("/", (req, res) => productController.getAllProducts(req, res))
router.get("/:id", (req, res) => productController.getProductById(req, res))
router.post("/", ProductValidation.validateProduct, (req, res) => productController.createProduct(req, res))
router.put("/:id", ProductValidation.validateProduct, (req, res) => productController.updateProduct(req, res))
router.delete("/:id", (req, res) => productController.deleteProduct(req, res))

export default router
