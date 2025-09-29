require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const routes = require("../routes/index");

const app = express();
const port = process.env.API_PORT || 8085;

app.use(cors());
app.use(morgan("tiny"));

app.use(express.urlencoded({ extended: true }));

const stripeRoutes = require("../routes/stripe/stripe");
app.use(
  "/api/stripe/webhook",
  express.raw({ type: "application/json" }),
  stripeRoutes
);

app.use(express.json({ limit: "50mb" }));

//====== Database connection
require("./database");

//====== Other API routes
app.use("/api", routes);

app.listen(port, () => {
  console.log(`API is running on http://localhost:${port}`);
});
