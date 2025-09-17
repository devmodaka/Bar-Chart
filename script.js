const chart = document.getElementById("chart");

const w = 700;
const h = 400;
const padding = 60;

const dataset = d3.json(
    "https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/GDP-data.json"
).then(data => {
    const dataset = data.data;

    const date = dataset.map(d => new Date(d[0]));
    const gdp = dataset.map(d => d[1]);

    const xScale = d3
    .scaleTime()
    .domain([d3.min(date), d3.max(date)])
    .range([padding, w - padding]);

    const yScale = d3
        .scaleLinear()
        .domain([0, d3.max(gdp)])
        .range([h - padding, padding]);

    const svg = d3
        .select("#chart")
        .append("svg")
        .attr("width", w)
        .attr("height", h);

    svg
        .selectAll("rect")
        .data(dataset)
        .enter()
        .append("rect")
        .attr("x", d => xScale(new Date(d[0])))
        .attr("y", d => yScale((d[1])))
        .attr("width", (w - 2 * padding) / dataset.length)
        .attr("height", d => h - padding - yScale(d[1]))
        .attr("fill", "#724e8f")
        .attr("class", "bar")
        .attr("data-date", d => d[0])
        .attr("data-gdp", d => d[1]);

    const tooltip = d3.select("#chart")
        .append("div")
        .style("position", "absolute")
        .style("visibility", "hidden")
        .style("background-color", "lightgrey")
        .style("padding", "5px 10px")
        .style("border-radius", "5px")
        .style("color", "black")
        .style("font-size", "12px")
        .style("pointer-events", "none")
        .style("z-index", "10")
        .style("box-shadow", "rgba(14, 30, 37, 0.12) 0px 2px 4px 0px, rgba(14, 30, 37, 0.32) 0px 2px 16px 0px;");


    d3.selectAll(".bar")
        .on("mouseover", function(event, d) {
            tooltip.style("visibility", "visible")
                .attr("data-date", d[0])
                .attr("data-gdp", d[1])
                .html(`Year: ${d[0]} <br> GDP: ${d[1]} Billion`)
                .attr("id", "tooltip");
        })
        .on("mousemove", function(event) {
            tooltip.style("top", (event.pageY - 10) + "px")
                .style("left", (event.pageX + 10) + "px");
        })
        .on("mouseout", function() {
            tooltip.style("visibility", "hidden");
        });

    const xAxis = d3.axisBottom(xScale);
    const yAxis = d3.axisLeft(yScale);

    svg
        .append("g")
        .attr("transform", `translate(0, ${h - padding})`)
        .attr("id", "x-axis")
        .call(xAxis);

    svg
        .append("text")
        .attr("x", w / 2)
        .attr("y", h - 20)
        .attr("text-anchor", "middle")
        .style("font-size", "14px")
        .text("Year");

    svg
        .append("g")
        .attr("transform", `translate(${padding}, 0)`)
        .attr("id", "y-axis")
        .call(yAxis);

    svg
        .append("text")
        .attr("transform", "rotate(-90)")
        .attr("x", -h / 2)
        .attr("y", 15)
        .attr("text-anchor", "middle")
        .style("font-size", "14px")
        .text("GDP (Billions USD)");

    svg
        .append("text")
        .attr("x", w / 2)
        .attr("y", padding / 2)
        .attr("text-anchor", "middle")
        .style("font-size", "18px")
        .style("font-weight", "bold")
        .text("United States GDP (1947–2015)");
});


