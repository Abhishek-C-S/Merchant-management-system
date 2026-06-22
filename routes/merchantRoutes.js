const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  addMerchant,
  getAllMerchants,
  getMerchantById,
   updateMerchant,
  deleteMerchant,
} = require("../controllers/merchantController");

// Create Merchant
router.post("/", protect, addMerchant);

// Get All Merchants
router.get("/", protect, getAllMerchants);

// Get Merchant By ID
router.get("/:id", protect, getMerchantById);

//update

router.patch("/edit/:id", protect, updateMerchant);

// Delete Merchant
router.delete("/:id", protect, deleteMerchant);

module.exports = router;