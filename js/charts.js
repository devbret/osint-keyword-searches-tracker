export const renderDailyChart = (container, ctx, width) => {
  const height = 300;
  const margin = { top: 20, right: 30, bottom: 30, left: 40 };

  const xScale = d3
    .scaleTime()
    .domain(d3.extent(ctx.dates))
    .range([margin.left, width - margin.right]);

  const yScale = d3
    .scaleLinear()
    .domain([0, d3.max(ctx.counts)])
    .nice()
    .range([height - margin.bottom, margin.top]);

  const svg = d3
    .select(container)
    .append("svg")
    .attr("width", width)
    .attr("height", height);

  const xAxis = d3.axisBottom(xScale).tickFormat(d3.timeFormat("%Y-%m-%d"));
  const yAxis = d3.axisLeft(yScale);

  svg
    .append("g")
    .attr("transform", `translate(0,${height - margin.bottom})`)
    .call(xAxis)
    .selectAll("text")
    .attr("transform", "rotate(-45)")
    .style("text-anchor", "end");

  svg.append("g").attr("transform", `translate(${margin.left},0)`).call(yAxis);

  const line = d3
    .line()
    .x((d) => xScale(new Date(d[0])))
    .y((d) => yScale(d[1]));

  svg
    .append("path")
    .datum(ctx.normalizedActionsByDate)
    .attr("fill", "none")
    .attr("stroke", "steelblue")
    .attr("stroke-width", 2)
    .attr("d", line);

  svg
    .selectAll(".dot")
    .data(ctx.normalizedActionsByDate)
    .enter()
    .append("circle")
    .attr("cx", (d) => xScale(new Date(d[0])))
    .attr("cy", (d) => yScale(d[1]))
    .attr("r", 4)
    .attr("fill", "steelblue");

  yScale
    .domain([0, Math.max(d3.max(ctx.counts), d3.max(ctx.retrievedCounts))])
    .nice();

  const retrievedLine = d3
    .line()
    .x((d) => xScale(new Date(d[0])))
    .y((d) => yScale(d[1]));

  svg
    .append("path")
    .datum(ctx.normalizedRetrievedQueriesByDate)
    .attr("fill", "none")
    .attr("stroke", "green")
    .attr("stroke-width", 2)
    .attr("d", retrievedLine);

  svg
    .selectAll(".retrieved-dot")
    .data(ctx.normalizedRetrievedQueriesByDate)
    .enter()
    .append("circle")
    .attr("class", "retrieved-dot")
    .attr("cx", (d) => xScale(new Date(d[0])))
    .attr("cy", (d) => yScale(d[1]))
    .attr("r", 4)
    .attr("fill", "green");

  yScale
    .domain([
      0,
      Math.max(
        d3.max(ctx.counts),
        d3.max(ctx.retrievedCounts),
        d3.max(ctx.incrementedCounts),
      ),
    ])
    .nice();

  const incrementedLine = d3
    .line()
    .x((d) => xScale(new Date(d[0])))
    .y((d) => yScale(d[1]));

  svg
    .append("path")
    .datum(ctx.normalizedIncrementedClickByDate)
    .attr("fill", "none")
    .attr("stroke", "red")
    .attr("stroke-width", 2)
    .attr("d", incrementedLine);

  svg
    .selectAll(".incremented-dot")
    .data(ctx.normalizedIncrementedClickByDate)
    .enter()
    .append("circle")
    .attr("class", "incremented-dot")
    .attr("cx", (d) => xScale(new Date(d[0])))
    .attr("cy", (d) => yScale(d[1]))
    .attr("r", 4)
    .attr("fill", "red");

  yScale
    .domain([
      0,
      Math.max(
        d3.max(ctx.counts),
        d3.max(ctx.retrievedCounts),
        d3.max(ctx.incrementedCounts),
        d3.max(ctx.logFileCounts),
      ),
    ])
    .nice();

  const logFileLine = d3
    .line()
    .x((d) => xScale(new Date(d[0])))
    .y((d) => yScale(d[1]));

  svg
    .append("path")
    .datum(ctx.normalizedLogFileRetrievedByDate)
    .attr("fill", "none")
    .attr("stroke", "orange")
    .attr("stroke-width", 2)
    .attr("d", logFileLine);

  svg
    .selectAll(".logfile-dot")
    .data(ctx.normalizedLogFileRetrievedByDate)
    .enter()
    .append("circle")
    .attr("class", "logfile-dot")
    .attr("cx", (d) => xScale(new Date(d[0])))
    .attr("cy", (d) => yScale(d[1]))
    .attr("r", 4)
    .attr("fill", "orange");

  yScale
    .domain([
      0,
      Math.max(
        d3.max(ctx.counts),
        d3.max(ctx.retrievedCounts),
        d3.max(ctx.incrementedCounts),
        d3.max(ctx.logFileCounts),
        d3.max(ctx.keywordCounts),
      ),
    ])
    .nice();

  const keywordLine = d3
    .line()
    .x((d) => xScale(new Date(d[0])))
    .y((d) => yScale(d[1]));

  svg
    .append("path")
    .datum(ctx.normalizedKeywordAddedByDate)
    .attr("fill", "none")
    .attr("stroke", "purple")
    .attr("stroke-width", 2)
    .attr("d", keywordLine);

  svg
    .selectAll(".keyword-dot")
    .data(ctx.normalizedKeywordAddedByDate)
    .enter()
    .append("circle")
    .attr("class", "keyword-dot")
    .attr("cx", (d) => xScale(new Date(d[0])))
    .attr("cy", (d) => yScale(d[1]))
    .attr("r", 4)
    .attr("fill", "purple");

  yScale
    .domain([
      0,
      Math.max(
        d3.max(ctx.counts),
        d3.max(ctx.retrievedCounts),
        d3.max(ctx.incrementedCounts),
        d3.max(ctx.logFileCounts),
        d3.max(ctx.keywordCounts),
        d3.max(ctx.keywordDeletionCounts),
      ),
    ])
    .nice();

  const keywordDeletionLine = d3
    .line()
    .x((d) => xScale(new Date(d[0])))
    .y((d) => yScale(d[1]));

  svg
    .append("path")
    .datum(ctx.normalizedKeywordsDeletedByDate)
    .attr("fill", "none")
    .attr("stroke", "pink")
    .attr("stroke-width", 2)
    .attr("d", keywordDeletionLine);

  svg
    .selectAll(".keyword-deletion-dot")
    .data(ctx.normalizedKeywordsDeletedByDate)
    .enter()
    .append("circle")
    .attr("class", "keyword-deletion-dot")
    .attr("cx", (d) => xScale(new Date(d[0])))
    .attr("cy", (d) => yScale(d[1]))
    .attr("r", 4)
    .attr("fill", "pink");
};

export const renderPlatformActivityChart = (container, ctx, width) => {
  const platformCounts = d3.rollups(
    ctx.parsedData
      .filter(
        (d) =>
          d["specific action taken"] &&
          d["specific action taken"].includes("on platform:"),
      )
      .map((d) => {
        const match = d["specific action taken"].match(/on platform: (\w+)/);
        return match ? match[1] : null;
      })
      .filter(Boolean),
    (v) => v.length,
    (d) => d,
  );

  platformCounts.sort((a, b) => b[1] - a[1]);

  const barHeight = 300;
  const barMargin = { top: 20, right: 30, bottom: 50, left: 50 };

  const barXScale = d3
    .scaleBand()
    .domain(platformCounts.map((d) => d[0]))
    .range([barMargin.left, width - barMargin.right])
    .padding(0.1);

  const barYScale = d3
    .scaleLinear()
    .domain([0, d3.max(platformCounts, (d) => d[1])])
    .nice()
    .range([barHeight - barMargin.bottom, barMargin.top]);

  const barSvg = d3
    .select(container)
    .append("svg")
    .attr("width", width)
    .attr("height", barHeight);

  const barXAxis = d3.axisBottom(barXScale);
  const barYAxis = d3.axisLeft(barYScale);

  barSvg
    .append("g")
    .attr("transform", `translate(0,${barHeight - barMargin.bottom})`)
    .call(barXAxis)
    .selectAll("text")
    .attr("transform", "rotate(-45)")
    .style("text-anchor", "end");

  barSvg
    .append("g")
    .attr("transform", `translate(${barMargin.left},0)`)
    .call(barYAxis);

  barSvg
    .selectAll(".bar")
    .data(platformCounts)
    .enter()
    .append("rect")
    .attr("class", "bar")
    .attr("x", (d) => barXScale(d[0]))
    .attr("y", (d) => barYScale(d[1]))
    .attr("width", barXScale.bandwidth())
    .attr("height", (d) => barHeight - barMargin.bottom - barYScale(d[1]))
    .attr("fill", "steelblue");

  barSvg
    .selectAll(".label")
    .data(platformCounts)
    .enter()
    .append("text")
    .attr("x", (d) => barXScale(d[0]) + barXScale.bandwidth() / 2)
    .attr("y", (d) => barYScale(d[1]) - 5)
    .attr("text-anchor", "middle")
    .text((d) => d[1]);
};

export const renderTopSearchesChart = (container, ctx, width) => {
  const topSearchesPlatformCounts = d3.rollups(
    ctx.parsedData
      .filter((dataRow) =>
        dataRow["specific action taken"].includes(
          "Incremented click count for:",
        ),
      )
      .map((dataRow) => {
        const match = dataRow["specific action taken"].match(
          /Incremented click count for: (.*?) on platform: (.*?)$/,
        );
        return match ? { keyword: match[1], platform: match[2] } : null;
      })
      .filter(Boolean),
    (group) => group.length,
    (data) => data.keyword,
    (data) => data.platform,
  );

  let topSearchesStackableData = topSearchesPlatformCounts.map(
    ([keyword, platformData]) => {
      const row = { keyword };
      platformData.forEach(([platform, count]) => {
        row[platform] = count;
      });
      return row;
    },
  );

  topSearchesStackableData = topSearchesStackableData
    .sort((a, b) => {
      const sumA = Object.keys(a)
        .filter((key) => key !== "keyword")
        .reduce((sum, platform) => sum + a[platform], 0);
      const sumB = Object.keys(b)
        .filter((key) => key !== "keyword")
        .reduce((sum, platform) => sum + b[platform], 0);
      return sumB - sumA;
    })
    .slice(0, 33);

  const topSearchesPlatforms = Array.from(
    new Set(
      topSearchesStackableData.flatMap((row) =>
        Object.keys(row).filter((key) => key !== "keyword"),
      ),
    ),
  );

  const topSearchesChartHeight = 400;
  const topSearchesMargin = {
    top: 20,
    right: 30,
    bottom: 100,
    left: 50,
  };

  const topSearchesXScale = d3
    .scaleBand()
    .domain(topSearchesStackableData.map((d) => d.keyword))
    .range([topSearchesMargin.left, width - topSearchesMargin.right])
    .padding(0.1);

  const topSearchesYScale = d3
    .scaleLinear()
    .domain([
      0,
      d3.max(topSearchesStackableData, (d) =>
        topSearchesPlatforms.reduce(
          (sum, platform) => sum + (d[platform] || 0),
          0,
        ),
      ),
    ])
    .nice()
    .range([
      topSearchesChartHeight - topSearchesMargin.bottom,
      topSearchesMargin.top,
    ]);

  const topSearchesColorScale = d3
    .scaleOrdinal()
    .domain(topSearchesPlatforms)
    .range(d3.schemeTableau10);

  const topSearchesSvg = d3
    .select(container)
    .append("svg")
    .attr("width", width)
    .attr("height", topSearchesChartHeight);

  const topSearchesStack = d3.stack().keys(topSearchesPlatforms);
  const topSearchesStackedData = topSearchesStack(topSearchesStackableData);

  topSearchesSvg
    .append("g")
    .attr(
      "transform",
      `translate(0,${topSearchesChartHeight - topSearchesMargin.bottom})`,
    )
    .call(d3.axisBottom(topSearchesXScale).tickSizeOuter(0))
    .selectAll("text")
    .attr("transform", "rotate(-45)")
    .style("text-anchor", "end");

  topSearchesSvg
    .append("g")
    .attr("transform", `translate(${topSearchesMargin.left},0)`)
    .call(d3.axisLeft(topSearchesYScale).ticks(null, "s"));

  topSearchesSvg
    .selectAll(".layer")
    .data(topSearchesStackedData)
    .enter()
    .append("g")
    .attr("fill", (d) => topSearchesColorScale(d.key))
    .selectAll("rect")
    .data((d) => d)
    .enter()
    .append("rect")
    .attr("x", (d) => topSearchesXScale(d.data.keyword))
    .attr("y", (d) => topSearchesYScale(d[1]))
    .attr("height", (d) => topSearchesYScale(d[0]) - topSearchesYScale(d[1]))
    .attr("width", topSearchesXScale.bandwidth());

  const topSearchesLegend = topSearchesSvg
    .selectAll(".legend")
    .data(topSearchesPlatforms)
    .enter()
    .append("g")
    .attr(
      "transform",
      (d, i) =>
        `translate(${
          width - topSearchesMargin.right - 100
        }, ${topSearchesMargin.top + i * 20})`,
    );

  topSearchesLegend
    .append("rect")
    .attr("width", 15)
    .attr("height", 15)
    .attr("fill", (d) => topSearchesColorScale(d));

  topSearchesLegend
    .append("text")
    .attr("x", 20)
    .attr("y", 12)
    .style("text-anchor", "start")
    .text((d) => d);
};

export const renderHourlyHeatmap = (container, ctx, width) => {
  const hourlyActivity = d3.rollups(
    ctx.parsedData,
    (v) => v.length,
    (d) => {
      const dateTime = new Date(d["date and time"]);
      return `${dateTime.getDay()}-${dateTime.getHours()}`;
    },
  );

  const heatmapData = Array.from({ length: 7 }, () => Array(24).fill(0));

  hourlyActivity.forEach(([key, count]) => {
    const [day, hour] = key.split("-").map(Number);
    heatmapData[day][hour] = count;
  });

  const heatmapHeight = 300;
  const heatmapMargin = {
    top: 10,
    right: 30,
    bottom: 30,
    left: 40,
  };

  const heatmapX = d3
    .scaleBand()
    .domain(d3.range(24))
    .range([heatmapMargin.left, width - heatmapMargin.right])
    .padding(0.05);

  const heatmapY = d3
    .scaleBand()
    .domain(d3.range(7))
    .range([heatmapMargin.top, heatmapHeight - heatmapMargin.bottom])
    .padding(0.05);

  const heatmapColor = d3
    .scaleSequential(d3.interpolateOranges)
    .domain([0, d3.max(heatmapData.flat())]);

  const heatmapSvg = d3
    .select(container)
    .append("svg")
    .attr("width", width)
    .attr("height", heatmapHeight);

  heatmapSvg
    .selectAll("rect")
    .data(
      heatmapData.flatMap((row, day) =>
        row.map((count, hour) => ({ day, hour, count })),
      ),
    )
    .enter()
    .append("rect")
    .attr("x", (d) => heatmapX(d.hour))
    .attr("y", (d) => heatmapY(d.day))
    .attr("width", heatmapX.bandwidth())
    .attr("height", heatmapY.bandwidth())
    .attr("fill", (d) => heatmapColor(d.count));

  heatmapSvg
    .append("g")
    .attr("transform", `translate(0,${heatmapHeight - heatmapMargin.bottom})`)
    .call(d3.axisBottom(heatmapX).tickFormat((d) => `${d}:00`));

  heatmapSvg
    .append("g")
    .attr("transform", `translate(${heatmapMargin.left},0)`)
    .call(
      d3
        .axisLeft(heatmapY)
        .tickFormat(
          (d) => ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d],
        ),
    );
};

export const renderCalendarHeatmap = (container, ctx, width) => {
  const dateCountMap = new Map(
    ctx.normalizedActionsByDate.map(([date, count]) => [date, count]),
  );

  const calColor = d3
    .scaleSequential(d3.interpolateGreens)
    .domain([
      0,
      d3.max(ctx.normalizedActionsByDate, ([, count]) => count) || 1,
    ]);

  const calMargin = { top: 30, right: 30, bottom: 20, left: 40 };
  const minCellH = Math.ceil((260 - calMargin.top - calMargin.bottom) / 7);

  const calMonthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const calDayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const dataStartYear = ctx.minDate.getFullYear();
  const dataEndYear = ctx.maxDate.getFullYear();

  for (let year = dataStartYear; year <= dataEndYear; year++) {
    const yearStart = new Date(year, 0, 1);
    yearStart.setDate(yearStart.getDate() - yearStart.getDay());

    const yearEnd = new Date(year, 11, 31);
    yearEnd.setDate(yearEnd.getDate() + (6 - yearEnd.getDay()));

    const yearDays = [];
    const yCur = new Date(yearStart);
    while (yCur <= yearEnd) {
      const ds = yCur.toISOString().split("T")[0];
      const dayIndex = Math.round((yCur - yearStart) / 86400000);
      yearDays.push({
        ds,
        count: dateCountMap.get(ds) || 0,
        week: Math.floor(dayIndex / 7),
        dow: yCur.getDay(),
        month: yCur.getMonth(),
        dayOfMonth: yCur.getDate(),
      });
      yCur.setDate(yCur.getDate() + 1);
    }

    const numWeeks = yearDays[yearDays.length - 1].week + 1;
    const cellW = Math.max(
      Math.floor((width - calMargin.left - calMargin.right) / numWeeks),
      Math.ceil(675 / numWeeks),
    );
    const cellH = Math.max(cellW, minCellH);
    const svgHeight = cellH * 7 + calMargin.top + calMargin.bottom;

    const yearDiv = document.createElement("div");
    container.appendChild(yearDiv);

    const yearSvg = d3
      .select(yearDiv)
      .append("svg")
      .attr("width", width)
      .attr("height", svgHeight);

    yearSvg
      .append("text")
      .attr("x", 0)
      .attr("y", 14)
      .style("font-size", "13px")
      .style("font-weight", "bold")
      .text(year);

    yearDays
      .filter((d) => d.dayOfMonth === 1)
      .forEach((d) => {
        yearSvg
          .append("text")
          .attr("x", calMargin.left + d.week * cellW)
          .attr("y", calMargin.top - 6)
          .style("font-size", "10px")
          .text(calMonthNames[d.month]);
      });

    calDayLabels.forEach((label, i) => {
      if (i % 2 === 1) {
        yearSvg
          .append("text")
          .attr("x", calMargin.left - 4)
          .attr("y", calMargin.top + i * cellH + cellH / 2)
          .attr("text-anchor", "end")
          .attr("dominant-baseline", "middle")
          .style("font-size", "10px")
          .text(label);
      }
    });

    yearSvg
      .selectAll(".cal-cell-" + year)
      .data(yearDays)
      .enter()
      .append("rect")
      .attr("class", "cal-cell")
      .attr("x", (d) => calMargin.left + d.week * cellW)
      .attr("y", (d) => calMargin.top + d.dow * cellH)
      .attr("width", Math.max(1, cellW - 2))
      .attr("height", Math.max(1, cellH - 2))
      .attr("rx", 2)
      .attr("fill", (d) => (d.count === 0 ? "#ebedf0" : calColor(d.count)))
      .append("title")
      .text((d) => `${d.ds}: ${d.count} action${d.count !== 1 ? "s" : ""}`);
  }
};
