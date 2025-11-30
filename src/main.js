import { pipeline } from "@huggingface/transformers";

const userInput = document.getElementById("textInput");
const checkBtn = document.getElementById("submit");
const resultContainer = document.getElementById("result");
const loadingContainer = document.getElementById("loading");
const sentimentIcon = document.getElementById("sentimentIcon");
const sentimentLabel = document.getElementById("sentimentLabel");
const confidenceFill = document.getElementById("confidenceFill");
const confidenceScore = document.getElementById("confidenceScore");

// Sentiment emoji mapping
const sentimentEmojis = {
  POSITIVE: "😊",
  NEGATIVE: "😔",
  NEUTRAL: "😐",
  LABEL_0: "😔",
  LABEL_1: "😐",
  LABEL_2: "😊",
};

// Sentiment gradient mapping
const sentimentGradients = {
  POSITIVE: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  NEGATIVE: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  NEUTRAL: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
  LABEL_0: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  LABEL_1: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
  LABEL_2: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
};

checkBtn.addEventListener("click", async () => {
  const text = userInput.value.trim();

  if (!text) {
    alert("Please enter some text to analyze!");
    return;
  }

  // Show loading, hide result
  loadingContainer.classList.remove("hidden");
  resultContainer.classList.add("hidden");
  checkBtn.disabled = true;

  try {
    const result = await checkSentiment(text);
    displayResult(result[0]);
  } catch (error) {
    console.error("Error analyzing sentiment:", error);
    alert("An error occurred while analyzing sentiment. Please try again.");
  } finally {
    loadingContainer.classList.add("hidden");
    checkBtn.disabled = false;
  }
});

async function checkSentiment(textInput) {
  const pipe = await pipeline("sentiment-analysis");
  const out = await pipe(textInput);
  return out;
}

function displayResult(result) {
  const { label, score } = result;
  const normalizedLabel = label.toUpperCase();

  // Set sentiment icon
  sentimentIcon.textContent = sentimentEmojis[normalizedLabel] || "🤔";

  // Set sentiment label with appropriate class
  sentimentLabel.textContent = label;
  sentimentLabel.className = "sentiment-label";

  if (normalizedLabel.includes("POSITIVE") || normalizedLabel === "LABEL_2") {
    sentimentLabel.classList.add("positive");
  } else if (
    normalizedLabel.includes("NEGATIVE") ||
    normalizedLabel === "LABEL_0"
  ) {
    sentimentLabel.classList.add("negative");
  } else {
    sentimentLabel.classList.add("neutral");
  }

  // Set confidence bar
  const percentage = (score * 100).toFixed(1);
  confidenceFill.style.width = "0%";
  confidenceFill.style.background =
    sentimentGradients[normalizedLabel] || sentimentGradients.NEUTRAL;

  // Animate confidence bar
  setTimeout(() => {
    confidenceFill.style.width = `${percentage}%`;
  }, 100);

  // Set confidence score
  confidenceScore.textContent = `${percentage}%`;

  // Show result container
  resultContainer.classList.remove("hidden");
}

/* Code to test generative model*/
//main thread blocking code

// async function textGenerate(textInput) {
//   const pipe = await pipeline(
//     "text-generation",
//     "Xenova/TinyLlama-1.1B-Chat-v1.0"
//   );
//   const out = await pipe(textInput, {
//     max_length: 50,
//     num_return_sequences: 1,
//   });
//   console.log(out?.[0]?.generated_text);
// }
// textGenerate("Hello, I'm a software developer,");
