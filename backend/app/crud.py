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

async def createBulkItem(manyItemData: dict):
    result = await db["items"].insert_many(manyItemData)
    return [str(_id) for _id in result.inserted_ids]

#-----------------[Delete]-----------------------
async def deleteBranch(branchData: dict):
    result = await db["branch"].delete_one(branchData)
    return {"deleted": result.deleted_count}

async def deleteEmployee(employeeData: dict):
    result = await db["employee"].delete_one(employeeData)
    return {"deleted": result.deleted_count}

async def deleteSupplier(supplierData: dict):
    result = await db["supplier"].delete_one(supplierData)
    return {"deleted": result.deleted_count}

async def deleteOrder(orderData: dict):
    result = await db["order"].delete_one(orderData)
    return {"deleted": result.deleted_count}

async def deleteTransfer(transferData: dict):
    result = await db["transfer"].delete_one(transferData)
    return {"deleted": result.deleted_count}

async def deleteSingleItem(itemData: dict):
    result = await db["items"].delete_one(itemData)
    return {"deleted": result.deleted_count}

async def deleteBulkItem(itemData: dict):
    result = await db["items"].delete_many(itemData)
    return {"deleted": result.deleted_count}

#-----------------[Find]-----------------------
async def findBranch(query: dict):
    cursor = db["branch"].find(query)
    docs = await cursor.to_list(length=1000)
    return docs

async def findEmployee(query: dict):
    cursor = db["employee"].find(query)
    docs = await cursor.to_list(length=1000)
    return docs

async def findSupplier(query: dict):
    cursor = db["supplier"].find(query)
    docs = await cursor.to_list(length=1000)
    return docs

async def findOrder(query: dict):
    cursor = db["order"].find(query)
    docs = await cursor.to_list(length=1000)
    return docs

async def findTransfer(query: dict):
    cursor = db["transfer"].find(query)
    docs = await cursor.to_list(length=1000)
    return docs

async def findItem(query: dict):
    cursor = db["items"].find(query)
    docs = await cursor.to_list(length=1000)
    return docs