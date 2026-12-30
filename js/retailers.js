// {q} 會被替換成搜尋關鍵字
const RETAILERS = {
  momo:   { name: "momo購物網", searchUrl: "https://www.momoshop.com.tw/search/searchShop.jsp?keyword={q}" },
  pchome: { name: "PChome 24h", searchUrl: "https://24h.pchome.com.tw/search/?q={q}" },
  shopee: { name: "蝦皮購物",   searchUrl: "https://shopee.tw/search?keyword={q}" },
  yahoo:  { name: "Yahoo購物",  searchUrl: "https://tw.buy.yahoo.com/search/product?p={q}" }
};
