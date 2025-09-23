#backend/app/crud.py
from typing import List
from .database import db

#-----------------[ create]-----------------------
async def createBranch(branchData: dict):
    result = await db["branch"].insert_one(branchData)
    return {"id": str(result.inserted_id)}

async def createEmployee(employeeData: dict):
    result = await db["employee"].insert_one(employeeData)
    return {"id": str(result.inserted_id)}

async def createSupplier(supplierData: dict):
    result = await db["supplier"].insert_one(supplierData)
    return {"id": str(result.inserted_id)}

async def createOrder(orderData: dict):
    result = await db["order"].insert_one(orderData)
    return {"id": str(result.inserted_id)}

async def createTransfer(transferData: dict):
    result = await db["transfer"].insert_one(transferData)
    return {"id": str(result.inserted_id)}

async def createSingleItem(itemData: dict):
    result = await db["items"].insert_one(itemData)
    return {"id": str(result.inserted_id)}

async def createBulkItem(manyItemData: list[dict]):
    result = await db["items"].insert_many(manyItemData)
    return {"ids": [str(_id) for _id in result.inserted_ids]}

#-----------------[Delete]-----------------------
async def deleteBranch(branchID: str):
    result = await db["branch"].delete_one({"branchID":branchID})
    return {"deleted": result.deleted_count}

async def deleteEmployee(emplID: str):
    result = await db["employee"].delete_one({"emplID":emplID})
    return {"deleted": result.deleted_count}

async def deleteSupplier(supplierID: str):
    result = await db["supplier"].delete_one({"supplierID":supplierID})
    return {"deleted": result.deleted_count}

async def deleteOrder(orderNum: str):
    result = await db["order"].delete_one({"orderNum":orderNum})
    return {"deleted": result.deleted_count}

async def deleteTransfer(transferNum: str):
    result = await db["transfer"].delete_one({"transferNum":transferNum})
    return {"deleted": result.deleted_count}

async def deleteSingleItem(itemCode: str):
    result = await db["items"].delete_one({"itemCode":itemCode})
    return {"deleted": result.deleted_count}

async def deleteBulkItems(itemDescs: List[str]):
    result = await db["items"].delete_many({"itemDesc": {"$in":itemDescs}})
    return {"deleted": result.deleted_count}

#-----------------[Find]-----------------------
async def findBranch(query: dict):
    cursor = db["branch"].find(query)
    results = []
    async for doc in cursor:
        doc["_id"] = str(doc["_id"])
        results.append(doc)
    return results

async def findEmployee(query: dict):
    cursor = db["employee"].find(query)
    results = []
    async for doc in cursor:
        doc["_id"] = str(doc["_id"])
        results.append(doc)
    return results

async def findSupplier(query: dict):
    cursor = db["supplier"].find(query)
    results = []
    async for doc in cursor:
        doc["_id"] = str(doc["_id"])
        results.append(doc)
    return results

async def findOrder(query: dict):
    cursor = db["order"].find(query)
    results = []
    async for doc in cursor:
        doc["_id"] = str(doc["_id"])
        results.append(doc)
    return results

async def findTransfer(query: dict):
    cursor = db["transfer"].find(query)
    results = []
    async for doc in cursor:
        doc["_id"] = str(doc["_id"])
        results.append(doc)
    return results

async def findItem(query: dict):
    cursor = db["items"].find(query)
    results = []
    async for doc in cursor:
        doc["_id"] = str(doc["_id"])
        results.append(doc)
    return results

# get dashboard data for employee logged in
# total stock for location
# db.items.countDocuments({itemLocation:"itemLocation"});
# total damaged items for location
# db.items.countDocuments({itemLocation:"itemLocation", damaged:true});
# total transfers
# db.order.find(
#     { $or:
#         [{transferDest:""},
#         {transferSrc:""}],
#         completed:false
#     }
# );
async def findDashData(query: str):
    try:
        # get branch of employee
        empl = await db["employee"].find_one({"emplID": query})
        if not empl:
            return {"error": "emplID not found."}
        
        branchID = empl.get("emplLocation")
        if not branchID:
            return{"error": "Employee is not assigned to a branch."}
        
        # get total stock for branchID
        totalStock = await db["items"].count_documents({"itemLocation": branchID})

        # get total damaged items for branchID
        totalDamaged = await db["items"].count_documents({"itemLocation": branchID, "damaged": True})

        # get transfers that branchID is involved in that are "completed": false
        transferFinder = db["transfer"].find(
            {
                "$and":[
                    {"completed": False},
                    {"$or": [
                        {"transferSrc": branchID},
                        {"transferDest": branchID}
                    ]}
                ]
            },
            {
                "transferNum":1
            }
        )
        transfers = await transferFinder.to_list(length=None)

        transferNums = [
            t["transferNum"] for t in transfers
        ]

        return {
            "branchID": branchID,
            "totalStock": totalStock,
            "totalDamaged": totalDamaged,
            "pendingTransfers": transferNums
        }
    except Exception as e:
        return {"error": str(e)}


#-----------------[update]-----------------------
async def updateBranch(branchID: str, query: dict):
    updates = {k:v for k, v in query.items() if v is not None}
    if not updates:
        return{"message" : "No fields to update."}
    result = await db["branch"].update_one(
        {"branchID": branchID},
        {"$set": updates}
    )
    return {"matched": result.matched_count, "modified": result.modified_count}

async def updateEmployee(employeeID: str, query: dict):
    updates = {k:v for k, v in query.items() if v is not None}
    if not updates:
        return{"message" : "No fields to update."}
    result = await db["employee"].update_one(
        {"employeeID": employeeID},
        {"$set": updates}
    )
    return {"matched": result.matched_count, "modified": result.modified_count}

async def updateSupplier(supplierID: str, query: dict):
    updates = {k:v for k, v in query.items() if v is not None}
    if not updates:
        return{"message" : "No fields to update."}
    result = await db["supplier"].update_one(
        {"supplierID": supplierID},
        {"$set": updates}
    )
    return {"matched": result.matched_count, "modified": result.modified_count}

async def updateOrder(orderNum: str, query: dict):
    updates = {k:v for k, v in query.items() if v is not None}
    if not updates:
        return{"message" : "No fields to update."}
    result = await db["order"].update_one(
        {"orderNum": orderNum},
        {"$set": updates}
    )
    return {"matched": result.matched_count, "modified": result.modified_count}

async def updateTransfer(transferNum: str, query: dict):
    updates = {k:v for k, v in query.items() if v is not None}
    if not updates:
        return{"message" : "No fields to update."}
    result = await db["transfer"].update_one(
        {"transferNum": transferNum},
        {"$set": updates}
    )
    return {"matched": result.matched_count, "modified": result.modified_count}

async def updateItem(itemCode: str, query: dict):
    updates = {k:v for k, v in query.items() if v is not None}
    if not updates:
        return{"message" : "No fields to update."}
    result = await db["items"].update_one(
        {"itemCode": itemCode},
        {"$set": updates}
    )
    return {"matched": result.matched_count, "modified": result.modified_count}

# sets all items "counted" field to true/false
async def setItemsCounted(counted: bool):
    result = await db["items"].update_many({}, {"$set": {"counted":counted}})
    return {
        "matched": result.matched_count,
        "modified": result.modified_count,
        "counted": counted,
        "message": f"All items 'counted' set to {counted}"
    }