import {
  API_URL_GET,
  API_URL_UPDATE,
  API_URL_INCREMENT_CLICK,
  API_URL_DELETE_QUERY,
  fetchHeaders,
} from "./config.js";
import { updateKeywordsCount } from "./dom.js";

export const fetchData = async () => {
  try {
    const response = await fetch(API_URL_GET, {
      method: "GET",
      headers: fetchHeaders,
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    return data.sort((a, b) =>
      String(a[0]).trim().localeCompare(String(b[0]).trim()),
    );
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};

export const updateKeywordsData = async () => {
  const remainingKeywords = Array.from(
    document.querySelectorAll(".keyword"),
  ).map((elem) => elem.innerText);
  try {
    const response = await fetch(API_URL_UPDATE, {
      method: "POST",
      headers: fetchHeaders,
      body: JSON.stringify({ query: remainingKeywords }),
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    await response.json();
  } catch (error) {
    console.error("Error updating keywords:", error);
  }
};

export const incrementClickCount = async (keyword, platform) => {
  try {
    const response = await fetch(API_URL_INCREMENT_CLICK, {
      method: "POST",
      headers: fetchHeaders,
      body: JSON.stringify({ query: keyword, platform: platform }),
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    await response.json();

    const keywordElem = Array.from(document.querySelectorAll(".keyword")).find(
      (elem) => elem.innerText === keyword,
    );
    if (keywordElem) {
      const clickCountElem = keywordElem.nextElementSibling;
      if (clickCountElem) {
        clickCountElem.innerText =
          parseInt(clickCountElem.innerText) + 1 + " clicks";
      }
    }
  } catch (error) {
    console.error("Error incrementing click count:", error);
  }
};

export const deleteKeyword = (keywordText, elem) => {
  fetch(API_URL_DELETE_QUERY, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query: keywordText }),
  })
    .then((response) => {
      if (!response.ok) {
        return response.json().then((err) => {
          throw new Error(err.error || "Failed to delete keyword");
        });
      }
      return response.json();
    })
    .then((data) => {
      console.log(data.message);

      const listElem = document.querySelector("ul");
      listElem.removeChild(elem);

      updateKeywordsData();
      updateKeywordsCount(document.querySelectorAll(".keyword").length);
    })
    .catch((error) => {
      console.error("Error deleting keyword:", error.message);
      alert(`Error: ${error.message}`);
    });
};
