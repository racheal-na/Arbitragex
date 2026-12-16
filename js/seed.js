/* ArbitrageX seed data. Loaded into localStorage on first visit; "Reset data" in the admin dashboard restores it.
   Admin credentials live in users[0] below. This is a browser-only store: not suitable for real secrets. */
window.AX_SEED = {
 "version": 1,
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
  }
 ],
 "watch": {
  "galaxy-s24": {
   "target": 73600,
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
