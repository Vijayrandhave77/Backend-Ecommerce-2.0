var mongoose = require("mongoose");
const Schema = mongoose.Schema;
var State = new Schema(
  {
    stateid: { type: Number },
    statename: { type: String },
  },
  {
    collection: "state",
  }
);
module.exports = mongoose.model("State", State);
