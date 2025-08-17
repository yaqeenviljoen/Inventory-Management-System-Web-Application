// babybargains-ims/db/seed.js
// This is the inital seed of babyBargainsDB

use babyBargainsDB;

db.employee.insesrtMany([
    {itemCode : ""},
]);

db.branch.insesrtMany([
    {itemCode : ""},
]);

db.order.insesrtMany([
    {itemCode : ""},
]);

db.supplier.insesrtMany([
    {itemCode : ""},
]);

db.transfer.insesrtMany([
    {itemCode : ""},
]);

db.items.insesrtMany([
    {itemCode : "", itemDesc : "", itemCost : 0.0, itemSell : 0.0, itemLocation : "", itemOrder : "", itemClass : "", itemType : "", itemQty : 1},
]);