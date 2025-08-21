// babybargains-ims/db/seed.js
// This is the initial seed of babyBargainsDB

//use babyBargainsDB;

// ========== Employees ==========
db.employee.insertMany([
    { "emplID": "JHNALC002", "name": "Alice", "surname": "Johnson", "emplClass": "Manager", "emplLocation": "RND456" },
    { "emplID": "STHBRN001", "name": "Brian", "surname": "Smith", "emplClass": "Clerk", "emplLocation": "ATH855" }
]);

// ========== Branches ==========
db.branch.insertMany([
    { "branchID": "B-001", "branchName": "Randburg Store", "branchManager": "JHNALC002" },
    { "branchID": "B-002", "branchName": "Athlone Store", "branchManager": "STHBRN001" }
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
        "transferDate": { "$date": "2025-08-17T17:30:00Z" }, 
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
    "dateIN": { "$date": "2025-08-01T09:00:00Z" },
    "expiry": { "$date": "2026-01-01T00:00:00Z" }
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
    "dateIN": { "$date": "2025-08-02T09:30:00Z" },
    "expiry": { "$date": "2026-02-15T00:00:00Z" }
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
    "dateIN": { "$date": "2025-08-03T10:00:00Z" },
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
    "dateIN": { "$date": "2025-08-03T11:15:00Z" },
    "expiry": { "$date": "2026-05-01T00:00:00Z" }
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
    "dateIN": { "$date": "2025-08-04T08:45:00Z" },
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
    "dateIN": { "$date": "2025-08-04T09:10:00Z" },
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
    "dateIN": { "$date": "2025-08-05T12:00:00Z" },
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
    "dateIN": { "$date": "2025-08-05T13:30:00Z" },
    "expiry": { "$date": "2026-03-15T00:00:00Z" }
  },
]);
