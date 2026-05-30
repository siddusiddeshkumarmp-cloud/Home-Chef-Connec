import { Router, type IRouter } from "express";
import { GetTrackingStatusParams, GetTrackingStatusResponse } from "@workspace/api-zod";

const router: IRouter = Router();

// Demo tracking data keyed by booking ID
const DEMO_TRACKING: Record<string, object> = {
  "bk-demo-1": {
    bookingId: "bk-demo-1",
    status: "on_the_way",
    cookName: null,
    cookPhoto: null,
    eta: "18 mins",
    latitude: 12.8408,
    longitude: 77.6600,
    cookLatitude: 12.8380,
    cookLongitude: 77.6578,
    timerStartedAt: null,
    updatedAt: new Date().toISOString(),
  },
};

router.get("/tracking/:bookingId", async (req, res): Promise<void> => {
  const params = GetTrackingStatusParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const tracking = DEMO_TRACKING[params.data.bookingId] ?? {
    bookingId: params.data.bookingId,
    status: "pending",
    cookName: null,
    cookPhoto: null,
    eta: null,
    latitude: null,
    longitude: null,
    cookLatitude: null,
    cookLongitude: null,
    timerStartedAt: null,
    updatedAt: new Date().toISOString(),
  };

  res.json(GetTrackingStatusResponse.parse(tracking));
});

export default router;
