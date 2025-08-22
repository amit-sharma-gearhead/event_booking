const express = require("express");
const app = express();
const cors = require("cors");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());

const apiRoutes = require("./src/routes/apiRouter");
const eventRoutes = require("./src/routes/eventRoutes");
const bookingRoutes = require("./src/routes/bookingRoutes");
const analyticsRoutes = require("./src/routes/analyticsRouter");

app.get("/", (req, res) => {
  res.send("Hello, Express App!");
});

app.use("/api/v1/", apiRoutes, eventRoutes, bookingRoutes, analyticsRoutes);

module.exports = app;
