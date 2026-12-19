import { API_URL_GET_LOGS } from "./config.js";
import { createButton } from "./dom.js";
import {
  renderCalendarHeatmap,
  renderDailyChart,
  renderHourlyHeatmap,
  renderPlatformActivityChart,
  renderTopSearchesChart,
} from "./charts.js";

const generateDateRange = (startDate, endDate) => {
  const dateRange = [];
  let currentDate = new Date(startDate);
  while (currentDate <= endDate) {
    dateRange.push(new Date(currentDate));
    currentDate.setDate(currentDate.getDate() + 1);
  }
  return dateRange;
};

const normalizeByDate = (rollups, fullDateRange) => {
  const normalized = fullDateRange.map((date) => {
    const dateString = date.toISOString().split("T")[0];
    const existingEntry = rollups.find((d) => d[0] === dateString);
    return existingEntry ? existingEntry : [dateString, 0];
  });
  normalized.sort((a, b) => new Date(a[0]) - new Date(b[0]));
  return normalized;
};

const addStatsButton = () => {
  createButton("Stats", "stats-button", () => {
    const bg = document.createElement("div");
    bg.classList.add("bg");
    document.body.appendChild(bg);

    const popup = document.createElement("div");
    popup.classList.add("popup", "fancy-popup", "stats-popup");
    document.body.appendChild(popup);
    popup.style.left = `${window.innerWidth / 2 - 400}px`;

    const title = document.createElement("h2");
    title.classList.add("fancy-popup-title");
    title.innerText = "📊 Stats";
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

    const popupContainer = document.createElement("div");
    popupContainer.id = "popupContainer";
    popup.appendChild(popupContainer);

    fetch(API_URL_GET_LOGS)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        const parsedData = d3.csvParse(data.log_data);

        const [minDate, maxDate] = d3.extent(
          parsedData,
          (d) => new Date(d["date and time"].split(" ")[0]),
        );

        const fullDateRange = generateDateRange(minDate, maxDate);

        const actionsByDate = d3.rollups(
          parsedData,
          (v) => v.length,
          (d) => d["date and time"].split(" ")[0],
        );

        const normalizedActionsByDate = normalizeByDate(
          actionsByDate,
          fullDateRange,
        );

        const dates = normalizedActionsByDate.map((d) => new Date(d[0]));
        const counts = normalizedActionsByDate.map((d) => d[1]);

        const logFileRetrievedData = parsedData.filter(
          (d) =>
            d["specific action taken"] === "Log file retrieved successfully",
        );

        const logFileRetrievedByDate = d3.rollups(
          logFileRetrievedData,
          (v) => v.length,
          (d) => d["date and time"].split(" ")[0],
        );

        const normalizedLogFileRetrievedByDate = normalizeByDate(
          logFileRetrievedByDate,
          fullDateRange,
        );

        const logFileCounts = normalizedLogFileRetrievedByDate.map((d) => d[1]);

        const retrievedQueriesData = parsedData.filter(
          (d) => d["specific action taken"] === "Retrieved queries",
        );

        const retrievedQueriesByDate = d3.rollups(
          retrievedQueriesData,
          (v) => v.length,
          (d) => d["date and time"].split(" ")[0],
        );

        const normalizedRetrievedQueriesByDate = normalizeByDate(
          retrievedQueriesByDate,
          fullDateRange,
        );

        const retrievedCounts = normalizedRetrievedQueriesByDate.map(
          (d) => d[1],
        );

        const incrementedClickData = parsedData.filter((d) =>
          d["specific action taken"].startsWith("Incremented click count for"),
        );

        const incrementedClickByDate = d3.rollups(
          incrementedClickData,
          (v) => v.length,
          (d) => d["date and time"].split(" ")[0],
        );

        const normalizedIncrementedClickByDate = normalizeByDate(
          incrementedClickByDate,
          fullDateRange,
        );

        const incrementedCounts = normalizedIncrementedClickByDate.map(
          (d) => d[1],
        );

        const keywordAddedData = parsedData.filter(
          (d) =>
            d["type of action"] === "update_queries" &&
            d["specific action taken"] !== "[]",
        );

        const keywordAddedByDate = d3.rollups(
          keywordAddedData,
          (v) => v.length,
          (d) => d["date and time"].split(" ")[0],
        );

        const normalizedKeywordAddedByDate = normalizeByDate(
          keywordAddedByDate,
          fullDateRange,
        );

        const keywordCounts = normalizedKeywordAddedByDate.map((d) => d[1]);

        const keywordDeletedData = parsedData.filter(
          (d) => d["type of action"] === "delete_query",
        );

        const keywordsDeletedByDate = d3.rollups(
          keywordDeletedData,
          (v) => v.length,
          (d) => d["date and time"].split(" ")[0],
        );

        const normalizedKeywordsDeletedByDate = normalizeByDate(
          keywordsDeletedByDate,
          fullDateRange,
        );

        const keywordDeletionCounts = normalizedKeywordsDeletedByDate.map(
          (d) => d[1],
        );

        const ctx = {
          parsedData,
          minDate,
          maxDate,
          actionsByDate,
          normalizedActionsByDate,
          dates,
          counts,
          normalizedLogFileRetrievedByDate,
          logFileCounts,
          normalizedRetrievedQueriesByDate,
          retrievedCounts,
          normalizedIncrementedClickByDate,
          incrementedCounts,
          normalizedKeywordAddedByDate,
          keywordCounts,
          normalizedKeywordsDeletedByDate,
          keywordDeletionCounts,
        };

        const statsContainer = document.createElement("div");
        statsContainer.id = "statsContainer";
        popupContainer.appendChild(statsContainer);

        statsContainer.innerHTML += "<h2>Number Of Actions Daily</h2>";

        actionsByDate.sort((a, b) => new Date(a[0]) - new Date(b[0]));

        const availableWidth = popup.clientWidth - 46;

        renderDailyChart(statsContainer, ctx, availableWidth);

        const legendContainer = document.createElement("div");
        legendContainer.id = "legendContainer";
        legendContainer.style.display = "flex";
        legendContainer.style.justifyContent = "space-around";
        legendContainer.style.alignItems = "center";
        legendContainer.style.margin = "10px 0px";
        statsContainer.appendChild(legendContainer);

        const legendItems = [
          { color: "steelblue", label: "Total" },
          { color: "green", label: "Loads" },
          { color: "red", label: "Queries" },
          { color: "orange", label: "Stats" },
          { color: "purple", label: "Added" },
          { color: "pink", label: "Deleted" },
        ];

        legendContainer.innerHTML = "";
        legendItems.forEach((item) => {
          const legendItem = document.createElement("div");
          legendItem.style.display = "flex";
          legendItem.style.alignItems = "center";
          legendItem.style.marginRight = "10px";

          const colorBox = document.createElement("div");
          colorBox.style.width = "20px";
          colorBox.style.height = "20px";
          colorBox.style.backgroundColor = item.color;
          colorBox.style.marginRight = "8px";
          legendItem.appendChild(colorBox);

          const label = document.createElement("span");
          label.textContent = item.label;
          label.style.fontSize = "12px";
          legendItem.appendChild(label);

          legendContainer.appendChild(legendItem);
        });

        const statsContainerPlatformActivity = document.createElement("div");
        statsContainerPlatformActivity.id = "statsContainerPlatformActivity";
        popupContainer.appendChild(statsContainerPlatformActivity);

        statsContainerPlatformActivity.innerHTML +=
          "<h2>Activity By Platform</h2>";

        renderPlatformActivityChart(
          statsContainerPlatformActivity,
          ctx,
          availableWidth,
        );

        const topSearchesContainer = document.createElement("div");
        topSearchesContainer.id = "topSearchesContainer";
        popupContainer.appendChild(topSearchesContainer);

        topSearchesContainer.innerHTML += "<h2>Top Searches</h2>";

        renderTopSearchesChart(topSearchesContainer, ctx, availableWidth);

        const statsContainerHourlyActivity = document.createElement("div");
        statsContainerHourlyActivity.id = "statsContainerHourlyActivity";
        popupContainer.appendChild(statsContainerHourlyActivity);

        statsContainerHourlyActivity.innerHTML += "<h2>Hourly Activity</h2>";

        renderHourlyHeatmap(statsContainerHourlyActivity, ctx, availableWidth);

        const calendarContainer = document.createElement("div");
        calendarContainer.id = "calendarHeatmapContainer";
        popupContainer.appendChild(calendarContainer);

        calendarContainer.innerHTML += "<h2>Daily Activity</h2>";

        renderCalendarHeatmap(calendarContainer, ctx, availableWidth);
      })
      .catch((error) => {
        console.error("Error fetching log data:", error);
        statsContainer.innerHTML =
          "<p>Failed to fetch stats. Check console for errors.</p>";
      });
  });
};

export { addStatsButton };
