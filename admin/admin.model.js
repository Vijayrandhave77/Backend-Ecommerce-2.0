var mongoose = require("mongoose");
const Admin = new mongoose.Schema(
  {
    AdminId: { type: String },
    AdminPass: {
      type: String,
    },
    AdminName: { type: String },
    AdminAddress: { type: String },
    AdminContact: { type: Number },
    AdminEmail: { type: String, unique: true },
    AdminPicName: { type: String },
  },
  { collection: "Admin" }
);

module.exports = mongoose.model("Admin", Admin);
