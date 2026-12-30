const Filter = {
  apply(list, { keyword, brand, type, sort }) {
    const k = keyword.trim().toLowerCase();
    let out = list.filter(p =>
      (!brand || p.brand === brand) &&
      (!type || p.type === type) &&
      (!k || (p.brand + p.name).toLowerCase().includes(k))
    );
    const sorters = {
      minPrice: (a, b) => Utils.minPrice(a) - Utils.minPrice(b),
      unitPrice: (a, b) => Utils.unitPrice(a) - Utils.unitPrice(b),
      name: (a, b) => a.name.localeCompare(b.name, "zh-Hant")
    };
    return out.sort(sorters[sort] || sorters.minPrice);
  },

  brands: list => [...new Set(list.map(p => p.brand))]
};
