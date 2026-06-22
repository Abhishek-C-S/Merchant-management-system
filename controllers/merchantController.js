//create
const Merchant = require("../models/Merchant");
const Category = require("../models/Category");

// Add Merchant
const addMerchant = async (req, res) => {
  try {
    const {
      shopName,
      ownerName,
      phoneNumber,
      registrationNumber,
      address,
      category,
    } = req.body;

    // Required field validation
    if (
      !shopName ||
      !ownerName ||
      !phoneNumber ||
      !registrationNumber ||
      !address ||
      !category
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    // Check registration number
    const existingMerchant = await Merchant.findOne({
      registrationNumber,
    });

    if (existingMerchant) {
      return res.status(409).json({
        success: false,
        message: "Registration number already exists.",
      });
    }

    // Check category exists
    const existingCategory = await Category.findById(category);

    if (!existingCategory) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    // Create Merchant
    const merchant = await Merchant.create({
      shopName,
      ownerName,
      phoneNumber,
      registrationNumber,
      address,
      category,
    });

    return res.status(201).json({
      success: true,
      message: "Merchant created successfully.",
      data: merchant,
    });
  } catch (error) {
    console.error("Merchant Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
    });
  }
};



// Get All Merchants
const getAllMerchants = async (req, res) => {
  try {
    const merchants = await Merchant.find()
      .populate("category", "categoryName description")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: merchants.length,
      data: merchants,
    });
  } catch (error) {
    console.error("Get Merchants Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
    });
  }
};

// Get Single Merchant
const getMerchantById = async (req, res) => {
  try {
    const merchant = await Merchant.findById(req.params.id)
      .populate("category", "categoryName description");

    if (!merchant) {
      return res.status(404).json({
        success: false,
        message: "Merchant not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: merchant,
    });

  } catch (error) {
    console.error("Get Merchant Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
    });
  }
};
// Update Merchant
const updateMerchant = async (req, res) => {
    try {
        const merchant = await Merchant.findById(req.params.id);

        if (!merchant) {
            return res.status(404).json({
                success: false,
                message: "Merchant not found.",
            });
        }

        // If category is being updated, verify it exists
        if (req.body.category) {
            const existingCategory = await Category.findById(req.body.category);

            if (!existingCategory) {
                return res.status(404).json({
                    success: false,
                    message: "Category not found.",
                });
            }
        }

        // Prevent duplicate registration number
        if (req.body.registrationNumber) {
            const existingMerchant = await Merchant.findOne({
                registrationNumber: req.body.registrationNumber,
                _id: { $ne: req.params.id },
            });

            if (existingMerchant) {
                return res.status(409).json({
                    success: false,
                    message: "Registration number already exists.",
                });
            }
        }

        const updatedMerchant = await Merchant.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                returnDocument: "after",
                runValidators: true,
            }
        ).populate("category", "categoryName description");

        return res.status(200).json({
            success: true,
            message: "Merchant updated successfully.",
            data: updatedMerchant,
        });

    } catch (error) {
        console.error("Update Merchant Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error.",
        });
    }
};

// Delete Merchant
const deleteMerchant = async (req, res) => {
  try {
    const merchant = await Merchant.findById(req.params.id);

    if (!merchant) {
      return res.status(404).json({
        success: false,
        message: "Merchant not found.",
      });
    }

    await merchant.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Merchant deleted successfully.",
    });

  } catch (error) {
    console.error("Delete Merchant Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
    });
  }
};
module.exports = {
  addMerchant,
   getAllMerchants,
  getMerchantById,
   updateMerchant,
  deleteMerchant,
};