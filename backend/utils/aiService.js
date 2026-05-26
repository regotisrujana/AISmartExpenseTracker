import fs from "fs/promises";
import path from "path";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_TEXT_MODEL = process.env.GROQ_TEXT_MODEL || "llama-3.3-70b-versatile";
const GROQ_VISION_MODEL = process.env.GROQ_VISION_MODEL || "meta-llama/llama-4-scout-17b-16e-instruct";

const getImageMimeType = (filePath) => {
  const ext = path.extname(filePath).toLowerCase();

  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  return "image/jpeg";
};

const cleanJsonResponse = (content) => {
  const withoutFence = content
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  const start = withoutFence.indexOf("{");
  const end = withoutFence.lastIndexOf("}");

  if (start === -1 || end === -1) {
    throw new Error("AI did not return valid JSON");
  }

  return JSON.parse(withoutFence.slice(start, end + 1));
};

export const parseBillImage = async (filePath) => {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is missing in .env");
  }

  const imageBuffer = await fs.readFile(filePath);
  const base64Image = imageBuffer.toString("base64");
  const mimeType = getImageMimeType(filePath);

  const prompt = `
You are an invoice extraction assistant.
Read the uploaded invoice/bill image and return only JSON.

Extract these fields:
- shopName
- amount
- date in YYYY-MM-DD format
- category

Use one of these categories when possible:
Food, Grocery, Shopping, Travel, Bills, Health, Entertainment, Education, Other

Return exactly this JSON shape:
{
  "shopName": "",
  "amount": "",
  "date": "",
  "category": ""
}
`;

  const response = await fetch(GROQ_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: GROQ_VISION_MODEL,
      temperature: 0.1,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            {
              type: "image_url",
              image_url: {
                url: `data:${mimeType};base64,${base64Image}`
              }
            }
          ]
        }
      ]
    })
  });

  const data = await response.json();

  if (!response.ok) {
    const details = data?.error?.message || "AI extraction failed";
    throw new Error(details);
  }

  const content = data?.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("AI returned an empty response");
  }

  const extracted = cleanJsonResponse(content);

  return {
    shopName: extracted.shopName || "",
    amount: extracted.amount || "",
    date: extracted.date || "",
    category: extracted.category || "Other"
  };
};

export const generateSpendingInsights = async (expenses) => {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is missing in .env");
  }

  const simplifiedExpenses = expenses.map((expense) => ({
    title: expense.title,
    amount: expense.amount,
    category: expense.category,
    date: expense.date,
    shopName: expense.shopName
  }));

  const response = await fetch(GROQ_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: GROQ_TEXT_MODEL,
      temperature: 0.4,
      messages: [
        {
          role: "system",
          content: "You are a helpful finance assistant. Give short, practical expense insights."
        },
        {
          role: "user",
          content: `Analyze these expenses and return 3 to 5 concise bullet points only:\n${JSON.stringify(simplifiedExpenses)}`
        }
      ]
    })
  });

  const data = await response.json();

  if (!response.ok) {
    const details = data?.error?.message || "AI insights failed";
    throw new Error(details);
  }

  return data?.choices?.[0]?.message?.content || "Add more expenses to generate insights.";
};
