(async function init() {
  await DataLoader.load();

  const el = {
    search: document.getElementById("search"),
    brand: document.getElementById("brand"),
    type: document.getElementById("type"),
    sort: document.getElementById("sort"),
    results: document.getElementById("results"),
    updated: document.getElementById("updated")
  };

  Render.brandOptions(el.brand, Filter.brands(PRODUCTS));
  Render.updatedAt(el.updated, UPDATED_AT);

  function update() {
    Render.list(el.results, Filter.apply(PRODUCTS, {
      keyword: el.search.value,
      brand: el.brand.value,
      type: el.type.value,
      sort: el.sort.value
    }));
  }

  [el.search, el.brand, el.type, el.sort].forEach(e => {
    e.addEventListener("input", update);
    e.addEventListener("change", update);
  });
  update();
})();
