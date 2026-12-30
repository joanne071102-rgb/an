let PRODUCTS = [];
let UPDATED_AT = "";

const DataLoader = {
  async load() {
    const res = await fetch("data/products.json");
    const json = await res.json();
    PRODUCTS = json.products;
    UPDATED_AT = json.updatedAt;
  }
};
