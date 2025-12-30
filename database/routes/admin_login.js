var express = require("express");
var router = express.Router();
const bcrypt = require("bcrypt");
const ADMIN = require("../model/admin_login");
var jwt = require("jsonwebtoken");
const multer = require("multer");
const nodemailer = require("nodemailer");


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


const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
      // TODO: replace `user` and `pass` values from <https://forwardemail.net>
      user: "hensivaghasiya05@gmail.com",
      pass: "nczwsbukuwqobrns",
  },
});

// async..await is not allowed in global scope, must use a wrapper
async function main(email) {
    // send mail with defined transport object
    const info = await transporter.sendMail({
        from: "hensivaghasiya05@gmail.com", // sender address
        to: email, // list of receivers
        subject: "Login Successfully!!!", // Subject line
        text: "Welcome to our management system.", // plain text body
        html: "<b>Welcome to our airlines services... you are successfully login...</b>", // html body
    });

    console.log("Message sent: %s", info.messageId);
    // Message sent: <b658f8ca-6296-ccf4-8306-87d57a0b4321@example.com>

    //
    // NOTE: You can go to https://forwardemail.net/my-account/emails to see your email delivery status and preview
    //       Or you can use the "preview-email" npm package to preview emails locally in browsers and iOS Simulator
    //       <https://github.com/forwardemail/preview-email>
    //
}

main().catch(console.error);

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

    const datas = await ADMIN.create(req.body);
    main(datas.email);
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
    const datas = await ADMIN.findOne({ email: req.body.email });
    if (!datas) {
      throw new Error("Enter Valid Email!");
    }

    const check = await bcrypt.compare(req.body.password, datas.password);
    if (!check) {
      throw new Error("Enter Valid Password");
    }
    const admintoken = jwt.sign({ id: datas._id }, "SURAT");

    res.status(200).json({
      status: "Successfully Login!",
      message: "Success",
      data: datas,
      admintoken,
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
    const datas = await ADMIN.findById(id);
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

//Update
router.put('/update/:id', async function (req, res, next) {
  try {
      
      req.body.password = await bcrypt.hash(req.body.password, 8);
      id = req.params.id
      u_data = req.body
      const datas = await ADMIN.findByIdAndUpdate(id, u_data);
      res.status(201).json({
          status: "Data Successfully updated!",
          message: "Success",
          data: datas
      })
  } catch (error) {
      res.status(404).json({
          status: "No Data Found",
          message: error.message
      })
  }
});

//Forget Password
router.post("/forgetpass", async function (req, res, next) {
  try {
    const datas = await ADMIN.findOne({ email: req.body.email });
    if (!datas) {
      throw new Error("Email is not valid!!");
    }
    if(datas.mno!==req.body.mno){
      throw new Error("Contact no is not valid!!");
    }

    res.status(200).json({
      status: "Data Successfully find!",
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


router.get("/findbyid", async function (req, res, next) {
  try {
    const data = await ADMIN.findOne({ _id: req.query.id });
    res.status(200).json({
      status: "success",
      message: "date find success",
      data,
    });
  } catch (error) {
    res.status(404).json({
      status: "data not found!",
      message: error.message,
    });
  }
});

module.exports = router;
