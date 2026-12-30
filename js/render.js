const Render = {
  brandOptions(select, brands) {
    select.innerHTML = '<option value="">全部品牌</option>' +
      brands.map(b => `<option value="${Utils.escape(b)}">${Utils.escape(b)}</option>`).join("");
  },

  row(item, product, isBest) {
    const r = RETAILERS[item.key];
    const link = Utils.buildLink(item.key, product);
    const hasPrice = item.price != null;
    const priceText = hasPrice ? Utils.money(item.price) : "點擊查看";
    const btnText = hasPrice ? "前往購買" : "前往查看";
    const best = isBest && hasPrice;
    return `<tr class="${best ? "best" : ""}">
      <td>${Utils.escape(r.name)}${best ? '<span class="badge">最低</span>' : ""}</td>
      <td class="price">${priceText}</td>
      <td><a class="btn" href="${link}" target="_blank" rel="noopener noreferrer">${btnText}</a></td>
    </tr>`;
  },

  card(product) {
    const list = Utils.priceList(product);
    const rows = list.map((it, i) => Render.row(it, product, i === 0)).join("");
    const min = Utils.minPrice(product);
    const unit = min === Infinity ? "" : `・最低單片約 ${Utils.money((min / product.qty).toFixed(1))}`;
    return `<article class="card">
      <h2>${Utils.escape(product.brand)} ${Utils.escape(product.name)}</h2>
      <div class="meta">${product.type}・${product.qty} 片/盒${unit}</div>
      <table class="price-table">${rows}</table>
    </article>`;
  },

  list(container, products) {
    container.innerHTML = products.length
      ? products.map(Render.card).join("")
      : '<div class="empty">找不到符合條件的商品</div>';
  },

  updatedAt(el, date) {
    el.textContent = date ? `價格更新日期:${date}(僅供參考,請以購物網站實際頁面為準)` : "";
  }
};
