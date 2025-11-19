const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    filename: {
      type: String,
      default: "listingimage",
    },
    url: {
      type: String,
      default:
        "https://www.pexels.com/photo/landscape-photography-of-trees-on-shoreline-457882/",
      set: (v) =>
        v === ""
          ? "https://www.pexels.com/photo/landscape-photography-of-trees-on-shoreline-457882/"
          : v,
    },
  },
  price: Number,
  location: String,
  country: String,
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
