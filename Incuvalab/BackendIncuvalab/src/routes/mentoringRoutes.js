const express = require("express");
const authMiddleware = require("../middleware/auth");
const mentoringController = require("../controllers/mentoringController");

const router = express.Router();

router.post("/mentoring", authMiddleware, mentoringController.createSelection);
router.get("/mentoring", authMiddleware, mentoringController.listSelections);
router.delete(
  "/mentoring/:id",
  authMiddleware,
  mentoringController.removeSelection
);

module.exports = router;
