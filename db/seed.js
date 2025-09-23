// babybargains-ims/db/seed.js
// This is the initial seed of babyBargainsDB

use("babyBargainsDB");

// ========== Employees ==========
db.employee.insertMany([
    { "emplID": "JHNALC002", "emplName": "Alice Johnson", "emplClass": "admin", "emplEmail": "alice@babybargains.com", "emplPhone": "082 893 7862", "emplLocation": "RND456", "emplPass":"123123" },
    { "emplID": "STHBRN001", "emplName": "Brian Smith", "emplClass": "clerk", "emplEmail": "alice@babybargains.com", "emplPhone": "021 498 7352", "emplLocation": "ATH855" , "emplPass":"123123"}
]);

// ========== Branches ==========
db.branch.insertMany([
    { "branchID": "RND456", "branchName": "Randburg Store", "branchManager": "JHNALC002", "branchContact":"080 900 0765" },
    { "branchID": "ATH855", "branchName": "Athlone Store", "branchManager": "STHBRN001", "branchContact":"021 853 7742" }
]);

// ========== Orders ==========
db.order.insertMany([
    { 
        "orderNum": "O-000001", 
        "supplierID": "PMP022",
        "status": "partial",
        "orderDate": "2025/08/17", 
        "orderItems": [
            {
              "itemCode": "I-ff0001",
              "itemDesc": "Organic baby formula - stage 1",
              "itemCost": 12.50,
              "itemOrder": "O-000001",
              "itemClass": "food",
            },
            {
              "itemCode": "I-ff0002",
              "itemDesc": "Infant cereal with iron",
              "itemCost": 4.20,
              "itemOrder": "O-000001",
              "itemClass": "food",
            }
        ]
    }
]);

// ========== Suppliers ==========
db.supplier.insertMany([
    { 
        "supplierID": "PMP022", 
        "supplierName": "Baby World Suppliers", 
        "supplierContact": "babyworld@example.com",
        "supplierPhone": "083 512 7854", 
        "supplierCatalogue": [
          {
            "itemCode": "I-ca0003",
            "itemDesc": "Baby lotion - sensitive skin",
            "itemCost": 3.10,
            "itemClass": "care",
          },
          {
            "itemCode": "I-mm0004",
            "itemDesc": "Infant vitamin D drops",
            "itemCost": 6.00,
            "itemClass": "med",
          }
        ]
    }
]);

// ========== Transfers ==========
db.transfer.insertMany([
    { 
        "transferNum": "T-000001", 
        "transferDate": "2025/08/17", 
        "transferSrc": "ATH855", 
        "transferDest": "RND456", 
        "transferAuth": "JHNALC002", 
        "completed": false,
        "transferItems": [
            {
              "itemCode": "I-cl0005",
              "itemDesc": "Cotton baby blanket",
              "itemCost": 8.00,
              "itemSell": 14.00,
              "itemLocation": "ATH855",
              "itemOrder": "O-000001",
              "itemClass": "clothing",
              "dateIN": "2025/08/04",
              "interest": "slow",
              "counted": false,
              "damaged":false
            },
            {
              "itemCode": "I-tt0006",
              "itemDesc": "Plush teddy bear rattle",
              "itemCost": 5.50,
              "itemSell": 9.00,
              "itemLocation": "BVT289",
              "itemOrder": "O-000001",
              "itemClass": "toys",
              "dateIN": "2025/08/04",
              "interest": "normal",
              "counted": false,
              "damaged":false
            }
        ]
    }
]);

// ========== Items ==========
db.items.insertMany([
  {
    "itemCode": "I-ff0001",
    "itemDesc": "Organic baby formula - stage 1",
    "itemCost": 12.50,
    "itemSell": 18.00,
    "itemLocation": "RND456",
    "itemOrder": "O-000001",
    "itemClass": "food",
    "dateIN": "2025/08/01",
    "expiry": "2026/01/01",
    "expired": true,
    "interest": "slow",
    "counted": false,
    "damaged":false
  },
  {
    "itemCode": "I-ff0002",
    "itemDesc": "Infant cereal with iron",
    "itemCost": 4.20,
    "itemSell": 7.50,
    "itemLocation": "ATH855",
    "itemOrder": "O-000001",
    "itemClass": "food",
    "dateIN": "2025/08/02",
    "expiry": "2026/02/15",
    "expired": true,
    "interest": "slow",
    "counted": false,
    "damaged":false
  },
  {
    "itemCode": "I-ca0003",
    "itemDesc": "Baby lotion - sensitive skin",
    "itemCost": 3.10,
    "itemSell": 6.20,
    "itemLocation": "BVT289",
    "itemOrder": "O-000001",
    "itemClass": "care",
    "dateIN": "2025/08/03",
    "interest": "slow",
    "counted": false,
    "damaged":false
  },
  {
    "itemCode": "I-mm0004",
    "itemDesc": "Infant vitamin D drops",
    "itemCost": 6.00,
    "itemSell": 9.50,
    "itemLocation": "RND456",
    "itemOrder": "O-000001",
    "itemClass": "med",
    "dateIN": "2025/08/03",
    "expiry": "2026/05/01",
    "expired":true,
    "interest":"slow",
    "counted":false,
    "damaged":false
  },
  {
    "itemCode": "I-cl0005",
    "itemDesc": "Cotton baby blanket",
    "itemCost": 8.00,
    "itemSell": 14.00,
    "itemLocation": "ATH855",
    "itemOrder": "O-000001",
    "itemClass": "clothing",
    "dateIN": "2025/08/04",
    "interest": "slow",
    "counted": false,
    "damaged":false
  },
  {
    "itemCode": "I-tt0006",
    "itemDesc": "Plush teddy bear rattle",
    "itemCost": 5.50,
    "itemSell": 9.00,
    "itemLocation": "BVT289",
    "itemOrder": "O-000001",
    "itemClass": "toys",
    "dateIN": "2025/08/04",
    "interest": "slow",
    "counted": false,
    "damaged":false
  },
  {
    "itemCode": "I-ca0007",
    "itemDesc": "Baby travel stroller",
    "itemCost": 85.00,
    "itemSell": 120.00,
    "itemLocation": "RND456",
    "itemOrder": "O-000001",
    "itemClass": "care",
    "dateIN": "2025/08/05",
    "interest": "slow",
    "counted": false,
    "damaged":false
  },
  {
    "itemCode": "I-mm0008",
    "itemDesc": "Soothing diaper rash cream",
    "itemCost": 2.90,
    "itemSell": 5.50,
    "itemLocation": "ATH855",
    "itemOrder": "O-000001",
    "itemClass": "med",
    "dateIN": "2025/08/05",
    "expiry": "2026/03/15",
    "expired":true,
    "interest":"slow",
    "counted":false,
    "damaged":false
  },
]);
