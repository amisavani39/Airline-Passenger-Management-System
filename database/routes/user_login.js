var express = require("express");
var router = express.Router();
var USER = require("../model/user_login");
const bcrypt = require("bcrypt");
var jwt = require("jsonwebtoken");
const multer = require("multer");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/images");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix + file.originalname);
  },
});

const upload = multer({ storage: storage });
//Sign up

router.post("/add", upload.single("image"), async function (req, res, next) {
  try {
    if (!req.file) {
      throw new Error("Image file is missing!");
    }
    if (
      !req.body.name ||
      !req.body.mno ||
      !req.body.email ||
      !req.body.password
    ) {
      throw new Error("Data Did Not MAtch!");
    }

    req.body.password = await bcrypt.hash(req.body.password, 8);
    req.body.image = req.file.filename;

    const datas = await USER.create(req.body);

    res.status(201).json({
      status: "Data Successfully Added!",
      message: "Success",
      data: datas,
    });
  } catch (error) {
    res.status(404).json({
      status: "No Data Found!",
      message: error.message,
    });
  }
});

//Login

router.post("/login", async function (req, res, next) {
  try {
    const datas = await USER.findOne({ email: req.body.email });
    if (!datas) {
      throw new Error("Enter Valid Email!");
    }

    const check = await bcrypt.compare(req.body.password, datas.password);
    if (!check) {
      throw new Error("Enter Valid Password");
    }

    const usertoken = jwt.sign({ id: datas._id }, "SURAT");

    res.status(200).json({
      status: "Successfully Login!",
      message: "Success",
      data: datas,
      usertoken,
    });
  } catch (error) {
    res.status(404).json({
      status: "No Data Found!",
      message: error.message,
    });
  }
});

//view login
router.get("/show/:id", async function (req, res, next) {
  try {
    id = req.params.id;
    const datas = await USER.findById(id);
    res.status(201).json({
      status: "Data Successfully view!",
      message: "Success",
      data: datas,
    });
  } catch (error) {
    res.status(404).json({
      status: "No Data Found",
      message: error.message,
    });
  }
});

//view

router.get("/view", async function (req, res, next) {
  const datas = await USER.find();
  try {
    res.status(200).json({
      status: "Data Successfully View!",
      message: "Success",
      data: datas,
    });
  } catch (error) {
    res.status(400).json({
      status: "No Data Found",
      message: error.message,
    });
  }
});

module.exports = router;
