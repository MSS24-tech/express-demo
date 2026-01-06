const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is up ✅");
});

app.get("/get-info/:id", (req, res) => {
  const pathParams = req.params;
  const queryParams = req.query;

  res.status(200).json({
    info: "GET received successfully",
    pathParams,
    queryParams,
  });
});

app.post("/submit-data", (req, res) => {
  const body = req.body;

  if (
    body === undefined ||
    body === null ||
    (typeof body === "object" &&
      !Array.isArray(body) &&
      Object.keys(body).length === 0)
  ) {
    return res.status(400).json({
      info: "No JSON body received. Send a JSON object or an array.",
    });
  }

  const dataArray = Array.isArray(body) ? body : [body];

  res.status(200).json({
    info: "POST received successfully",
    dataArray,
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
