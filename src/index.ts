import "dotenv/config";
import express from "express";
import cors from "cors";
import { productsRouter } from "./routes/products.js";
import { authRouter } from "./routes/auth.js";
import { storesRouter } from "./routes/stores.js";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "clothing-api" });
});

app.use("/auth", authRouter);
app.use("/stores", storesRouter);
app.use("/products", productsRouter);

app.listen(PORT, () => {
  console.log(`API одежды: http://localhost:${PORT}`);
  console.log(`  /auth /stores /products`);
});
