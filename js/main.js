import { fetchData } from "./api.js";
import { createStatsPanel, updateKeywordsCount } from "./dom.js";
import {
  addKeywordSearchFunctionality,
  createKeywordList,
} from "./keywords.js";
import { addCustomSearchButton, addNewKeywordButton } from "./popups.js";
import { addStatsButton } from "./stats.js";

document.addEventListener("DOMContentLoaded", () => {
  const initializeUI = async () => {
    const keywords = await fetchData();
    createStatsPanel();
    createKeywordList(keywords);
    updateKeywordsCount(keywords.length);
    addKeywordSearchFunctionality();
    addCustomSearchButton(keywords);
    addNewKeywordButton(keywords);
    addStatsButton();
  };

  initializeUI();
});
