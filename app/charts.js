// HomeLedger charts: small SVG builders, no library, no network.
// donut(rows) draws a spending donut; bars(rows) draws grouped income/spending
// bars. Both return an SVG string the views drop into the page.

function polar(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

export function donut(rows, size = 220) {
  const total = rows.reduce((s, r) => s + r.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const rOuter = size / 2 - 6;
  const rInner = rOuter - 34;
  let angle = 0;
  const parts = [];
  for (const row of rows) {
    const sweep = (row.value / total) * 360;
    if (sweep <= 0) continue;
    const [x1, y1] = polar(cx, cy, rOuter, angle);
    const [x2, y2] = polar(cx, cy, rOuter, angle + sweep);
    const [x3, y3] = polar(cx, cy, rInner, angle + sweep);
    const [x4, y4] = polar(cx, cy, rInner, angle);
    const large = sweep > 180 ? 1 : 0;
    parts.push(
      `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOuter} ${rOuter} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rInner} ${rInner} 0 ${large} 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z" fill="${row.color}"><title>${row.label}: $${row.value.toFixed(2)}</title></path>`,
    );
    angle += sweep;
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category donut chart">${parts.join("")}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="700" fill="#1d2b23" font-family="Georgia, serif">$${total.toLocaleString("en-US", { maximumFractionDigits: 0 })}</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="#6b7280">spent in November</text></svg>`;
}

export function bars(rows, width = 560, height = 240) {
  const max = Math.max(...rows.flatMap((r) => [r.income, r.spent]), 1);
  const padL = 8;
  const padB = 26;
  const padT = 14;
  const plotH = height - padB - padT;
  const groupW = (width - padL * 2) / rows.length;
  const barW = Math.min(26, (groupW - 14) / 2);
  const parts = [];
  rows.forEach((row, i) => {
    const gx = padL + i * groupW + groupW / 2;
    const hInc = (row.income / max) * plotH;
    const hSp = (row.spent / max) * plotH;
    const yBase = padT + plotH;
    parts.push(
      `<rect x="${(gx - barW - 3).toFixed(1)}" y="${(yBase - hInc).toFixed(1)}" width="${barW}" height="${hInc.toFixed(1)}" rx="3" fill="#1d4d3b"><title>${row.month} income $${row.income.toLocaleString("en-US")}</title></rect>`,
      `<rect x="${(gx + 3).toFixed(1)}" y="${(yBase - hSp).toFixed(1)}" width="${barW}" height="${hSp.toFixed(1)}" rx="3" fill="#d97706"><title>${row.month} spent $${row.spent.toLocaleString("en-US", { maximumFractionDigits: 0 })}</title></rect>`,
      `<text x="${gx.toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="12" fill="#4b5563">${row.month}</text>`,
    );
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" role="img" aria-label="Income versus spending, last six months">${parts.join("")}<line x1="${padL}" y1="${padT + plotH}" x2="${width - padL}" y2="${padT + plotH}" stroke="#d1d5db" stroke-width="1"/></svg>`;
}

export function legend(rows) {
  return rows
    .map(
      (r) =>
        `<span class="legend-item"><span class="legend-dot" style="background:${r.color}"></span>${r.label} — <strong>$${r.value.toFixed(0)}</strong></span>`,
    )
    .join("");
}
