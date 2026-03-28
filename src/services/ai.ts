import OpenAI from "openai";

const client = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

export const askAI = async (msg: string) => {
  const res = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are a portfolio assistant." },
      { role: "user", content: msg }
    ]
  });

  return res.choices[0].message.content;
};