import { Router, type IRouter } from "express";
import healthRouter from "./health";
import dishesRouter from "./dishes";
import pricingRouter from "./pricing";
import bookingsRouter from "./bookings";
import trackingRouter from "./tracking";
import reviewsRouter from "./reviews";
import subscriptionsRouter from "./subscriptions";
import homeRouter from "./home";

const router: IRouter = Router();

router.use(healthRouter);
router.use(dishesRouter);
router.use(pricingRouter);
router.use(bookingsRouter);
router.use(trackingRouter);
router.use(reviewsRouter);
router.use(subscriptionsRouter);
router.use(homeRouter);

export default router;
