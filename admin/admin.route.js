const express = require("express");
const adminRoute = express.Router();

const Admin = require("./admin.model");

const multer = require("multer");


adminRoute.post("/register", (req, res) => {
  var admin = Admin(req.body);
  admin
    .save()
    .then((admin) => {
      if (admin != null) {
        res.json("Register Successfult");
      } else {
        res.json("Register Failed");
      }
    })
    .catch((err) => {
      res.status(400).send("Registration Failed");
    });
});



adminRoute.post("/login", (req, res) => {
  var email = req.body.AdminEmail;
  var pass = req.body.AdminPass;

  Admin.findOne({ AdminEmail: email, AdminPass: pass })
    .then((admin) => {
      res.send(admin);
      res.end();
    })
    .catch((err) => {
      res.send("something went wrong");
      res.end();
    });
});

// get image

adminRoute.get("/getimage/:AdminPicName", (req, res) => {
  res.sendFile(
    "D:/Coching work/Coching Project/backend/vender/venderimages/" +
      req.params.AdminPicName
  );
});

// image save

const st = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "D:/Coching work/Coching Project/backend/vender/venderimages");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage: st });

adminRoute.post("/saveadminimage", upload.single("file"), (req, res) => {
  res.json("Image Saved Successfully");
});

module.exports = adminRoute;
