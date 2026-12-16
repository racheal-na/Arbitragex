/* ArbitrageX seed data. Loaded into localStorage on first visit; "Reset data" in the admin dashboard restores it.
   Admin credentials live in users[0] below. This is a browser-only store: not suitable for real secrets. */
window.AX_SEED = {
 "version": 2,
 "users": [
  {
   "email": "admin@arbitragex.local",
   "name": "Store Admin",
   "role": "admin",
   "password": "FO-UEL8MgbQe"
  }
 ],
 "profile": {
  "first": "Selam",
  "last": "Tadesse",
  "email": "selam@example.com",
  "business": "Tadesse Trading PLC",
  "bio": "Addis Ababa based reseller of consumer electronics and footwear."
 },
 "markets": [
  "Addis Mart",
  "Merkato Online",
  "Bole Marketplace",
  "Piassa Outlet",
  "Sheger Cart",
  "Entoto Goods",
  "Selam Shop",
  "Habesha Market"
 ],
 "products": [
  {
   "id": "galaxy-s24",
   "name": "Samsung Galaxy S24 128GB",
   "short": "Samsung Galaxy S24",
   "cat": "Phones",
   "img": "phone",
   "sell": 83200,
   "sellAt": "Bole Marketplace",
   "fees": 3200,
   "other": 800,
   "qty": 5,
   "status": "published",
   "created": "2026-08-03",
   "offers": [
    {
     "m": "Addis Mart",
     "price": 72000,
     "ship": 2400,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Merkato Online",
     "price": 78400,
     "ship": 0,
     "rating": 4.5,
     "avail": "In stock"
    },
    {
     "m": "Bole Marketplace",
     "price": 83200,
     "ship": 0,
     "rating": 4.8,
     "avail": "In stock"
    },
    {
     "m": "Sheger Cart",
     "price": 80800,
     "ship": 1440,
     "rating": 4.3,
     "avail": "Low stock"
    }
   ]
  },
  {
   "id": "sony-wh1000xm5",
   "name": "Sony WH-1000XM5 Wireless Headphones",
   "short": "Sony WH-1000XM5",
   "cat": "Audio",
   "img": "headphones",
   "sell": 55840,
   "sellAt": "Bole Marketplace",
   "fees": 4960,
   "other": 640,
   "qty": 6,
   "status": "published",
   "created": "2026-08-03",
   "offers": [
    {
     "m": "Habesha Market",
     "price": 39680,
     "ship": 1440,
     "rating": 4.6,
     "avail": "In stock"
    },
    {
     "m": "Addis Mart",
     "price": 43040,
     "ship": 0,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Merkato Online",
     "price": 44640,
     "ship": 960,
     "rating": 4.4,
     "avail": "Low stock"
    },
    {
     "m": "Selam Shop",
     "price": 38560,
     "ship": 1920,
     "rating": 4.2,
     "avail": "Out of stock"
    }
   ]
  },
  {
   "id": "ideapad-slim-5",
   "name": "Lenovo IdeaPad Slim 5 16GB/512GB",
   "short": "Lenovo IdeaPad Slim 5",
   "cat": "Laptops",
   "img": "laptop",
   "sell": 103840,
   "sellAt": "Bole Marketplace",
   "fees": 8320,
   "other": 1280,
   "qty": 3,
   "status": "published",
   "created": "2026-08-03",
   "offers": [
    {
     "m": "Entoto Goods",
     "price": 81920,
     "ship": 0,
     "rating": 4.8,
     "avail": "In stock"
    },
    {
     "m": "Addis Mart",
     "price": 86240,
     "ship": 0,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Piassa Outlet",
     "price": 83840,
     "ship": 4000,
     "rating": 4.5,
     "avail": "In stock"
    },
    {
     "m": "Merkato Online",
     "price": 89440,
     "ship": 2880,
     "rating": 4.3,
     "avail": "Low stock"
    }
   ]
  },
  {
   "id": "ps5-slim-digital",
   "name": "PlayStation 5 Slim Digital Edition",
   "short": "PlayStation 5 Slim Digital",
   "cat": "Gaming",
   "img": "console",
   "sell": 73440,
   "sellAt": "Merkato Online",
   "fees": 6720,
   "other": 960,
   "qty": 4,
   "status": "published",
   "created": "2026-08-03",
   "offers": [
    {
     "m": "Sheger Cart",
     "price": 60640,
     "ship": 2240,
     "rating": 4.5,
     "avail": "In stock"
    },
    {
     "m": "Piassa Outlet",
     "price": 57440,
     "ship": 2240,
     "rating": 4.1,
     "avail": "Out of stock"
    },
    {
     "m": "Addis Mart",
     "price": 63840,
     "ship": 0,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Bole Marketplace",
     "price": 67040,
     "ship": 0,
     "rating": 4.8,
     "avail": "Low stock"
    }
   ]
  },
  {
   "id": "garmin-forerunner-265",
   "name": "Garmin Forerunner 265 GPS Watch",
   "short": "Garmin Forerunner 265",
   "cat": "Wearables",
   "img": "watch",
   "sell": 63840,
   "sellAt": "Merkato Online",
   "fees": 5760,
   "other": 480,
   "qty": 4,
   "status": "published",
   "created": "2026-08-03",
   "offers": [
    {
     "m": "Habesha Market",
     "price": 46240,
     "ship": 960,
     "rating": 4.6,
     "avail": "In stock"
    },
    {
     "m": "Addis Mart",
     "price": 49440,
     "ship": 0,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Selam Shop",
     "price": 47840,
     "ship": 1600,
     "rating": 4.2,
     "avail": "In stock"
    },
    {
     "m": "Bole Marketplace",
     "price": 52640,
     "ship": 0,
     "rating": 4.8,
     "avail": "In stock"
    }
   ]
  },
  {
   "id": "air-max-90",
   "name": "Nike Air Max 90 (Men's, Size 10)",
   "short": "Nike Air Max 90",
   "cat": "Footwear",
   "img": "sneaker",
   "sell": 22240,
   "sellAt": "Merkato Online",
   "fees": 2240,
   "other": 480,
   "qty": 12,
   "status": "published",
   "created": "2026-08-03",
   "offers": [
    {
     "m": "Piassa Outlet",
     "price": 13440,
     "ship": 1280,
     "rating": 4.6,
     "avail": "In stock"
    },
    {
     "m": "Entoto Goods",
     "price": 15360,
     "ship": 0,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Selam Shop",
     "price": 14080,
     "ship": 1600,
     "rating": 4.1,
     "avail": "Low stock"
    },
    {
     "m": "Bole Marketplace",
     "price": 17440,
     "ship": 0,
     "rating": 4.8,
     "avail": "In stock"
    }
   ]
  },
  {
   "id": "canon-eos-r50",
   "name": "Canon EOS R50 Mirrorless Kit (18-45mm)",
   "short": "Canon EOS R50 Kit",
   "cat": "Cameras",
   "img": "camera",
   "sell": 119840,
   "sellAt": "Bole Marketplace",
   "fees": 10240,
   "other": 1600,
   "qty": 2,
   "status": "published",
   "created": "2026-08-03",
   "offers": [
    {
     "m": "Entoto Goods",
     "price": 99040,
     "ship": 0,
     "rating": 4.8,
     "avail": "In stock"
    },
    {
     "m": "Addis Mart",
     "price": 103840,
     "ship": 0,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Habesha Market",
     "price": 102240,
     "ship": 2400,
     "rating": 4.5,
     "avail": "In stock"
    },
    {
     "m": "Bole Marketplace",
     "price": 110240,
     "ship": 0,
     "rating": 4.8,
     "avail": "Low stock"
    }
   ]
  },
  {
   "id": "ipad-10th-gen",
   "name": "Apple iPad 10th Gen 64GB Wi-Fi",
   "short": "iPad 10th Gen 64GB",
   "cat": "Tablets",
   "img": "tablet",
   "sell": 55840,
   "sellAt": "Bole Marketplace",
   "fees": 4800,
   "other": 800,
   "qty": 6,
   "status": "published",
   "created": "2026-08-03",
   "offers": [
    {
     "m": "Addis Mart",
     "price": 46240,
     "ship": 0,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Sheger Cart",
     "price": 47840,
     "ship": 1280,
     "rating": 4.5,
     "avail": "In stock"
    },
    {
     "m": "Habesha Market",
     "price": 48800,
     "ship": 960,
     "rating": 4.6,
     "avail": "In stock"
    },
    {
     "m": "Merkato Online",
     "price": 50400,
     "ship": 0,
     "rating": 4.4,
     "avail": "In stock"
    }
   ]
  },
  {
   "id": "jbl-charge-5",
   "name": "JBL Charge 5 Portable Speaker",
   "short": "JBL Charge 5",
   "cat": "Audio",
   "img": "speaker",
   "sell": 23840,
   "sellAt": "Merkato Online",
   "fees": 3520,
   "other": 640,
   "qty": 0,
   "status": "published",
   "created": "2026-08-03",
   "offers": [
    {
     "m": "Habesha Market",
     "price": 20640,
     "ship": 960,
     "rating": 4.4,
     "avail": "In stock"
    },
    {
     "m": "Addis Mart",
     "price": 22080,
     "ship": 0,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Merkato Online",
     "price": 22720,
     "ship": 0,
     "rating": 4.4,
     "avail": "In stock"
    },
    {
     "m": "Sheger Cart",
     "price": 21280,
     "ship": 1440,
     "rating": 4.3,
     "avail": "In stock"
    }
   ]
  },
  {
   "id": "iphone-15",
   "name": "Apple iPhone 15 128GB",
   "short": "Apple iPhone 15",
   "cat": "Phones",
   "img": "iphone15",
   "sell": 112000,
   "sellAt": "Bole Marketplace",
   "fees": 6720,
   "other": 1100,
   "qty": 4,
   "status": "published",
   "created": "2026-10-12",
   "offers": [
    {
     "m": "Addis Mart",
     "price": 88500,
     "ship": 1500,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Entoto Goods",
     "price": 91200,
     "ship": 0,
     "rating": 4.8,
     "avail": "In stock"
    },
    {
     "m": "Merkato Online",
     "price": 94800,
     "ship": 800,
     "rating": 4.5,
     "avail": "Low stock"
    },
    {
     "m": "Bole Marketplace",
     "price": 106400,
     "ship": 0,
     "rating": 4.8,
     "avail": "In stock"
    }
   ]
  },
  {
   "id": "iphone-15-pro",
   "name": "Apple iPhone 15 Pro 256GB",
   "short": "iPhone 15 Pro 256GB",
   "cat": "Phones",
   "img": "iphone15",
   "sell": 148000,
   "sellAt": "Bole Marketplace",
   "fees": 8880,
   "other": 1400,
   "qty": 3,
   "status": "published",
   "created": "2026-10-18",
   "offers": [
    {
     "m": "Entoto Goods",
     "price": 119500,
     "ship": 0,
     "rating": 4.8,
     "avail": "In stock"
    },
    {
     "m": "Addis Mart",
     "price": 122800,
     "ship": 1200,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Habesha Market",
     "price": 126000,
     "ship": 1600,
     "rating": 4.5,
     "avail": "Low stock"
    },
    {
     "m": "Selam Shop",
     "price": 116800,
     "ship": 1800,
     "rating": 4.2,
     "avail": "Out of stock"
    }
   ]
  },
  {
   "id": "galaxy-a55",
   "name": "Samsung Galaxy A55 5G 256GB",
   "short": "Samsung Galaxy A55",
   "cat": "Phones",
   "img": "galaxy-a55",
   "sell": 49500,
   "sellAt": "Merkato Online",
   "fees": 3460,
   "other": 640,
   "qty": 8,
   "status": "published",
   "created": "2026-10-25",
   "offers": [
    {
     "m": "Piassa Outlet",
     "price": 36200,
     "ship": 900,
     "rating": 4.6,
     "avail": "In stock"
    },
    {
     "m": "Habesha Market",
     "price": 38400,
     "ship": 600,
     "rating": 4.5,
     "avail": "In stock"
    },
    {
     "m": "Addis Mart",
     "price": 39900,
     "ship": 0,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Sheger Cart",
     "price": 41200,
     "ship": 1100,
     "rating": 4.3,
     "avail": "In stock"
    }
   ]
  },
  {
   "id": "galaxy-s24-ultra",
   "name": "Samsung Galaxy S24 Ultra 256GB",
   "short": "Galaxy S24 Ultra",
   "cat": "Phones",
   "img": "phone",
   "sell": 142000,
   "sellAt": "Bole Marketplace",
   "fees": 8520,
   "other": 1280,
   "qty": 2,
   "status": "published",
   "created": "2026-11-02",
   "offers": [
    {
     "m": "Addis Mart",
     "price": 116400,
     "ship": 1800,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Entoto Goods",
     "price": 119200,
     "ship": 0,
     "rating": 4.8,
     "avail": "In stock"
    },
    {
     "m": "Merkato Online",
     "price": 124500,
     "ship": 0,
     "rating": 4.4,
     "avail": "Low stock"
    },
    {
     "m": "Bole Marketplace",
     "price": 134000,
     "ship": 0,
     "rating": 4.8,
     "avail": "In stock"
    }
   ]
  },
  {
   "id": "pixel-8",
   "name": "Google Pixel 8 128GB",
   "short": "Google Pixel 8",
   "cat": "Phones",
   "img": "pixel8",
   "sell": 76800,
   "sellAt": "Bole Marketplace",
   "fees": 5370,
   "other": 800,
   "qty": 5,
   "status": "published",
   "created": "2026-11-08",
   "offers": [
    {
     "m": "Habesha Market",
     "price": 57600,
     "ship": 1200,
     "rating": 4.6,
     "avail": "In stock"
    },
    {
     "m": "Addis Mart",
     "price": 60800,
     "ship": 0,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Sheger Cart",
     "price": 62400,
     "ship": 960,
     "rating": 4.4,
     "avail": "In stock"
    },
    {
     "m": "Selam Shop",
     "price": 56900,
     "ship": 1600,
     "rating": 4.2,
     "avail": "Out of stock"
    }
   ]
  },
  {
   "id": "redmi-note-13-pro",
   "name": "Xiaomi Redmi Note 13 Pro 256GB",
   "short": "Redmi Note 13 Pro",
   "cat": "Phones",
   "img": "redmi-note",
   "sell": 38400,
   "sellAt": "Merkato Online",
   "fees": 2680,
   "other": 480,
   "qty": 10,
   "status": "published",
   "created": "2026-11-14",
   "offers": [
    {
     "m": "Piassa Outlet",
     "price": 27500,
     "ship": 800,
     "rating": 4.6,
     "avail": "In stock"
    },
    {
     "m": "Selam Shop",
     "price": 28800,
     "ship": 640,
     "rating": 4.3,
     "avail": "In stock"
    },
    {
     "m": "Habesha Market",
     "price": 30400,
     "ship": 0,
     "rating": 4.5,
     "avail": "In stock"
    },
    {
     "m": "Addis Mart",
     "price": 31800,
     "ship": 0,
     "rating": 4.7,
     "avail": "In stock"
    }
   ]
  },
  {
   "id": "tecno-camon-30-pro",
   "name": "Tecno Camon 30 Pro 5G 256GB",
   "short": "Tecno Camon 30 Pro",
   "cat": "Phones",
   "img": "galaxy-a55",
   "sell": 34200,
   "sellAt": "Merkato Online",
   "fees": 2390,
   "other": 480,
   "qty": 12,
   "status": "published",
   "created": "2026-11-20",
   "offers": [
    {
     "m": "Piassa Outlet",
     "price": 25200,
     "ship": 700,
     "rating": 4.5,
     "avail": "In stock"
    },
    {
     "m": "Sheger Cart",
     "price": 26400,
     "ship": 800,
     "rating": 4.4,
     "avail": "In stock"
    },
    {
     "m": "Merkato Online",
     "price": 28200,
     "ship": 0,
     "rating": 4.5,
     "avail": "In stock"
    },
    {
     "m": "Addis Mart",
     "price": 29100,
     "ship": 0,
     "rating": 4.7,
     "avail": "Low stock"
    }
   ]
  },
  {
   "id": "airpods-pro-2",
   "name": "Apple AirPods Pro (2nd Gen, USB-C)",
   "short": "AirPods Pro 2",
   "cat": "Audio",
   "img": "airpods",
   "sell": 36800,
   "sellAt": "Bole Marketplace",
   "fees": 2940,
   "other": 480,
   "qty": 9,
   "status": "published",
   "created": "2026-11-22",
   "offers": [
    {
     "m": "Entoto Goods",
     "price": 26800,
     "ship": 0,
     "rating": 4.8,
     "avail": "In stock"
    },
    {
     "m": "Addis Mart",
     "price": 27900,
     "ship": 0,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Habesha Market",
     "price": 27400,
     "ship": 960,
     "rating": 4.5,
     "avail": "Low stock"
    },
    {
     "m": "Bole Marketplace",
     "price": 33200,
     "ship": 0,
     "rating": 4.8,
     "avail": "In stock"
    }
   ]
  },
  {
   "id": "macbook-air-m2",
   "name": "Apple MacBook Air 13\" M2 8GB/256GB",
   "short": "MacBook Air M2",
   "cat": "Laptops",
   "img": "macbook",
   "sell": 149000,
   "sellAt": "Bole Marketplace",
   "fees": 10430,
   "other": 1600,
   "qty": 2,
   "status": "published",
   "created": "2026-11-26",
   "offers": [
    {
     "m": "Entoto Goods",
     "price": 116500,
     "ship": 0,
     "rating": 4.8,
     "avail": "In stock"
    },
    {
     "m": "Addis Mart",
     "price": 120800,
     "ship": 0,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Piassa Outlet",
     "price": 118400,
     "ship": 3200,
     "rating": 4.5,
     "avail": "Low stock"
    },
    {
     "m": "Merkato Online",
     "price": 127200,
     "ship": 1600,
     "rating": 4.4,
     "avail": "In stock"
    }
   ]
  },
  {
   "id": "apple-watch-s9",
   "name": "Apple Watch Series 9 GPS 41mm",
   "short": "Apple Watch Series 9",
   "cat": "Wearables",
   "img": "apple-watch",
   "sell": 59200,
   "sellAt": "Bole Marketplace",
   "fees": 4730,
   "other": 640,
   "qty": 5,
   "status": "published",
   "created": "2026-12-01",
   "offers": [
    {
     "m": "Habesha Market",
     "price": 44200,
     "ship": 960,
     "rating": 4.6,
     "avail": "In stock"
    },
    {
     "m": "Addis Mart",
     "price": 46800,
     "ship": 0,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Entoto Goods",
     "price": 45600,
     "ship": 0,
     "rating": 4.8,
     "avail": "In stock"
    },
    {
     "m": "Bole Marketplace",
     "price": 53400,
     "ship": 0,
     "rating": 4.8,
     "avail": "In stock"
    }
   ]
  },
  {
   "id": "adidas-ultraboost",
   "name": "Adidas Ultraboost Light (Men's, Size 42)",
   "short": "Adidas Ultraboost Light",
   "cat": "Footwear",
   "img": "adidas-shoe",
   "sell": 24800,
   "sellAt": "Merkato Online",
   "fees": 2240,
   "other": 480,
   "qty": 10,
   "status": "published",
   "created": "2026-12-04",
   "offers": [
    {
     "m": "Piassa Outlet",
     "price": 15800,
     "ship": 960,
     "rating": 4.6,
     "avail": "In stock"
    },
    {
     "m": "Entoto Goods",
     "price": 17600,
     "ship": 0,
     "rating": 4.7,
     "avail": "In stock"
    },
    {
     "m": "Selam Shop",
     "price": 16400,
     "ship": 1440,
     "rating": 4.2,
     "avail": "Low stock"
    },
    {
     "m": "Bole Marketplace",
     "price": 20800,
     "ship": 0,
     "rating": 4.8,
     "avail": "In stock"
    }
   ]
  }
 ],
 "transactions": [
  {
   "id": "TX-1048",
   "date": "2026-12-14",
   "product": "Nike Air Max 90",
   "pid": "air-max-90",
   "type": "Sale",
   "market": "Merkato Online",
   "units": 4,
   "amount": 88960,
   "status": "Completed"
  },
  {
   "id": "TX-1047",
   "date": "2026-12-13",
   "product": "Garmin Forerunner 265",
   "pid": "garmin-forerunner-265",
   "type": "Purchase",
   "market": "Habesha Market",
   "units": 2,
   "amount": -94400,
   "status": "Shipped"
  },
  {
   "id": "TX-1046",
   "date": "2026-12-12",
   "product": "Sony WH-1000XM5",
   "pid": "sony-wh1000xm5",
   "type": "Sale",
   "market": "Bole Marketplace",
   "units": 3,
   "amount": 167520,
   "status": "Completed"
  },
  {
   "id": "TX-1045",
   "date": "2026-12-10",
   "product": "iPad 10th Gen 64GB",
   "pid": "ipad-10th-gen",
   "type": "Purchase",
   "market": "Addis Mart",
   "units": 3,
   "amount": -138720,
   "status": "Delivered"
  },
  {
   "id": "TX-1044",
   "date": "2026-12-09",
   "product": "Samsung Galaxy S24",
   "pid": "galaxy-s24",
   "type": "Sale",
   "market": "Bole Marketplace",
   "units": 2,
   "amount": 166400,
   "status": "Completed"
  },
  {
   "id": "TX-1043",
   "date": "2026-12-08",
   "product": "Canon EOS R50 Kit",
   "pid": "canon-eos-r50",
   "type": "Purchase",
   "market": "Entoto Goods",
   "units": 1,
   "amount": -99040,
   "status": "Delivered"
  },
  {
   "id": "TX-1042",
   "date": "2026-12-06",
   "product": "JBL Charge 5",
   "pid": "jbl-charge-5",
   "type": "Refund",
   "market": "Sheger Cart",
   "units": 1,
   "amount": 22720,
   "status": "Refunded"
  },
  {
   "id": "TX-1041",
   "date": "2026-12-04",
   "product": "Lenovo IdeaPad Slim 5",
   "pid": "ideapad-slim-5",
   "type": "Sale",
   "market": "Bole Marketplace",
   "units": 1,
   "amount": 103840,
   "status": "Completed"
  },
  {
   "id": "TX-1040",
   "date": "2026-12-03",
   "product": "PlayStation 5 Slim Digital",
   "pid": "ps5-slim-digital",
   "type": "Purchase",
   "market": "Sheger Cart",
   "units": 2,
   "amount": -125760,
   "status": "Delivered"
  },
  {
   "id": "TX-1039",
   "date": "2026-11-29",
   "product": "Nike Air Max 90",
   "pid": "air-max-90",
   "type": "Purchase",
   "market": "Piassa Outlet",
   "units": 6,
   "amount": -88320,
   "status": "Delivered"
  },
  {
   "id": "TX-1038",
   "date": "2026-11-26",
   "product": "Sony WH-1000XM5",
   "pid": "sony-wh1000xm5",
   "type": "Purchase",
   "market": "Habesha Market",
   "units": 3,
   "amount": -123360,
   "status": "Delivered"
  },
  {
   "id": "TX-1037",
   "date": "2026-11-24",
   "product": "Samsung Galaxy S24",
   "pid": "galaxy-s24",
   "type": "Purchase",
   "market": "Addis Mart",
   "units": 2,
   "amount": -148800,
   "status": "Delivered"
  }
 ],
 "listings": [
  {
   "id": "L-101",
   "title": "Samsung Galaxy S24 128GB, unlocked",
   "pid": "galaxy-s24",
   "seller": "Bole Electronics",
   "rating": 4.8,
   "price": 80800,
   "units": 24,
   "mine": false
  },
  {
   "id": "L-102",
   "title": "Sony WH-1000XM5, sealed box",
   "pid": "sony-wh1000xm5",
   "seller": "Abay Deals",
   "rating": 4.6,
   "price": 52640,
   "units": 3,
   "mine": false
  },
  {
   "id": "L-103",
   "title": "Lenovo IdeaPad Slim 5, 16GB/512GB",
   "pid": "ideapad-slim-5",
   "seller": "Hawassa Surplus",
   "rating": 4.4,
   "price": 95840,
   "units": 9,
   "mine": false
  },
  {
   "id": "L-104",
   "title": "PlayStation 5 Slim Digital, new",
   "pid": "ps5-slim-digital",
   "seller": "Lalibela & Co.",
   "rating": 4.7,
   "price": 71840,
   "units": 0,
   "mine": false
  },
  {
   "id": "L-105",
   "title": "Garmin Forerunner 265, black",
   "pid": "garmin-forerunner-265",
   "seller": "Abay Deals",
   "rating": 4.6,
   "price": 60640,
   "units": 11,
   "mine": false
  },
  {
   "id": "L-106",
   "title": "Nike Air Max 90, size 10, boxed",
   "pid": "air-max-90",
   "seller": "Mekelle Footwear",
   "rating": 4.5,
   "price": 20640,
   "units": 2,
   "mine": false
  },
  {
   "id": "L-107",
   "title": "Canon EOS R50 kit with 18-45mm",
   "pid": "canon-eos-r50",
   "seller": "Bole Electronics",
   "rating": 4.8,
   "price": 116640,
   "units": 5,
   "mine": false
  },
  {
   "id": "L-108",
   "title": "iPad 10th Gen 64GB, Wi-Fi",
   "pid": "ipad-10th-gen",
   "seller": "Hawassa Surplus",
   "rating": 4.4,
   "price": 54240,
   "units": 17,
   "mine": false
  },
  {
   "id": "L-201",
   "title": "Samsung Galaxy S24 128GB (open box)",
   "pid": "galaxy-s24",
   "seller": "You",
   "rating": 4.9,
   "price": 78240,
   "units": 4,
   "mine": true
  },
  {
   "id": "L-202",
   "title": "Nike Air Max 90, size 10",
   "pid": "air-max-90",
   "seller": "You",
   "rating": 4.9,
   "price": 21440,
   "units": 1,
   "mine": true
  },
  {
   "id": "L-203",
   "title": "JBL Charge 5 Portable Speaker",
   "pid": "jbl-charge-5",
   "seller": "You",
   "rating": 4.9,
   "price": 23840,
   "units": 0,
   "mine": true
  },
  {
   "id": "L-109",
   "title": "Apple iPhone 15 128GB, factory unlocked",
   "pid": "iphone-15",
   "seller": "Bole Electronics",
   "rating": 4.8,
   "price": 108500,
   "units": 6,
   "mine": false
  },
  {
   "id": "L-110",
   "title": "Samsung Galaxy A55 5G 256GB, sealed",
   "pid": "galaxy-a55",
   "seller": "Addis Tech Hub",
   "rating": 4.7,
   "price": 46800,
   "units": 12,
   "mine": false
  },
  {
   "id": "L-111",
   "title": "Xiaomi Redmi Note 13 Pro 256GB",
   "pid": "redmi-note-13-pro",
   "seller": "Abay Deals",
   "rating": 4.6,
   "price": 36200,
   "units": 15,
   "mine": false
  },
  {
   "id": "L-112",
   "title": "Apple AirPods Pro 2nd Gen, USB-C",
   "pid": "airpods-pro-2",
   "seller": "Lalibela & Co.",
   "rating": 4.7,
   "price": 34500,
   "units": 8,
   "mine": false
  }
 ],
 "watch": {
  "galaxy-s24": {
   "target": 73600,
   "alert": true
  },
  "iphone-15": {
   "target": 89000,
   "alert": true
  },
  "galaxy-a55": {
   "target": 37500,
   "alert": true
  },
  "pixel-8": {
   "target": 56500,
   "alert": true
  },
  "sony-wh1000xm5": {
   "target": 37600,
   "alert": true
  },
  "ideapad-slim-5": {
   "target": 79200,
   "alert": false
  },
  "ps5-slim-digital": {
   "target": 58400,
   "alert": true
  },
  "garmin-forerunner-265": {
   "target": 44000,
   "alert": true
  },
  "air-max-90": {
   "target": 12640,
   "alert": true
  },
  "canon-eos-r50": {
   "target": 95840,
   "alert": false
  },
  "ipad-10th-gen": {
   "target": 44640,
   "alert": true
  }
 },
 "activity": [
  {
   "t": "2026-12-14T16:20:00",
   "text": "Sold 4 \u00d7 Nike Air Max 90 on Merkato Online for ETB 88,960"
  },
  {
   "t": "2026-12-13T10:05:00",
   "text": "Bought 2 \u00d7 Garmin Forerunner 265 from Habesha Market"
  },
  {
   "t": "2026-12-10T09:30:00",
   "text": "Bought 3 \u00d7 iPad 10th Gen 64GB from Addis Mart"
  },
  {
   "t": "2026-12-07T18:12:00",
   "text": "Set a target of ETB 73,600 on Samsung Galaxy S24"
  },
  {
   "t": "2026-08-03T12:00:00",
   "text": "Account created"
  }
 ]
};
