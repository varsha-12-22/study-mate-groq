/**
 * StudyMate AI — Groq-powered study assistant (secure version).
 * Uses Netlify serverless function instead of exposing API key.
 */

const GROQ_FUNCTION_URL = "/.netlify/functions/groq";

const TEXT_MODEL = "llama-3.3-70b-versatile";
const VISION_MODEL = "meta-llama/llama-4-scout-17b-16e-instruct";

/**
 * Calls secure Netlify function instead of Groq directly
 */
async function callGroq(prompt, imageParts, mode) {
  const res = await fetch(GROQ_FUNCTION_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      prompt,
      images: imageParts,
      mode
    })
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Groq request failed");
  }

  return data.reply;
}


/**
 * Existing UI logic continues unchanged below
 * Only difference: remove API key logic entirely
 */

async function generateResponse(prompt, images, mode) {
  try {
    const reply = await callGroq(prompt, images, mode);
    return reply;
  } catch (err) {
    console.error(err);
    throw err;
  }
}