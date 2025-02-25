const express = require("express");
const venderRoute = express.Router();
const bodyparser = require("body-parser");
const Vender = require("./vender.model");
const fs = require("fs");
const multer = require("multer");

// vender registration code

venderRoute.post("/register", (req, res) => {
  var vender = Vender(req.body);
  vender
    .save()
    .then((vender) => {
      if (vender != null) {
        res.json("Register Successfult");
      } else {
        res.json("Register Failed");
      }
    })
    .catch((err) => {
      res.status(400).send("Registration Failed");
    });
});

venderRoute.post("/login", (req, res) => {
  var id = req.body.vuid;
  var pass = req.body.vupass;
  console.log("userid" + id + "password" + pass);
  Vender.findOne({ VUserId: id, VUserPass: pass })
    .then((vender) => {
      res.send(vender);
      res.end();
    })
    .catch((err) => {
      res.send("something went wrong");
      res.end();
    });
});



// get image

venderRoute.get("/getimage/:vpicname", (req, res) => {
  res.sendFile(
    "D:/Coching work/Coching Project/backend/vender/venderimages/" +
      req.params.vpicname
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

venderRoute.post("/savevenderimage", upload.single("file"), (req, res) => {
  res.json("Image Saved Successfully");
});

// get vender for count

venderRoute.get("/getvendercount", (req, res) => {
  Vender.find()
    .then((vender) => {
      res.send(vender);
      res.end();
    })
    .catch((err) => {
      res.send("something went wrong");
      res.end();
    });
});

// enable disable vender by admin

venderRoute.put("/vendermanage/:vid/:status", (req, res) => {
  Vender.updateOne(
    { Vid: req.params.vid },
    {
      $set: {
        Status: req.params.status,
      },
    }
  ).then(vender=>{
    res.send("vender Status Updates")
    res.end()
  }).catch(err=>{
    res.send(err)
    res.end()
  })
});

module.exports = venderRoute
