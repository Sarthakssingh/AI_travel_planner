const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-3.1-flash-lite' });

function extractJson(text) {
  const cleaned = text
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');

  if (start === -1 || end === -1) {
    throw new Error('No JSON object found in Gemini response');
  }

  return cleaned.slice(start, end + 1);
}

async function generateFullTrip({ destination, days, budgetType, interests }) {
  const interestStr = interests.length ? interests.join(', ') : 'general sightseeing';

  const prompt = `
You are an expert travel planner.
Return valid JSON only.

Create a complete ${days}-day travel plan for ${destination}.
Budget: ${budgetType}
Interests: ${interestStr}

Return exactly this structure:
{
  "itinerary": [
    {
      "day": 1,
      "title": "Day theme",
      "activities": [
        {
          "time": "9:00 AM",
          "activity": "Name",
          "description": "Details",
          "estimatedCost": 25
        }
      ]
    }
  ],
  "budget": {
    "flights": 450,
    "accommodation": 280,
    "food": 140,
    "activities": 90,
    "total": 960,
    "currency": "USD"
  },
  "hotels": [
    {
      "name": "Hotel Name",
      "category": "budget",
      "pricePerNight": 45,
      "rating": 4.1,
      "highlights": ["Free WiFi"]
    },
    {
      "name": "Hotel Name",
      "category": "mid-range",
      "pricePerNight": 110,
      "rating": 4.5,
      "highlights": ["Pool"]
    },
    {
      "name": "Hotel Name",
      "category": "luxury",
      "pricePerNight": 280,
      "rating": 4.9,
      "highlights": ["Spa"]
    }
  ],
  "moodScore": {
    "adventure": 65,
    "relaxation": 40,
    "culture": 85,
    "food": 70
  }
}

Rules:
- 3 to 5 activities per day
- all costs must be integers
- exactly one hotel for each category
- moodScore values must be integers from 0 to 100
`;

  const result = await model.generateContent(prompt);
  const raw = result.response.text();
  const jsonText = extractJson(raw);
  return JSON.parse(jsonText);
}

async function regenerateDay({ destination, dayNumber, totalDays, budgetType, interests, focus }) {
  const prompt = `
You are an expert travel planner.
Return valid JSON only.

Regenerate day ${dayNumber} of a ${totalDays}-day trip to ${destination}.
Budget: ${budgetType}
Interests: ${interests.join(', ')}
Focus: ${focus}

Return exactly this structure:
{
  "day": ${dayNumber},
  "title": "New theme",
  "activities": [
    {
      "time": "9:00 AM",
      "activity": "Name",
      "description": "Details",
      "estimatedCost": 20
    }
  ]
}

Rules:
- 3 to 5 activities
- valid JSON only
`;

  const result = await model.generateContent(prompt);
  const raw = result.response.text();
  const jsonText = extractJson(raw);
  return JSON.parse(jsonText);
}

module.exports = { generateFullTrip, regenerateDay };