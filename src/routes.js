import express from "express";
const router = express.Router();

// Export the router
router.get("/", (req, res) => {
  res.status(401).send({ data: "you dont have access" });
});
export default router;
