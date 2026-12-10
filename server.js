// const server = require("http");
// const fs = require("fs");
// const queryString = require("querystring");

// const users = [
//   { id: 1, name: "Khan", email: "khan@email.com" },
//   { id: 2, name: "Ali", email: "Ali@email.com" },
//   { id: 3, name: "Farid", email: "Farid@email.com" },
//   { id: 4, name: "Jan", email: "Jan@email.com" },
// // ];

// server
//   .createServer((req, res) => {
//     res.setHeader("content-type", "application/json");
//     res.write(JSON.stringify(users));
//     res.end();
//   })
//   .listen(8000);

// server
//   .createServer((req, res) => {
//     fs.readFile("index.html", "utf-8", (err, data) => {
//       if (err) {
//         res.end("internal error happend");
//       }
//       if (req.url == "/") {
//         res.write(data);
//         res.end();
//       } else if (req.url == "/submit") {
//         res.write("<h1>Data submited succefully</h1>");
//         res.end();
//       } else {
//         res.end();
//       }
//     });
//   })
//   .listen(8000);

// server
//   .createServer((req, res) => {
//     fs.readFile("index.html", "utf-8", (err, data) => {
//       if (err) {
//         res.end("internal error happend");
//       }
//       if (req.url == "/") {
//         res.write(data);
//         res.end();
//       } else if (req.url == "/submit") {
//         let dataBody = [];
//         req.on("data", (chunk) => {
//           dataBody.push(chunk);
//         });
//         req.on("end", () => {
//           let rawData = Buffer.concat(dataBody).toString();
//           let readableData = queryString.parse(rawData);
//           console.log(readableData);
//         });
//         res.write("<h1>Data submited succefully</h1>");
//       }

//       res.end();
//     });
//   })
//   .listen(8000);

// server
//   .createServer((req, res) => {
//     let headerData = fs.readFileSync("header.html", "utf-8");

//     let file = "index";
//     if (req.url != "/") {
//       file = req.url.substring(1);
//     }

//     console.log(file + ".html");

//     if (req.url != "/style.css") {
//       fs.readFile(file + ".html", "utf-8", (err, data) => {
//         if (err) {
//           return res.end("internal error happend");
//         } else {
//           res.write(headerData + "" + data);
//           res.end();
//         }
//       });
//     } else if (req.url == "/style.css") {
//       res.setHeader("content-type", "text/css");
//       fs.readFile("style.css", (err, data) => {
//         if (err) {
//           return res.end("css error");
//         }
//         res.write(data);
//         res.end();
//       });
//     }
//   })
//   .listen(8000);

// import express from "express";
// import path from "path";
// const app = express();

// app.get("", (req, res) => {
//   const abspath = path.resolve("index.html");
//   res.sendFile(abspath);
// });

// app.get("/about", (req, res) => {
//   const abspath = path.resolve("about.html");
//   res.sendFile(abspath);
// });

// app.get("/service", (req, res) => {
//   const abspath = path.resolve("service.html");
//   res.sendFile(abspath);
// });

// app.use((req, res) => {
//   const abspath = path.resolve("404.html");
//   res.status(400).sendFile(abspath);
// });

// app.listen(8000);

// import express from "express";
// import path from "path";

// const app = express();
// app.use((req, res, next) => {
//   console.log("you are iligable to access");
//   next();
// });

// app.get("", (req, res) => {
//   let abspath = path.resolve("index.html");
//   res.sendFile(abspath);
// });

// app.use((req, res) => {
//   let abspath = path.resolve("404.html");
//   res.status(404).sendFile(abspath);
// });

// app.listen(8000);

// import express from "express";
// const app = express();

// function checkage(req, res, next) {
//   console.log(req.query.name);
//   if (!req.query.name || req.query.name != "Ahmad") {
//     res.send("you are not allowed to visit this page");
//   } else {
//     next();
//   }
// }

// app.get("", (req, res) => {
//   res.send("this is home page");
// });

// app.get("/admin", checkage, (req, res) => {
//   res.send("welcome to page admin");
// });

// app.listen(8000);

// import express from "express";
// const app = express();

// function namecheck(req, resp, next) {
//   if (!req.query.name || req.query.name != "admin") {
//     resp.send("sorry cant let you to access this page");
//   } else {
//     next();
//   }
// }

// app.get("", (req, resp) => {
//   resp.send("hello home page");
// });

// app.get("/admin", namecheck, (req, resp) => {
//   resp.send("welcome to admin");
// });

// app.listen(8000);

// import express from "express";
// const app = express();

// app.set("view engine", "ejs");
// app.use(express.urlencoded({ extended: false }));

// app.get("/", (req, resp) => {
//   resp.render("home");
// });

// app.post("/submit", (req, resp) => {
//   console.log(req.body);

//   resp.render("submit", req.body);
// });

// app.get("/data", (req, resp) => {
//   const users = ["khan", "ali", "dawood", "fareed"];
//   resp.render("users", { user: users });
// });

// app.listen(8000);

// import express from "express";
// import { getUsers } from "./Controllers/userController.js";
// const app = express();

// app.use(express.static("public"));

// app.get("/api/users", getUsers);

// app.listen(8000);

// import express from "express";
// import { MongoClient } from "mongodb";

// const app = express();
// app.use(express.static("public"));

// const dbname = "School";
// const url = "mongodb://localhost:27017";

// const client = new MongoClient(url);

// let Studentcollection;

// async function Connection() {
//   try {
//     await client.connect();
//     const db = client.db(dbname);
//     Studentcollection = db.collection("Student");
//   } catch (error) {
//     console.log("Connection Feild", error);
//   }
// }

// app.get("/api/students", async (req, resp) => {
//   try {
//     const StudentList = await Studentcollection.find().toArray();
//     resp.json({ StudentList });
//   } catch (error) {
//     resp.status(500).json({ message: "خطا در خواندن اطلاعات" });
//   }
// });

// Connection().then(
//   app.listen(8000, () => {
//     console.log("Server is Run on port 8000");
//   }),
// );

// import express from "express";
// import { MongoClient, ObjectId } from "mongodb";
// import "dotenv/config";

// const app = express();
// app.use(express.static("public"));
// app.use(express.json());

// const port = process.env.PORT;
// const url = process.env.DB_URL;
// const dbname = process.env.DB_NAME;
// const collectionname = process.env.COLLECTION_NAME;

// const client = new MongoClient(url);
// const db = client.db(dbname);
// const collection = db.collection(collectionname);

// async function connection() {
//   try {
//     await client.connect();
//     console.log("Connected to Database");
//   } catch (error) {
//     console.log("Connection Feild", error);
//   }
// }

// app.get("/api/products", async (req, resp) => {
//   const data = await collection.find().toArray();
//   resp.json(data);
// });

// app.post("/api/products", async (req, resp) => {
//   const data = req.body;
//   await collection.insertOne(data);
//   resp.json();
// });

// app.delete("/api/products/:id", async (req, resp) => {
//   const id = req.params.id;
//   const result = await collection.deleteOne({ _id: new ObjectId(id) });
//   resp.json();
// });

// app.put("/api/products/:id", async (req, resp) => {
//   const id = req.params.id;
//   const data = req.body;
//   await collection.updateOne({ _id: new ObjectId(id) }, { $set: data });
//   resp.json();
// });

// connection().then(() => {
//   app.listen(port);
//   console.log(`server is Running on port ${port}`);
// });

// import express from "express";
// import mongoose from "mongoose";
// import "dotenv/config";
// import bcrypt from "bcryptjs";

// import jwt from "jsonwebtoken";

// const app = express();
// app.use(express.static("public"));
// app.use(express.json());

// const SECRET_KEY = "1212KKKK";

// mongoose
//   .connect(`${process.env.DB_URL}/${process.env.DB_NAME}`)
//   .then(() => {
//     console.log("connected to database");
//   })
//   .catch((e) => {
//     console.log("not connected to database", e);
//   });

// const productSchema = new mongoose.Schema({
//   product: { type: String, required: true },
//   price: { type: Number, required: true },
// });

// const salesSchema = new mongoose.Schema({
//   product: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "product",
//     required: true,
//   },
//   quantity: { type: Number, required: true },
// });

// const userSchema = new mongoose.Schema({
//   username: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
// });

// const userModel = mongoose.model("users", userSchema);
// const productModel = mongoose.model("product", productSchema);
// const salesModel = mongoose.model("sales", salesSchema);

// app.post("/api/register", async (req, resp) => {
//   try {
//     const { username, password } = req.body;

//     const hashedpass = await bcrypt.hash(password, 10);

//     await userModel.create({
//       username: username,
//       password: hashedpass,
//     });
//     resp.json({ success: true, message: "حساب کاربری با موفقیت ساخته شد!" });
//   } catch (error) {
//     resp.json({ success: false, message: "این نام کاربری قبلاً ثبت شده است!" });
//   }
// });

// app.post("/api/login", async (req, resp) => {
//   const { username, password } = req.body;
//   const user = await userModel.findOne({ username: username });

//   if (!user) {
//     resp.json({ success: false, message: "wrong username" });
//   }

//   const passMatch = await bcrypt.compare(password, user.password);
//   if (!passMatch) {
//     resp.json({ success: false, message: "wrong passowrd" });
//   }
//   const token = jwt.sign(
//     { userId: user._id, username: user.username },
//     SECRET_KEY,
//     { expiresIn: "24h" },
//   );

//   resp.json({ success: true, token: token });
// });

// function gaurd(req, resp, next) {
//   const card = req.headers.authorization;

//   if (!card) {
//     resp.json({ success: false, message: "not allowed to access" });
//   }

//   try {
//     jwt.verify(card, SECRET_KEY);
//     next();
//   } catch (error) {
//     resp.json({ success: false, message: "fake card" });
//   }
// }

// app.get("/api/products", gaurd, async (req, resp) => {
//   const product = await productModel.find();
//   resp.json(product);
// });

// app.post("/api/products", gaurd, async (req, resp) => {
//   try {
//     await productModel.create(req.body);
//     resp.json();
//     console.log("Data Added to Database");
//   } catch (error) {
//     console.log("DATA IS NOT ADDED TO DATABASE", error);
//   }
// });

// app.get("/api/sales", gaurd, async (req, resp) => {
//   const sales = await salesModel.find().populate("product");
//   resp.json(sales);
// });

// app.post("/api/sales", gaurd, async (req, resp) => {
//   await salesModel.create(req.body);
//   resp.json();
// });

// app.listen(process.env.PORT);

import express from "express";
import mongoose from "mongoose";

const app = express();

app.use(express.static("public"));
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/OfficeCashbookDB");

const trSchema = new mongoose.Schema({
  title: { type: String, required: true },
  amount: { type: Number, required: true },
  trType: { type: String, required: true },
  shamsiDate: { type: String, required: true },
});

const transuctionModel = mongoose.model("transuctions", trSchema);

app.post("/api/transuction", async (req, resp) => {
  transuctionModel.create(req.body);
  resp.json();
});

app.get("/api/transuction", async (req, resp) => {
  const data = await transuctionModel.find();
  resp.json(data);
});

app.delete("/api/transuction/:id", async (req, resp) => {
  const data = await transuctionModel.deleteOne({ _id: req.params.id });
  resp.json(data);
});

app.get("/api/transuction/:id", async (req, resp) => {
  const item = await transuctionModel.findById(req.params.id);
  resp.json(item);
});

app.put("/api/transuction/:id", async (req, resp) => {
  const updated = await transuctionModel.findByIdAndUpdate(
    req.params.id,
    req.body,
  );
  resp.json(updated);
});

app.listen(8000);
