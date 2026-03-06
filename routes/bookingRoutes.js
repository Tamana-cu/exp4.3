import express from "express";
import Redis from "ioredis";

const router = express.Router();

const redis = new Redis(process.env.REDIS_URL);

router.post("/book", async (req, res) => {
  const { seatId } = req.body;

  const isBooked = await redis.get(`seat:${seatId}`);

  if (isBooked) {
    return res.status(400).json({ message: "Seat already booked" });
  }

  await redis.set(`seat:${seatId}`, "booked");

  res.json({ message: "Seat booked successfully" });
});
 
export default router;