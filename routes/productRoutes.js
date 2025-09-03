import express from "express";
import { createProduct, getProducts, updateProduct, deleteProduct} from "../controllers/productController.js";

const router = express.Router();

//ดึงสินค้าทั้งหมด
router.get("/",getProducts);
//เพิ่มสินค้า
router.post("/",createProduct);
//แก้ไข
router.put("/:id", updateProduct);
//ลบ
router.delete("/:id", deleteProduct);

export default router;