const express = require("express");
const billRoute = express.Router();
let Bill = require("./bill.model");

billRoute.post("/billsave", (req, res) => {
  const { billid, billdate, cid, pid } = req.body;
  console.log("frontend Bll", billid, billdate, cid, pid);
  const newBill = new Bill({
    billid: billid,
    billdate: billdate,
    cid: cid,
    pid: pid,
  });

  newBill.save().then((bill) => {
      res.send({ bill: "bill added successfully" });
    })
    .catch((err) => {
      res.send(err);
    });
});

//show all bill by customer id

billRoute.get("/billshow/:cid", (req, res) => {
  Bill.find({ cid: req.params.cid })
    .then((bill) => {
      res.send(bill);
      res.end();
    })
    .catch((err) => {
      res.send(err);
      res.end();
    });
});

billRoute.get("/billshowbillids/:cid", (req, res) => {
  Bill.distinct("billid", { cid: req.params.cid })
    .then((bill) => {
      res.send(bill);
      res.end();
    })
    .catch((err) => {
      res.send(err);
      res.end();
    });
});

//get Id of last Entered bill to generate Id for next bill

billRoute.get("/getbillid", (req, res) => {
  Bill.find()
    .sort({ billid: -1 })
    .limit(1)
    .then((bill) => {
      console.log(bill);
      res.send(bill);
      res.end();
    })
    .catch((err) => {
      res.send(err);
      res.end();
    });
});

//get bill details by billid

billRoute.get("/showbillbyid/:billid", (req, res) => {
  Bill.find({ billid: req.params.billid })
    .then((bill) => {
      res.send(bill);
      res.end();
    })
    .catch((err) => {
      res.send(err);
      res.end();
    });
});

//show all  bill

billRoute.get("/billshow", (req, res) => {
  Bill.find()
    .then((bill) => {
      res.send(bill);
      res.end();
    })
    .catch((err) => {
      res.send(err);
      res.end();
    });
});

module.exports = billRoute;
