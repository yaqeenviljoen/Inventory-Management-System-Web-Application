// babybargains-ims/db/seed.js
// This is the initial seed of babyBargainsDB

use("babybargains");

// ========== Employees ==========
db.employee.insertMany([
    { "emplID": "JHNALC002", "name": "Alice Johnson", "emplClass": "manager", "emplEmail": "alice@babybargains.com", "emplPhone": "082 893 7862", "emplLocation": "RND456" },
    { "emplID": "STHBRN001", "name": "Brian Smith", "emplClass": "clerk", "emplEmail": "alice@babybargains.com", "emplPhone": "021 498 7352", "emplLocation": "ATH855" }
]);

// ========== Branches ==========
db.branch.insertMany([
    { "branchID": "RND456", "branchName": "Randburg Store", "branchManager": "JHNALC002" },
    { "branchID": "ATH855", "branchName": "Athlone Store", "branchManager": "STHBRN001" }
]);

// ========== Orders ==========
db.order.insertMany([
    { 
        "orderNum": "O-000001", 
        "orderSupp": "PMP022", 
        "orderDate": { "$date": "2025-08-17T17:30:00Z" }, 
        "orderStatus": "PENDING", 
        "orderItems": [
            { "itemCode": "I-000001", "quantity": 10 },
            { "itemCode": "I-000002", "quantity": 5 }
        ]
    }
]);

// ========== Suppliers ==========
db.supplier.insertMany([
    { 
        "supplierID": "PMP022", 
        "supplierName": "Baby World Suppliers", 
        "supplierContact": "babyworld@example.com", 
        "supplierCatalogue": [
            { "itemCode": "I-000001", "desc": "Baby Formula" },
            { "itemCode": "I-000002", "desc": "Pacifiers Pack" }
        ]
    }
]);

// ========== Transfers ==========
db.transfer.insertMany([
    { 
        "transferNum": "T-000001", 
        "transferDate": "2025-08-17", 
        "transferSrc": "ATH855", 
        "transferDest": "RND456", 
        "transferAuth": "JHNALC002", 
        "transferItems": [
            { "itemCode": "I-000001", "quantity": 3 },
            { "itemCode": "I-000002", "quantity": 2 }
        ]
    }
]);

// ========== Items ==========
db.items.insertMany([
  {
    "itemCode": "I-000001",
    "itemDesc": "Organic baby formula - stage 1",
    "itemCost": 12.50,
    "itemSell": 18.00,
    "itemLocation": "RND456",
    "itemOrder": "O-000001",
    "itemClass": "food",
    "itemType": "bulk",
    "itemQty": 20,
    "dateIN": "2025/08/01",
    "expiry": "2026/01/01"
  },
  {
    "itemCode": "I-000002",
    "itemDesc": "Infant cereal with iron",
    "itemCost": 4.20,
    "itemSell": 7.50,
    "itemLocation": "ATH855",
    "itemOrder": "O-000001",
    "itemClass": "food",
    "itemType": "unit",
    "itemQty": 35,
    "dateIN": "2025/08/02",
    "expiry": "2026/02/15"
  },
  {
    "itemCode": "I-000003",
    "itemDesc": "Baby lotion - sensitive skin",
    "itemCost": 3.10,
    "itemSell": 6.20,
    "itemLocation": "BVT289",
    "itemOrder": "O-000001",
    "itemClass": "care",
    "itemType": "unit",
    "itemQty": 50,
    "dateIN": "2025/08/03",
    "stagnant": ""
  },
  {
    "itemCode": "I-000004",
    "itemDesc": "Infant vitamin D drops",
    "itemCost": 6.00,
    "itemSell": 9.50,
    "itemLocation": "RND456",
    "itemOrder": "O-000001",
    "itemClass": "med",
    "itemType": "unit",
    "itemQty": 15,
    "dateIN": "2025/08/03",
    "expiry": "2026/05/01"
  },
  {
    "itemCode": "I-000005",
    "itemDesc": "Cotton baby blanket",
    "itemCost": 8.00,
    "itemSell": 14.00,
    "itemLocation": "ATH855",
    "itemOrder": "O-000001",
    "itemClass": "clothing",
    "itemType": "unit",
    "itemQty": 10,
    "dateIN": "2025/08/04",
    "stagnant": ""
  },
  {
    "itemCode": "I-000006",
    "itemDesc": "Plush teddy bear rattle",
    "itemCost": 5.50,
    "itemSell": 9.00,
    "itemLocation": "BVT289",
    "itemOrder": "O-000001",
    "itemClass": "toys",
    "itemType": "unit",
    "itemQty": 25,
    "dateIN": "2025/08/04",
    "stagnant": ""
  },
  {
    "itemCode": "I-000007",
    "itemDesc": "Baby travel stroller",
    "itemCost": 85.00,
    "itemSell": 120.00,
    "itemLocation": "RND456",
    "itemOrder": "O-000001",
    "itemClass": "travel",
    "itemType": "bulk",
    "itemQty": 5,
    "dateIN": "2025/08/05",
    "stagnant": ""
  },
  {
    "itemCode": "I-000008",
    "itemDesc": "Soothing diaper rash cream",
    "itemCost": 2.90,
    "itemSell": 5.50,
    "itemLocation": "ATH855",
    "itemOrder": "O-000001",
    "itemClass": "med",
    "itemType": "unit",
    "itemQty": 40,
    "dateIN": "2025-08-05",
    "expiry": "2026/03/15"
  },
]);
