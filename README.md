# Bar Chart Visualization — FreeCodeCamp Project

This project is a **D3.js bar chart** built to fulfill the FreeCodeCamp *Data Visualization Certification* requirements.

It visualizes U.S. Gross Domestic Product (GDP) data as a bar chart. Each bar represents a quarter, with its height proportional to GDP, and interactive tooltips provide additional details.

---

## 🎯 User Stories Implemented

1. **Title** with `id="title"`
2. **X-axis** rendered as a `<g>` element with `id="x-axis"`
3. **Y-axis** rendered as a `<g>` element with `id="y-axis"`
4. Both axes include tick labels with `class="tick"`
5. Bars rendered as `<rect>` elements with `class="bar"`
6. Each bar includes `data-date` and `data-gdp` attributes
7. Bars are ordered to match the dataset
8. Heights of bars accurately represent GDP values
9. Bars align with x-axis dates and y-axis values
10. Interactive **tooltip** with `id="tooltip"` on hover
11. Tooltip includes `data-date` corresponding to the active bar

---

## 📊 Dataset Used

- **U.S. GDP Data**: [GDP-data.json](https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/GDP-data.json)

---

## 🛠️ Tech Stack

- **D3.js v7** (visualization & axes)
- **HTML5 / CSS3** (structure & styling)
- **JavaScript (ES6)**

---

## 🚀 How to Run

1. Clone this repo or copy the `index.html` file.
2. Open `index.html` in a browser.
3. The bar chart will render automatically with data fetched from FCC’s dataset.
4. Hover over any bar to view date and GDP values in the tooltip.

---

## ✅ Tests

FreeCodeCamp’s testing bundle is included:

```html
<script src="https://cdn.freecodecamp.org/testable-projects-fcc/v1/bundle.js"></script>
```

Open the FCC test suite from the browser extension or CodePen to verify all tests pass.

---

## 📸 Preview

The bar chart includes:

- Bars representing quarterly GDP values
- Labeled x-axis (years/quarters)
- Labeled y-axis (GDP in billions)
- Tooltip showing date and GDP when hovering over a bar

---

## 📜 License

This project is for educational purposes under the FreeCodeCamp curriculum.
👨‍💻 **Author**: Modaka Mahanyele
