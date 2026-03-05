import express from "express";
import {
  initializeSeats,
  bookSeat,
  getSeats
} from "../controllers/bookingController.js";

const router = express.Router();

router.post("/init", initializeSeats);
router.post("/book", bookSeat);
router.get("/seats", getSeats);

export default router;