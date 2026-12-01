import express from "express";
const router = express.Router();
import authRoute from "../modules/auth/auth.routes";
import eventRoute from "../modules/event/event.routes";
import bookingRoute from "../modules/booking/booking.routes";

const appRoutes = [
  {
    path: "/auth",
    route: authRoute,
  },
  {
    path: "/events",
    route: eventRoute,
  },
  {
    path: "/bookings",
    route: bookingRoute,
  },
];

appRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
