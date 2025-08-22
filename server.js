const app = require("./app");
const connectDB = require("./src/config/db");
const dotenv = require("dotenv");

// Load env vars
dotenv.config();

// Connect to DB
connectDB();

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
