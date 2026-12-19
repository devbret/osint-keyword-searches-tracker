import { deleteKeyword, incrementClickCount } from "./api.js";
import { updateClicksCount, updateKeywordsCount } from "./dom.js";

export const createKeywordList = (keywords) => {
  const listElem = document.querySelector("ul");
  keywords.forEach((keyword) => {
    const [keywordText, clickCount] = keyword;
    const formattedKeyword = keywordText.split(" ").join("+");
    const innerLineItemElem = document.createElement("li");
    innerLineItemElem.innerHTML = `
                        <p><span class="keyword">${keywordText}</span>
                        <span class="click-count">${clickCount} clicks</span>
                        <span class="bucket">
                            <a href="https://www.google.com/search?q=${formattedKeyword}" target="_blank" class="platform">Google</a>
                            <span class="search"><a href="https://www.google.com/search?q=${formattedKeyword}&tbs=qdr:h" target="_blank">H</a></span>
                            <span class="search"><a href="https://www.google.com/search?q=${formattedKeyword}&tbs=qdr:d" target="_blank">D</a></span>
                            <span class="search"><a href="https://www.google.com/search?q=${formattedKeyword}&tbs=qdr:w" target="_blank">W</a></span>
                            <span class="search"><a href="https://www.google.com/search?q=${formattedKeyword}&tbs=qdr:m" target="_blank">M</a></span>
                        </span> 
                        <span class="bucket">
                            <a href="https://www.youtube.com/results?search_query=${formattedKeyword}" target="_blank" class="platform">YouTube</a>
                            <span class="search"><a href="https://www.youtube.com/results?search_query=${formattedKeyword}&sp=EgIIAQ%253D%253D" target="_blank">H</a></span>
                            <span class="search"><a href="https://www.youtube.com/results?search_query=${formattedKeyword}&sp=EgIIAg%253D%253D" target="_blank">D</a></span>
                            <span class="search"><a href="https://www.youtube.com/results?search_query=${formattedKeyword}&sp=EgQIAxAB" target="_blank">W</a></span>
                            <span class="search"><a href="https://www.youtube.com/results?search_query=${formattedKeyword}&sp=EgQIBBAB" target="_blank">M</a></span>
                        </span> 
                        <span class="bucket">
                            <a href="https://old.reddit.com/search/?q=${formattedKeyword}" target="_blank" class="platform">Reddit</a>
                            <span class="search"><a href="https://old.reddit.com/search/?q=${formattedKeyword}&t=hour" target="_blank">H</a></span>
                            <span class="search"><a href="https://old.reddit.com/search/?q=${formattedKeyword}&t=day" target="_blank">D</a></span>
                            <span class="search"><a href="https://old.reddit.com/search/?q=${formattedKeyword}&t=week" target="_blank">W</a></span>
                            <span class="search"><a href="https://old.reddit.com/search/?q=${formattedKeyword}&t=month" target="_blank">M</a></span>
                        </span> 
                        <span class="bucket">
                            <a href="https://bsky.app/search?q=${formattedKeyword}" target="_blank" class="platform">Bluesky</a> 
                            <span class="search"><a href="https://bsky.app/search?q=${formattedKeyword}" target="_blank">T</a></span>
                        </span></p>
                        <p class="close-keyword">X</p>
                    `;
    listElem.appendChild(innerLineItemElem);
    innerLineItemElem
      .querySelector(".close-keyword")
      .addEventListener("click", () =>
        deleteKeyword(keywordText, innerLineItemElem),
      );

    innerLineItemElem.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", async () => {
        const platformLink = a.closest(".bucket")?.querySelector(".platform");

        const platform = platformLink
          ? platformLink.innerText.trim()
          : "Unknown";

        await incrementClickCount(keywordText, platform);
      });
    });
  });
};

export const addKeywordSearchFunctionality = () => {
  let totalClicks = 0;
  document.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      totalClicks += 1;
      updateClicksCount(totalClicks);
    });
  });

  const searchBar = document.createElement("input");
  searchBar.placeholder = "Search keywords here";
  searchBar.classList.add("search-bar");
  document.body.appendChild(searchBar);

  searchBar.addEventListener("input", () => {
    const searchValue = searchBar.value.toLowerCase();
    const keywordsToSearch = document.querySelectorAll(".keyword");
    let totalDisplayedKeywords = 0;
    keywordsToSearch.forEach((keywordElem) => {
      const keywordText = keywordElem.innerText.toLowerCase();
      const parentElem = keywordElem.parentElement.parentElement;
      if (keywordText.includes(searchValue)) {
        parentElem.style.display = "inline";
        totalDisplayedKeywords += 1;
      } else {
        parentElem.style.display = "none";
      }
    });
    updateKeywordsCount(totalDisplayedKeywords);
  });
};
