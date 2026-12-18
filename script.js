const adviceBtn = document.getElementById("adviceBtn");
const adviceText = document.getElementById("adviceText");
const counter = document.getElementById("counter");

let adviceList = [];
let previousIndex = -1;

async function loadAdvice() {
  adviceBtn.disabled = true;
  adviceText.textContent = "Loading advice...";

  try {
    const response = await fetch("./advice.json");
    if (!response.ok) throw new Error(`Could not load advice (${response.status})`);

    adviceList = await response.json();
    if (!Array.isArray(adviceList) || adviceList.length === 0) {
      throw new Error("The JSON file does not contain an advice list.");
    }

    counter.textContent = `${adviceList.length} pieces of advice`;
    adviceText.textContent = "Click the logo to receive a piece of advice.";
    adviceBtn.disabled = false;
  } catch (error) {
    console.error(error);
    adviceText.textContent = "Could not load advice. Run this project with a local server and check advice.json.";
    counter.textContent = "Advice data unavailable";
  }
}

adviceBtn.addEventListener("click", () => {
  if (adviceList.length === 0) return;

  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * adviceList.length);
  } while (adviceList.length > 1 && randomIndex === previousIndex);

  previousIndex = randomIndex;
  adviceText.textContent = adviceList[randomIndex];
});

loadAdvice();
