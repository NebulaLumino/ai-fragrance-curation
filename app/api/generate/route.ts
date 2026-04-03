import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY || "",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { formData } = await req.json();
    const prompt = buildPrompt(formData);
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

function buildPrompt(formData: any): string {
  const fields = `- Fragrancefamily: ${formData['fragranceFamily'] || 'Not specified'}
- Notespreferred: ${formData['notesPreferred'] || 'Not specified'}
- Occasions: ${formData['occasions'] || 'Not specified'}
- Skinchemistry: ${formData['skinChemistry'] || 'Not specified'}
- Existingcollection: ${formData['existingCollection'] || 'Not specified'}
- Budget: ${formData['budget'] || 'Not specified'}
- Allergysensitivities: ${formData['allergySensitivities'] || 'Not specified'}
- Luxuryvsniche: ${formData['luxuryVsNiche'] || 'Not specified'}`;
  const template = `You are an expert perfumer and fragrance curator. Based on the following profile, create a comprehensive fragrance wardrobe and curation report.

{fields}

Please provide:
1. Fragrance Recommendations by Occasion (specific perfumes with notes and why they work)
2. Layering Suggestions (which fragrances to layer and how)
3. Notes Breakdown by Season (spring, summer, fall, winter recommendations)
4. Perfumer/House Recommendations (specific brands and their signature styles)
5. Fragrance Wardrobe by Season (minimum viable fragrance wardrobe)
6. Application Technique Guide (where to spray, how much, pulse points, etc.)
7. Bottle Size Recommendations (for each occasion)

Format in clean markdown with specific perfume names, notes, and price ranges.`;
  return template.replace("{fields}", fields);
}
