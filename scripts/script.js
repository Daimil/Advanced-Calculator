const state = {
  expression: "",
  memory: 0,
  history: JSON.parse(localStorage.getItem("advacalc-history") || "[]"),
  activeCategory: "temperature"
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const basicExpression = $("#basicExpression");
const basicResult = $("#basicResult");
const viewTitle = $("#viewTitle");
const historyList = $("#historyList");

const categories = {
  temperature: {
    name: "Temperature",
    icon: "🌡️",
    description: "Convert between Fahrenheit, Celsius, and Kelvin.",
    tools: {
      fToC: {
        label: "Fahrenheit to Celsius",
        fields: [{ id: "value", label: "Temperature in °F", placeholder: "e.g. 98.6" }],
        calculate: ({ value }) => ({
          result: `${formatNumber((value - 32) * 5 / 9)} °C`,
          formula: `(°F − 32) × 5/9`
        })
      },
      cToF: {
        label: "Celsius to Fahrenheit",
        fields: [{ id: "value", label: "Temperature in °C", placeholder: "e.g. 37" }],
        calculate: ({ value }) => ({
          result: `${formatNumber(value * 9 / 5 + 32)} °F`,
          formula: `(°C × 9/5) + 32`
        })
      },
      cToK: {
        label: "Celsius to Kelvin",
        fields: [{ id: "value", label: "Temperature in °C", placeholder: "e.g. 25" }],
        calculate: ({ value }) => ({
          result: `${formatNumber(value + 273.15)} K`,
          formula: `°C + 273.15`
        })
      },
      kToC: {
        label: "Kelvin to Celsius",
        fields: [{ id: "value", label: "Temperature in K", placeholder: "e.g. 300" }],
        calculate: ({ value }) => ({
          result: `${formatNumber(value - 273.15)} °C`,
          formula: `K − 273.15`
        })
      }
    }
  },
  length: {
    name: "Length",
    icon: "📏",
    description: "Convert common metric and imperial length units.",
    tools: {
      kmToMi: {
        label: "Kilometers to Miles",
        fields: [{ id: "value", label: "Kilometers", placeholder: "e.g. 10" }],
        calculate: ({ value }) => ({ result: `${formatNumber(value * 0.621371)} mi`, formula: `km × 0.621371` })
      },
      miToKm: {
        label: "Miles to Kilometers",
        fields: [{ id: "value", label: "Miles", placeholder: "e.g. 5" }],
        calculate: ({ value }) => ({ result: `${formatNumber(value * 1.609344)} km`, formula: `mi × 1.609344` })
      },
      mToFt: {
        label: "Meters to Feet",
        fields: [{ id: "value", label: "Meters", placeholder: "e.g. 2" }],
        calculate: ({ value }) => ({ result: `${formatNumber(value * 3.28084)} ft`, formula: `m × 3.28084` })
      },
      inToCm: {
        label: "Inches to Centimeters",
        fields: [{ id: "value", label: "Inches", placeholder: "e.g. 12" }],
        calculate: ({ value }) => ({ result: `${formatNumber(value * 2.54)} cm`, formula: `in × 2.54` })
      }
    }
  },
  weight: {
    name: "Weight & Mass",
    icon: "⚖️",
    description: "Convert between kilograms, pounds, grams, and ounces.",
    tools: {
      kgToLb: {
        label: "Kilograms to Pounds",
        fields: [{ id: "value", label: "Kilograms", placeholder: "e.g. 70" }],
        calculate: ({ value }) => ({ result: `${formatNumber(value * 2.2046226218)} lb`, formula: `kg × 2.2046226218` })
      },
      lbToKg: {
        label: "Pounds to Kilograms",
        fields: [{ id: "value", label: "Pounds", placeholder: "e.g. 150" }],
        calculate: ({ value }) => ({ result: `${formatNumber(value / 2.2046226218)} kg`, formula: `lb ÷ 2.2046226218` })
      },
      gToOz: {
        label: "Grams to Ounces",
        fields: [{ id: "value", label: "Grams", placeholder: "e.g. 500" }],
        calculate: ({ value }) => ({ result: `${formatNumber(value * 0.035274)} oz`, formula: `g × 0.035274` })
      }
    }
  },
  area: {
    name: "Area",
    icon: "▱",
    description: "Calculate and convert common area measurements.",
    tools: {
      rectangle: {
        label: "Rectangle Area",
        fields: [
          { id: "length", label: "Length", placeholder: "e.g. 12" },
          { id: "width", label: "Width", placeholder: "e.g. 8" }
        ],
        calculate: ({ length, width }) => ({ result: `${formatNumber(length * width)} square units`, formula: `length × width` })
      },
      circle: {
        label: "Circle Area",
        fields: [{ id: "radius", label: "Radius", placeholder: "e.g. 5" }],
        calculate: ({ radius }) => ({ result: `${formatNumber(Math.PI * radius ** 2)} square units`, formula: `π × radius²` })
      },
      sqFtToSqM: {
        label: "Square Feet to Square Meters",
        fields: [{ id: "value", label: "Square feet", placeholder: "e.g. 1000" }],
        calculate: ({ value }) => ({ result: `${formatNumber(value * 0.092903)} m²`, formula: `ft² × 0.092903` })
      },
      acreToSqFt: {
        label: "Acres to Square Feet",
        fields: [{ id: "value", label: "Acres", placeholder: "e.g. 1" }],
        calculate: ({ value }) => ({ result: `${formatNumber(value * 43560)} ft²`, formula: `acres × 43,560` })
      }
    }
  },
  volume: {
    name: "Volume",
    icon: "🧪",
    description: "Convert liquid and solid volume measurements.",
    tools: {
      lToGal: {
        label: "Liters to US Gallons",
        fields: [{ id: "value", label: "Liters", placeholder: "e.g. 10" }],
        calculate: ({ value }) => ({ result: `${formatNumber(value * 0.264172)} gal`, formula: `L × 0.264172` })
      },
      galToL: {
        label: "US Gallons to Liters",
        fields: [{ id: "value", label: "Gallons", placeholder: "e.g. 5" }],
        calculate: ({ value }) => ({ result: `${formatNumber(value * 3.785411784)} L`, formula: `gal × 3.785411784` })
      },
      mlToCup: {
        label: "Milliliters to US Cups",
        fields: [{ id: "value", label: "Milliliters", placeholder: "e.g. 250" }],
        calculate: ({ value }) => ({ result: `${formatNumber(value / 236.588)} cups`, formula: `mL ÷ 236.588` })
      }
    }
  },
  finance: {
    name: "Finance",
    icon: "💰",
    description: "Calculate interest, loan payments, discounts, and tips.",
    tools: {
      simpleInterest: {
        label: "Simple Interest",
        fields: [
          { id: "principal", label: "Principal amount", placeholder: "e.g. 10000" },
          { id: "rate", label: "Annual rate (%)", placeholder: "e.g. 5" },
          { id: "time", label: "Time in years", placeholder: "e.g. 3" }
        ],
        calculate: ({ principal, rate, time }) => {
          const interest = principal * rate * time / 100;
          return { result: `$${formatNumber(interest)}`, formula: `P × R × T ÷ 100` };
        }
      },
      compoundInterest: {
        label: "Compound Interest",
        fields: [
          { id: "principal", label: "Principal amount", placeholder: "e.g. 10000" },
          { id: "rate", label: "Annual rate (%)", placeholder: "e.g. 5" },
          { id: "years", label: "Years", placeholder: "e.g. 10" },
          { id: "frequency", label: "Compounds per year", placeholder: "e.g. 12" }
        ],
        calculate: ({ principal, rate, years, frequency }) => {
          const amount = principal * Math.pow(1 + rate / 100 / frequency, frequency * years);
          return { result: `$${formatNumber(amount)}`, formula: `P(1 + r/n)ⁿᵗ` };
        }
      },
      loan: {
        label: "Monthly Loan Payment",
        fields: [
          { id: "principal", label: "Loan amount", placeholder: "e.g. 250000" },
          { id: "rate", label: "Annual rate (%)", placeholder: "e.g. 6.5" },
          { id: "years", label: "Loan term in years", placeholder: "e.g. 30" }
        ],
        calculate: ({ principal, rate, years }) => {
          const monthlyRate = rate / 100 / 12;
          const payments = years * 12;
          const payment = monthlyRate === 0
            ? principal / payments
            : principal * monthlyRate * Math.pow(1 + monthlyRate, payments) / (Math.pow(1 + monthlyRate, payments) - 1);
          return { result: `$${formatNumber(payment)} / month`, formula: `Standard amortization formula` };
        }
      },
      discount: {
        label: "Discount Price",
        fields: [
          { id: "price", label: "Original price", placeholder: "e.g. 120" },
          { id: "discount", label: "Discount (%)", placeholder: "e.g. 25" }
        ],
        calculate: ({ price, discount }) => ({ result: `$${formatNumber(price * (1 - discount / 100))}`, formula: `price × (1 − discount/100)` })
      },
      tip: {
        label: "Tip Calculator",
        fields: [
          { id: "bill", label: "Bill amount", placeholder: "e.g. 85.50" },
          { id: "tip", label: "Tip (%)", placeholder: "e.g. 18" },
          { id: "people", label: "Number of people", placeholder: "e.g. 2" }
        ],
        calculate: ({ bill, tip, people }) => {
          const total = bill * (1 + tip / 100);
          return { result: `$${formatNumber(total / people)} per person`, formula: `(bill + tip) ÷ people` };
        }
      }
    }
  },
  health: {
    name: "Health",
    icon: "❤️",
    description: "Estimate BMI, body surface area, and daily calorie needs.",
    tools: {
      bmi: {
        label: "Body Mass Index (BMI)",
        fields: [
          { id: "weight", label: "Weight in kg", placeholder: "e.g. 70" },
          { id: "height", label: "Height in cm", placeholder: "e.g. 175" }
        ],
        calculate: ({ weight, height }) => {
          const bmi = weight / Math.pow(height / 100, 2);
          let category = "Normal";
          if (bmi < 18.5) category = "Underweight";
          else if (bmi >= 25 && bmi < 30) category = "Overweight";
          else if (bmi >= 30) category = "Obesity";
          return { result: `${formatNumber(bmi)} — ${category}`, formula: `kg ÷ height(m)²` };
        }
      },
      bsa: {
        label: "Body Surface Area",
        fields: [
          { id: "weight", label: "Weight in kg", placeholder: "e.g. 70" },
          { id: "height", label: "Height in cm", placeholder: "e.g. 175" }
        ],
        calculate: ({ weight, height }) => ({ result: `${formatNumber(Math.sqrt((height * weight) / 3600))} m²`, formula: `√((height × weight) ÷ 3600)` })
      },
      calories: {
        label: "Basal Metabolic Rate",
        fields: [
          { id: "weight", label: "Weight in kg", placeholder: "e.g. 70" },
          { id: "height", label: "Height in cm", placeholder: "e.g. 175" },
          { id: "age", label: "Age", placeholder: "e.g. 35" },
          { id: "sex", label: "Sex (1 = male, 2 = female)", placeholder: "1 or 2" }
        ],
        calculate: ({ weight, height, age, sex }) => {
          const bmr = sex === 2
            ? 10 * weight + 6.25 * height - 5 * age - 161
            : 10 * weight + 6.25 * height - 5 * age + 5;
          return { result: `${formatNumber(bmr)} kcal/day`, formula: `Mifflin–St Jeor equation` };
        }
      }
    }
  },
  dateTime: {
    name: "Date & Time",
    icon: "📅",
    description: "Calculate age and elapsed time between two dates.",
    tools: {
      age: {
        label: "Age Calculator",
        fields: [{ id: "birthdate", label: "Date of birth", type: "date" }],
        calculate: ({ birthdate }) => {
          const birth = new Date(birthdate);
          const today = new Date();
          let years = today.getFullYear() - birth.getFullYear();
          let months = today.getMonth() - birth.getMonth();
          if (today.getDate() < birth.getDate()) months--;
          if (months < 0) { years--; months += 12; }
          return { result: `${years} years, ${months} months`, formula: `Current date − birth date` };
        }
      },
      dateDifference: {
        label: "Days Between Dates",
        fields: [
          { id: "start", label: "Start date", type: "date" },
          { id: "end", label: "End date", type: "date" }
        ],
        calculate: ({ start, end }) => {
          const a = new Date(start);
          const b = new Date(end);
          const days = Math.abs(b - a) / 86400000;
          return { result: `${formatNumber(days)} days`, formula: `|end − start| ÷ 86,400,000` };
        }
      }
    }
  },
  math: {
    name: "Math",
    icon: "∑",
    description: "Useful formulas for percentages and geometry.",
    tools: {
      percentage: {
        label: "Percentage of a Number",
        fields: [
          { id: "percent", label: "Percentage", placeholder: "e.g. 15" },
          { id: "number", label: "Number", placeholder: "e.g. 250" }
        ],
        calculate: ({ percent, number }) => ({ result: formatNumber(number * percent / 100), formula: `number × percentage ÷ 100` })
      },
      percentageChange: {
        label: "Percentage Change",
        fields: [
          { id: "oldValue", label: "Original value", placeholder: "e.g. 80" },
          { id: "newValue", label: "New value", placeholder: "e.g. 100" }
        ],
        calculate: ({ oldValue, newValue }) => ({ result: `${formatNumber((newValue - oldValue) / oldValue * 100)}%`, formula: `(new − old) ÷ old × 100` })
      },
      pythagorean: {
        label: "Pythagorean Theorem",
        fields: [
          { id: "a", label: "Side a", placeholder: "e.g. 3" },
          { id: "b", label: "Side b", placeholder: "e.g. 4" }
        ],
        calculate: ({ a, b }) => ({ result: formatNumber(Math.sqrt(a ** 2 + b ** 2)), formula: `√(a² + b²)` })
      },
      quadratic: {
        label: "Quadratic Equation",
        fields: [
          { id: "a", label: "a", placeholder: "e.g. 1" },
          { id: "b", label: "b", placeholder: "e.g. -3" },
          { id: "c", label: "c", placeholder: "e.g. 2" }
        ],
        calculate: ({ a, b, c }) => {
          const d = b ** 2 - 4 * a * c;
          if (d < 0) return { result: "No real roots", formula: `Discriminant < 0` };
          const x1 = (-b + Math.sqrt(d)) / (2 * a);
          const x2 = (-b - Math.sqrt(d)) / (2 * a);
          return { result: `x₁ = ${formatNumber(x1)}, x₂ = ${formatNumber(x2)}`, formula: `(-b ± √(b²−4ac)) ÷ 2a` };
        }
      }
    }
  },
  data: {
    name: "Digital Data",
    icon: "💾",
    description: "Convert between bytes, kilobytes, megabytes, and gigabytes.",
    tools: {
      mbToGb: {
        label: "Megabytes to Gigabytes",
        fields: [{ id: "value", label: "Megabytes", placeholder: "e.g. 2048" }],
        calculate: ({ value }) => ({ result: `${formatNumber(value / 1024)} GB`, formula: `MB ÷ 1024` })
      },
      gbToMb: {
        label: "Gigabytes to Megabytes",
        fields: [{ id: "value", label: "Gigabytes", placeholder: "e.g. 4" }],
        calculate: ({ value }) => ({ result: `${formatNumber(value * 1024)} MB`, formula: `GB × 1024` })
      },
      bytesToKb: {
        label: "Bytes to Kilobytes",
        fields: [{ id: "value", label: "Bytes", placeholder: "e.g. 100000" }],
        calculate: ({ value }) => ({ result: `${formatNumber(value / 1024)} KB`, formula: `bytes ÷ 1024` })
      }
    }
  }
};

function formatNumber(value) {
  if (!Number.isFinite(value)) return "Invalid";
  return Number(value.toFixed(8)).toLocaleString(undefined, { maximumFractionDigits: 8 });
}

function safeEvaluate(expression) {
  if (!expression) return 0;
  const normalized = expression.replace(/%/g, "/100");
  if (!/^[0-9+\-*/().\s]+$/.test(normalized)) throw new Error("Invalid expression");
  return Function(`"use strict"; return (${normalized})`)();
}

function updateBasicDisplay() {
  basicExpression.textContent = state.expression || "0";
  try {
    const result = safeEvaluate(state.expression);
    basicResult.textContent = formatNumber(result);
  } catch {
    basicResult.textContent = "—";
  }
}

function appendBasic(value) {
  const operators = ["+", "-", "*", "/"];
  const last = state.expression.slice(-1);

  if (value === ".") {
    const lastChunk = state.expression.split(/[+\-*/]/).pop();
    if (lastChunk.includes(".")) return;
  }

  if (operators.includes(value) && operators.includes(last)) {
    state.expression = state.expression.slice(0, -1) + value;
  } else {
    state.expression += value;
  }
  updateBasicDisplay();
}

function calculateBasic() {
  try {
    const result = safeEvaluate(state.expression);
    const original = state.expression || "0";
    state.expression = String(result);
    updateBasicDisplay();
    addHistory("Basic", `${original} = ${formatNumber(result)}`);
  } catch {
    basicResult.textContent = "Error";
  }
}

function handleBasicAction(value) {
  if (value === "clear") {
    state.expression = "";
    updateBasicDisplay();
  } else if (value === "backspace") {
    state.expression = state.expression.slice(0, -1);
    updateBasicDisplay();
  } else if (value === "=") {
    calculateBasic();
  } else if (value === "sign") {
    try {
      state.expression = String(-safeEvaluate(state.expression));
      updateBasicDisplay();
    } catch {}
  } else {
    appendBasic(value);
  }
}

$$(".key").forEach((key) => {
  key.addEventListener("click", () => handleBasicAction(key.dataset.value));
});

$$("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    let current = 0;
    try { current = Number(safeEvaluate(state.expression)); } catch {}

    if (action === "memory-clear") state.memory = 0;
    if (action === "memory-recall") {
      state.expression = String(state.memory);
      updateBasicDisplay();
    }
    if (action === "memory-add") state.memory += current;
    if (action === "memory-subtract") state.memory -= current;
  });
});

$$("[data-science]").forEach((button) => {
  button.addEventListener("click", () => {
    const op = button.dataset.science;
    let value;
    try { value = Number(safeEvaluate(state.expression)); } catch { value = 0; }

    const operations = {
      sqrt: () => Math.sqrt(value),
      square: () => value ** 2,
      reciprocal: () => 1 / value,
      pi: () => Math.PI,
      sin: () => Math.sin(value * Math.PI / 180),
      cos: () => Math.cos(value * Math.PI / 180),
      tan: () => Math.tan(value * Math.PI / 180),
      log: () => Math.log10(value),
      ln: () => Math.log(value),
      exp: () => Math.exp(value),
      factorial: () => {
        if (value < 0 || !Number.isInteger(value) || value > 170) return NaN;
        let total = 1;
        for (let i = 2; i <= value; i++) total *= i;
        return total;
      },
      random: () => Math.random()
    };

    const result = operations[op]();
    state.expression = String(result);
    updateBasicDisplay();
    addHistory("Scientific", `${op}(${formatNumber(value)}) = ${formatNumber(result)}`);
  });
});

function renderCategories() {
  const list = $("#categoryList");
  list.innerHTML = Object.entries(categories).map(([key, item]) => `
    <button class="category-btn ${key === state.activeCategory ? "active" : ""}" data-category="${key}">
      <span class="category-icon">${item.icon}</span>
      <span>${item.name}</span>
    </button>
  `).join("");

  $$(".category-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeCategory = btn.dataset.category;
      renderCategories();
      renderWorkspace();
    });
  });
}

function renderWorkspace() {
  const category = categories[state.activeCategory];
  $("#workspaceIcon").textContent = category.icon;
  $("#workspaceCategory").textContent = category.name.toUpperCase();
  $("#workspaceTitle").textContent = `${category.name} Calculator`;
  $("#workspaceDescription").textContent = category.description;

  const select = $("#toolSelect");
  select.innerHTML = Object.entries(category.tools)
    .map(([key, tool]) => `<option value="${key}">${tool.label}</option>`)
    .join("");

  select.onchange = renderDynamicForm;
  renderDynamicForm();
}

function renderDynamicForm() {
  const category = categories[state.activeCategory];
  const tool = category.tools[$("#toolSelect").value];
  $("#dynamicForm").innerHTML = tool.fields.map((field) => `
    <div class="field-group">
      <label for="${field.id}">${field.label}</label>
      <input
        id="${field.id}"
        data-field="${field.id}"
        type="${field.type || "number"}"
        ${field.type === "date" ? "" : 'step="any"'}
        placeholder="${field.placeholder || ""}"
      />
    </div>
  `).join("");

  $("#advancedResult").textContent = "Enter values and select Calculate.";
  $("#advancedFormula").textContent = "";
}

function calculateAdvanced() {
  const category = categories[state.activeCategory];
  const tool = category.tools[$("#toolSelect").value];
  const values = {};

  for (const field of tool.fields) {
    const element = document.querySelector(`[data-field="${field.id}"]`);
    if (!element.value) {
      $("#advancedResult").textContent = "Please complete all fields.";
      $("#advancedFormula").textContent = "";
      return;
    }
    values[field.id] = field.type === "date" ? element.value : Number(element.value);
  }

  try {
    const output = tool.calculate(values);
    $("#advancedResult").textContent = output.result;
    $("#advancedFormula").textContent = output.formula || "";
    addHistory(category.name, `${tool.label}: ${output.result}`);
  } catch {
    $("#advancedResult").textContent = "Unable to calculate. Check the entered values.";
    $("#advancedFormula").textContent = "";
  }
}

function resetAdvanced() {
  $$("[data-field]").forEach((field) => field.value = "");
  $("#advancedResult").textContent = "Enter values and select Calculate.";
  $("#advancedFormula").textContent = "";
}

function addHistory(type, text) {
  state.history.unshift({
    type,
    text,
    time: new Date().toLocaleString()
  });
  state.history = state.history.slice(0, 50);
  localStorage.setItem("advacalc-history", JSON.stringify(state.history));
  renderHistory();
}

function renderHistory() {
  if (!state.history.length) {
    historyList.innerHTML = `<div class="empty-history">No calculations yet. Your recent results will appear here.</div>`;
    return;
  }

  historyList.innerHTML = state.history.map((item) => `
    <div class="history-item">
      <div>
        <strong>${item.type}</strong>
        <p>${item.text}</p>
      </div>
      <span class="history-time">${item.time}</span>
    </div>
  `).join("");
}

function switchView(viewId) {
  $$(".view").forEach((view) => view.classList.toggle("active", view.id === viewId));
  $$(".nav-btn").forEach((btn) => btn.classList.toggle("active", btn.dataset.view === viewId));

  const titles = {
    basicView: "Basic Calculator",
    advancedView: "Advanced Tools",
    historyView: "Calculation History"
  };
  viewTitle.textContent = titles[viewId];
}

$$(".nav-btn").forEach((button) => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});

$("#calculateAdvancedBtn").addEventListener("click", calculateAdvanced);
$("#resetAdvancedBtn").addEventListener("click", resetAdvanced);

$("#clearHistoryBtn").addEventListener("click", () => {
  state.history = [];
  localStorage.removeItem("advacalc-history");
  renderHistory();
});

$("#clearAllBtn").addEventListener("click", () => {
  state.expression = "";
  updateBasicDisplay();
  resetAdvanced();
});

$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  $("#themeIcon").textContent = dark ? "☀" : "☾";
  localStorage.setItem("advacalc-theme", dark ? "dark" : "light");
});

document.addEventListener("keydown", (event) => {
  if ($("#basicView").classList.contains("active")) {
    if (/^[0-9+\-*/.%()]$/.test(event.key)) appendBasic(event.key);
    if (event.key === "Enter" || event.key === "=") calculateBasic();
    if (event.key === "Backspace") handleBasicAction("backspace");
    if (event.key === "Escape") handleBasicAction("clear");
  }
});

if (localStorage.getItem("advacalc-theme") === "dark") {
  document.body.classList.add("dark");
  $("#themeIcon").textContent = "☀";
}

renderCategories();
renderWorkspace();
renderHistory();
updateBasicDisplay();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
