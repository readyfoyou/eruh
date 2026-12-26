/**
 * єРух — Прості адаптивні SVG-графіки для тижневої активності та лічильника кроків.
 */
window.ERUH_CHARTS = {
  formatNumber(num) {
    return String(Math.round(num)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  },

  stepRing(current, goal, size = 112, stroke = 10) {
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;
    const ratio = Math.min(1, Math.max(0, current / Math.max(1, goal)));
    const offset = circ * (1 - ratio);
    const pct = Math.round(ratio * 100);
    return `
      <div class="step-ring" style="width:${size}px;height:${size}px;">
        <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
          <circle
            cx="${size / 2}" cy="${size / 2}" r="${r}"
            fill="none" stroke="#EBF2FF" stroke-width="${stroke}"
          />
          <circle
            cx="${size / 2}" cy="${size / 2}" r="${r}"
            fill="none" stroke="${pct >= 100 ? "#27C24C" : "#1463F3"}"
            stroke-width="${stroke}" stroke-linecap="round"
            stroke-dasharray="${circ.toFixed(1)}"
            stroke-dashoffset="${offset.toFixed(1)}"
            transform="rotate(-90 ${size / 2} ${size / 2})"
            class="step-ring__arc"
          />
        </svg>
        <div class="step-ring__label">
          <span class="step-ring__pct">${pct}%</span>
          <span class="step-ring__sub">цілі</span>
        </div>
      </div>
    `;
  },

  weeklyBarChart(weeklyData, goal, metric = "steps", activeDayIndex = 6) {
    const getValue = (d) => {
      if (metric === "calories") return d.calories;
      if (metric === "minutes") return d.minutes;
      return d.steps;
    };
    const unit =
      metric === "calories" ? "ккал" : metric === "minutes" ? "хв" : "кроків";
    const maxRaw = Math.max(...weeklyData.map(getValue), metric === "steps" ? goal : 1);
    const maxVal = Math.ceil(maxRaw * 1.12);
    const goalPct =
      metric === "steps" ? Math.min(96, Math.max(10, (goal / maxVal) * 100)) : null;

    return `
      <div class="activity-chart" role="img" aria-label="Графік активності за тиждень (${unit})">
        ${
          goalPct !== null
            ? `<div class="activity-chart__goal-line" style="bottom: calc(${goalPct}% + 28px)">
                 <span>Ціль ${this.formatNumber(goal)}</span>
               </div>`
            : ""
        }
        <div class="activity-chart__bars">
          ${weeklyData
            .map((d, idx) => {
              const val = getValue(d);
              const pct = Math.max(8, Math.round((val / maxVal) * 100));
              const isSelected = idx === activeDayIndex;
              const hitGoal = metric === "steps" && val >= goal;
              return `
                <button
                  type="button"
                  class="activity-bar ${isSelected ? "is-active" : ""} ${hitGoal ? "is-goal" : ""}"
                  data-action="select-chart-day"
                  data-day-index="${idx}"
                  title="${d.day}: ${this.formatNumber(val)} ${unit}"
                >
                  <span class="activity-bar__track">
                    <span class="activity-bar__fill" style="height:${pct}%"></span>
                  </span>
                  <span class="activity-bar__day">${d.day}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  },
};
