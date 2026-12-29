import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import Product from "./models/Product.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

await mongoose.connect(process.env.BASE_URL);
console.log("DB 연결 성공");

app.post("/products", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    console.log(error.name);
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: "서버 에러가 발생했습니다." });
  }
});

app.get("/products/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "찾으시는 상품이 없습니다." });
    }
    res.status(200).json(product);
  } catch (error) {
    console.log(error.name);
    if (error.name === "CastError") {
      return res.status(400).json({ message: "올바르지 않은 상품 ID입니다." });
    }
    res.status(500).json({ message: "서버 에러가 발생했습니다." });
  }
});

app.delete("/products/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "찾으시는 상품이 없습니다." });
    }
    res.status(204).end();
  } catch (error) {
    console.log(error.name);
    if (error.name === "CastError") {
      return res.status(400).json({ message: "올바르지 않은 상품 ID입니다." });
    }
    res.status(500).json({ message: "서버 에러가 발생했습니다." });
  }
});

app.patch("/products/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!product) {
      return res.status(404).json({ message: "찾으시는 상품이 없습니다." });
    }
    res.status(200).json(product);
  } catch (error) {
    console.log(error.name);
    if (error.name === "CastError") {
      return res
        .status(400)
        .json({ message: "상품 ID 또는 입력값의 형식이 올바르지 않습니다." });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: "서버 에러가 발생했습니다." });
  }
});

app.get("/products", async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    // 검색어의 특수문자를 일반 글자로 취급
    const keyword = String(req.query.keyword || "").replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&",
    );
    const filter = {
      $or: [
        { name: { $regex: keyword } },
        { description: { $regex: keyword } },
      ],
    };
    const products = await Product.find(filter)
      .select("name price createdAt")
      .sort({ createdAt: -1 })
      .skip(offset)
      .limit(limit);
    const totalCount = await Product.countDocuments(filter);
    res.status(200).json({ list: products, totalCount: totalCount });
  } catch (error) {
    console.log(error.name);
    res.status(500).json({ message: "서버 에러가 발생했습니다." });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("서버 접속 성공적으로 완료 했습니다.🫡🫡🫡");
});
