require("dotenv").config();

const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

/* ✅ HEALTH API */
app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: "anushka0037.be23@chitkara.edu.in"
  });
});

/* ✅ BFHL API */
app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;

    if (!body || Object.keys(body).length !== 1) {
      return res.status(400).json({
        is_success: false,
        official_email: "anushka0037.be23@chitkara.edu.in",
        error: "Invalid input"
      });
    }

    const key = Object.keys(body)[0];
    const value = body[key];
    let result;

    /* FIBONACCI */
    if (key === "fibonacci") {
      if (typeof value !== "number" || value < 0) {
        return res.status(400).json({
          is_success: false,
          official_email: "anushka0037.be23@chitkara.edu.in",
          error: "Invalid fibonacci input"
        });
      }

      const fib = [0, 1];
      for (let i = 2; i < value; i++) {
        fib.push(fib[i - 1] + fib[i - 2]);
      }
      result = fib.slice(0, value);
    }

    /* PRIME */
    else if (key === "prime") {
      result = value.filter(num => {
        if (num < 2) return false;
        for (let i = 2; i <= Math.sqrt(num); i++) {
          if (num % i === 0) return false;
        }
        return true;
      });
    }

    /* HCF */
    else if (key === "hcf") {
      const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
      result = value.reduce((a, b) => gcd(a, b));
    }

    /* LCM */
    else if (key === "lcm") {
      const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
      const lcm = (a, b) => (a * b) / gcd(a, b);
      result = value.reduce((a, b) => lcm(a, b));
    }

    /* AI */
else if (key === "AI") {
  const question = value;

  const response = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_KEY}`,
    {
      contents: [
        {
          parts: [
            {
              text: `Answer the following question using ONLY ONE WORD.\nQuestion: ${question}`
            }
          ]
        }
      ]
    }
  );

  const answer =
    response.data.candidates[0].content.parts[0].text;

  result = answer.trim().split(/\s+/)[0];
}


    /* INVALID KEY */
    else {
      return res.status(400).json({
        is_success: false,
        official_email: "anushka0037.be23@chitkara.edu.in",
        error: "Unsupported operation"
      });
    }

    res.status(200).json({
      is_success: true,
      official_email: "anushka0037.be23@chitkara.edu.in",
      data: result
    });

  } catch (error) {
  console.error("AI ERROR:", error.response?.data || error.message);

  res.status(500).json({
    is_success: false,
    official_email: "anushka0037.be23@chitkara.edu.in",
    error: "Internal server error"
  });
}
});

/* 🚀 SERVER START — ALWAYS LAST */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
