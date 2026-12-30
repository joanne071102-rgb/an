const Utils = {
  money: n => "NT$ " + Number(n).toLocaleString("zh-TW"),

  buildLink(retailerKey, product) {
    const entry = product.prices[retailerKey];
    if (entry && entry.url) return entry.url;
    const q = encodeURIComponent(product.brand + " " + product.name);
    return RETAILERS[retailerKey].searchUrl.replace("{q}", q);
  },

  priceList(product) {
    return Object.keys(product.prices)
      .map(key => ({ key, price: product.prices[key].price ?? null }))
      .sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  },

  minPrice(p) {
    const vals = Object.values(p.prices).map(v => v.price).filter(v => v != null);
    return vals.length ? Math.min(...vals) : Infinity;
  },
  unitPrice: p => Utils.minPrice(p) / p.qty,
  escape: s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]))
};
