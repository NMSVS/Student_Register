
const express = require("express");
const router = express.Router();

const controller = require("../controllers/registrationController");

router.get("/", controller.getAll);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);
router.get("/search/:studentId", controller.search);

module.exports = router;
