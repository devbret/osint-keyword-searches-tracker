import { API_URL_UPDATE, fetchHeaders } from "./config.js";
import { createButton } from "./dom.js";

export const openSearchWindow = (platform, keywords, timeframe) => {
  let url = "";
  switch (platform) {
    case "google":
      url = `https://www.google.com/search?q=${keywords}&tbs=qdr:${timeframe}`;
      break;
    case "youtube":
      const youtubeTimeframes = {
        h: "EgIIAQ%253D%253D",
        d: "EgIIAg%253D%253D",
        w: "EgQIAxAB",
        m: "EgQIBBAB",
      };
      url = `https://www.youtube.com/results?search_query=${keywords}&sp=${
        youtubeTimeframes[timeframe] || "EgQIAxAB"
      }`;
      break;
    case "reddit":
      const redditTimeframes = { h: "hour", d: "day", w: "week", m: "month" };
      url = `https://old.reddit.com/search/?q=${keywords}&t=${
        redditTimeframes[timeframe] || "all"
      }`;
      break;
    case "bluesky":
      url = `https://bsky.app/search?q=${keywords}`;
      break;
  }
  window.open(url, "_blank");
};

export const addCustomSearchButton = (keywords) => {
  createButton("Custom Search", "custom-search-button", () => {
    const bg = document.createElement("div");
    bg.classList.add("bg");
    document.body.appendChild(bg);

    const popup = document.createElement("div");
    popup.classList.add("popup", "fancy-popup", "custom-search-popup");
    document.body.appendChild(popup);

    const title = document.createElement("h2");
    title.classList.add("fancy-popup-title");
    title.innerText = "🔍 Custom Search";
    popup.appendChild(title);

    const closePopup = document.createElement("p");
    closePopup.classList.add("close-popup");
    closePopup.innerText = "X";
    popup.appendChild(closePopup);
    closePopup.onclick = () => {
      document.body.removeChild(bg);
      document.body.removeChild(popup);
    };
    bg.onclick = () => {
      document.body.removeChild(bg);
      document.body.removeChild(popup);
    };

    const centerPopup = () => {
      const popupWidth = popup.offsetWidth;
      const popupHeight = popup.offsetHeight;
      popup.style.left = `calc(50% - ${popupWidth / 2}px)`;
      popup.style.top = `calc(50% - ${popupHeight / 2}px)`;
    };

    const keywordSelect = document.createElement("select");
    keywordSelect.classList.add("keyword-select");
    keywordSelect.multiple = true;
    popup.appendChild(keywordSelect);
    keywords.forEach((keyword) => {
      const option = document.createElement("option");
      option.value = keyword[0];
      option.innerText = keyword[0];
      keywordSelect.appendChild(option);
    });

    $(".keyword-select").select2();

    const parameterDIV = document.createElement("div");
    parameterDIV.classList.add("parameter-DIV");
    popup.appendChild(parameterDIV);

    const timeframeSelect = document.createElement("select");
    timeframeSelect.classList.add("timeframe-select");
    parameterDIV.appendChild(timeframeSelect);
    const timeframes = [
      { text: "Hour", value: "h" },
      { text: "Day", value: "d" },
      { text: "Week", value: "w" },
      { text: "Month", value: "m" },
    ];
    timeframes.forEach((timeframe) => {
      const option = document.createElement("option");
      option.value = timeframe.value;
      option.innerText = timeframe.text;
      timeframeSelect.appendChild(option);
    });

    const platformSelect = document.createElement("select");
    platformSelect.classList.add("platform-select");
    parameterDIV.appendChild(platformSelect);
    const platforms = [
      { text: "Google", value: "google" },
      { text: "YouTube", value: "youtube" },
      { text: "Reddit", value: "reddit" },
      { text: "Bluesky", value: "bluesky" },
    ];
    platforms.forEach((platform) => {
      const option = document.createElement("option");
      option.value = platform.value;
      option.innerText = platform.text;
      platformSelect.appendChild(option);
    });

    platformSelect.onchange = () => {
      timeframeSelect.disabled = platformSelect.value === "twitter";
    };

    const searchTypeDiv = document.createElement("div");
    searchTypeDiv.classList.add("search-type-DIV");
    popup.appendChild(searchTypeDiv);

    const orCheckbox = document.createElement("input");
    orCheckbox.type = "checkbox";
    orCheckbox.id = "orCheckbox";
    orCheckbox.name = "searchType";
    orCheckbox.value = "OR";
    const orLabel = document.createElement("label");
    orLabel.htmlFor = "orCheckbox";
    orLabel.innerText = " OR ";
    searchTypeDiv.appendChild(orCheckbox);
    searchTypeDiv.appendChild(orLabel);

    const andCheckbox = document.createElement("input");
    andCheckbox.type = "checkbox";
    andCheckbox.id = "andCheckbox";
    andCheckbox.name = "searchType";
    andCheckbox.value = "AND";
    const andLabel = document.createElement("label");
    andLabel.htmlFor = "andCheckbox";
    andLabel.innerText = " AND ";
    searchTypeDiv.appendChild(andCheckbox);
    searchTypeDiv.appendChild(andLabel);

    orCheckbox.onclick = () => {
      if (orCheckbox.checked) {
        andCheckbox.checked = false;
      }
    };

    andCheckbox.onclick = () => {
      if (andCheckbox.checked) {
        orCheckbox.checked = false;
      }
    };

    const searchButton = document.createElement("button");
    searchButton.innerText = "Search";
    searchButton.classList.add("search-button");
    popup.appendChild(searchButton);

    searchButton.onclick = () => {
      const selectedKeywords = Array.from(keywordSelect.selectedOptions).map(
        (option) => option.value,
      );
      if (!selectedKeywords.length) return;

      const timeframe = timeframeSelect.value;
      const platform = platformSelect.value;
      const isOrSearch = orCheckbox.checked;
      const isAndSearch = andCheckbox.checked;

      let formattedKeywords = "";

      if (isOrSearch) {
        formattedKeywords = selectedKeywords
          .map((kw) => `"${kw.split(" ").join("+")}"`)
          .join("+OR+");
      } else if (isAndSearch) {
        formattedKeywords = selectedKeywords
          .map((kw) => kw.split(" ").join("+"))
          .join("+");
      } else {
        formattedKeywords = selectedKeywords
          .map((kw) => kw.split(" ").join("+"))
          .join("+");
      }

      openSearchWindow(platform, formattedKeywords, timeframe);
    };

    setTimeout(centerPopup, 0);
  });
};

export const addNewKeywordButton = (keywords) => {
  createButton("Add", "add-button", () => {
    const bg = document.createElement("div");
    bg.classList.add("bg");
    document.body.appendChild(bg);
    const popup = document.createElement("div");
    popup.classList.add("popup", "fancy-popup");
    document.body.appendChild(popup);

    const title = document.createElement("h2");
    title.classList.add("fancy-popup-title");
    title.innerText = "➕ Add Keywords";
    popup.appendChild(title);

    const closePopup = document.createElement("p");
    closePopup.classList.add("close-popup");
    closePopup.innerText = "X";
    popup.appendChild(closePopup);
    closePopup.onclick = () => {
      document.body.removeChild(bg);
      document.body.removeChild(popup);
    };
    bg.onclick = () => {
      document.body.removeChild(bg);
      document.body.removeChild(popup);
    };

    const centerPopup = () => {
      const popupWidth = popup.offsetWidth;
      const popupHeight = popup.offsetHeight;
      popup.style.left = `calc(50% - ${popupWidth / 2}px)`;
      popup.style.top = `calc(50% - ${popupHeight / 2}px)`;
    };

    const newKeywordInput = document.createElement("input");
    newKeywordInput.placeholder = "Enter keywords here";
    newKeywordInput.classList.add("new-keyword-input");
    popup.appendChild(newKeywordInput);
    const submitButton = document.createElement("button");
    submitButton.innerText = "Submit";
    submitButton.classList.add("submit-button");
    popup.appendChild(submitButton);

    submitButton.onclick = async () => {
      if (!newKeywordInput.value.trim()) return;
      const newKeywords = String(newKeywordInput.value)
        .toLowerCase()
        .split(",")
        .map((kw) => kw.trim())
        .filter(Boolean);
      const updatedKeywords = Array.from(
        new Set([...keywords.map((k) => k[0]), ...newKeywords]),
      );

      try {
        const response = await fetch(API_URL_UPDATE, {
          method: "POST",
          headers: fetchHeaders,
          body: JSON.stringify({ query: updatedKeywords }),
        });
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        await response.json();
        location.reload();
      } catch (error) {
        console.error("Error updating keywords:", error);
      }
    };

    setTimeout(centerPopup, 0);
  });
};
