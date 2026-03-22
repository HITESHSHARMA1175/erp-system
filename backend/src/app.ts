import express from "express";
import routes from "./routes";

const app = express();
const PORT = 5000;

// middleware
app.use(express.json());

// global routes
app.use("/api", routes);

app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});