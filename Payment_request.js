require("dotenv").config();
const express = require("express");
const crypto = require("crypto");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

// Example API keys
const validApiKeys = [
  "MYSECRETAPIKEY",
  "API_KEY_ABC789"
];

// Example valid bank accounts
const validBanks = [
  { account: "77777777", bankKey: "55555" },
  { account: "9876543210", bankKey: "BANK002" }
];

// POST route to process payment
app.post("/api/payment", (req, res) => {

  // API key check
  const apiKey = req.headers["x-api-key"];

  if (!apiKey) {
    return res.status(401).json({
      message: "API key is missing"
    });
  }

  if (!validApiKeys.includes(apiKey)) {
    return res.status(403).json({
      message: "Invalid API key"
    });
  }

  const { bankAccount, bankKey, amount, currency } = req.body;

  // Basic validation
  if (!bankAccount || !bankKey || !amount || !currency) {
    return res.status(400).json({
      message: "Missing required payment details"
    });
  }

  // Check if bank account and bank key exist
  const bank = validBanks.find(
    b => b.account === bankAccount && b.bankKey === bankKey
  );

  if (!bank) {
    return res.status(401).json({
      message: "Invalid bank account or bank key"
    });
  }

  // Generate payment ID
  const paymentId = uuidv4();

  res.status(201).json({
    message: "Payment processed successfully!",
    paymentId: paymentId,
    details: {
      bankAccount,
      amount,
      currency
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});