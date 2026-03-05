import redisClient from "../redisClient.js";
import { v4 as uuidv4 } from "uuid";

const TOTAL_SEATS = 10;
const LOCK_EXPIRY = 10; // seconds

// Initialize seats
export const initializeSeats = async (req, res) => {
  for (let i = 1; i <= TOTAL_SEATS; i++) {
    await redisClient.set(`seat:${i}`, "available");
  }
  res.json({ message: "Seats initialized" });
};

// View all seats
export const getSeats = async (req, res) => {
  const seats = [];
  for (let i = 1; i <= TOTAL_SEATS; i++) {
    const status = await redisClient.get(`seat:${i}`);
    seats.push({ seat: i, status });
  }
  res.json(seats);
};

// Book seat with locking
export const bookSeat = async (req, res) => {
  const { seatNumber } = req.body;
  const userId = uuidv4();
  const lockKey = `lock:seat:${seatNumber}`;

  // Try acquiring lock
  const lock = await redisClient.set(
    lockKey,
    userId,
    { NX: true, EX: LOCK_EXPIRY }
  );

  if (!lock) {
    return res.status(409).json({
      message: "Seat is being booked by another user"
    });
  }

  try {
    const seatStatus = await redisClient.get(`seat:${seatNumber}`);

    if (seatStatus === "booked") {
      return res.status(400).json({ message: "Seat already booked" });
    }

    // Simulate booking delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    await redisClient.set(`seat:${seatNumber}`, "booked");

    res.json({
      message: "Seat booked successfully",
      seatNumber
    });
  } finally {
    const currentLockOwner = await redisClient.get(lockKey);
    if (currentLockOwner === userId) {
      await redisClient.del(lockKey);
    }
  }
};