const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require("multer");
const upload = multer({ dest: "uploads/" }); // temp storage
const cloudinary = require("../cloudConfig");
const fs = require("fs");

// INDEX + CREATE
router.route("/")
  .get(wrapAsync(listingController.index))
 .post(
  isLoggedIn,
  upload.single("listing[image]"),
  async (req, res, next) => {

    
    console.log("REQ.FILE =>", req.file);

    try {
      if (req.file) {
        const uploadResult = await cloudinary.uploader.upload(req.file.path, {
          folder: "wanderlust_DEV",
        });

        fs.unlinkSync(req.file.path);

        req.body.listing.image = {
          url: uploadResult.secure_url,
          filename: uploadResult.public_id,
        };
      }
      next();
    } catch (err) {
      req.flash("error", "Image upload failed.");
      return res.redirect("/listings/new");
    }
  },
  validateListing,
  wrapAsync(listingController.createListing)
);




// NEW ROUTE
router.get("/new", isLoggedIn, listingController.renderNewForm);

router.route("/:id")
  .get(wrapAsync(listingController.showListing))

  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    async (req, res, next) => {
      try {
        if (req.file) {
          const uploadResult = await cloudinary.uploader.upload(req.file.path, {
            folder: "wanderlust_DEV",
          });

          fs.unlinkSync(req.file.path);

          req.body.listing.image = {
            url: uploadResult.secure_url,
            filename: uploadResult.public_id,
          };
        }
        next();
      } catch (err) {
        req.flash("error", "Image upload failed.");
        return res.redirect(`/listings/${req.params.id}/edit`);
      }
    },
    validateListing,
    wrapAsync(listingController.updateListing)
  )

  .delete(
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.destroyListing)
  );

// EDIT ROUTE
router.get("/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm)
);

module.exports = router;


