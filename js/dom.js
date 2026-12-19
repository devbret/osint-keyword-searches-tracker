export const createStatsPanel = () => {
  const statsPanel = document.createElement("div");
  statsPanel.classList.add("stats-panel");
  statsPanel.innerHTML = `
                    <h2 class="stats-panel-header">Quick Stats</h2>
                    <p class="totalNumberOfKeywords">0 keywords displayed</p>
                    <p class="totalNumberOfClicks">0 total clicks this session</p>
                `;
  document.body.appendChild(statsPanel);
  return statsPanel;
};

export const updateKeywordsCount = (count) => {
  document.querySelector(".totalNumberOfKeywords").innerText =
    `${count} keywords displayed`;
};

export const updateClicksCount = (count) => {
  document.querySelector(".totalNumberOfClicks").innerText =
    `${count} total clicks this session`;
};

export const createButton = (text, className, onClick) => {
  const button = document.createElement("button");
  button.innerText = text;
  button.classList.add(className);
  button.addEventListener("click", onClick);
  document.body.appendChild(button);
};
