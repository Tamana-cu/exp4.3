import express from "express";
import bookingRoutes from "./routes/bookingRoutes.js";

const app = express();
app.use(express.json());

app.use("/api", bookingRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});