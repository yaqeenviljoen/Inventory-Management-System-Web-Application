# BabyBargains-IMS
# backend/app/routes/routes.py

'''
This module contains a router that exposes the API
to the internet. Data is extracted from the query URL
or body of the request and is passed to functions
from crud.py.
'''

from fastapi import APIRouter, Body
from typing import Optional

# I know you're tempted to import * but DONT. It make circular import
from ..models.models import BulkDeleteRequest, Employee, Branch, Items, Order, Supplier, Transfer, UpdateBranch, UpdateEmployee, UpdateItems, UpdateOrder, UpdateSupplier, UpdateTransfer
from ..crud import createBranch, createBulkItem, createEmployee, createOrder, createSingleItem, createSupplier, createTransfer, deleteBranch, deleteBulkItems, deleteEmployee, deleteOrder, deleteSingleItem, deleteSupplier, deleteTransfer, findBranch, findDashData, findEmployee, findSupplier, findOrder, findItem, findTransfer, setItemsCounted, updateBranch, updateItem, updateOrder, updateSupplier, updateTransfer

router = APIRouter()

# ------------[POST]-----------
@router.post("/add/branch")
async def addBranch(branch: Branch):
    data = branch.model_dump()
    return await createBranch(data)

@router.post("/add/employee")
async def addEmployee(employee: Employee):
    data = employee.model_dump()
    return await createEmployee(data)

@router.post("/add/supplier")
async def addSupplier(supplier: Supplier):
    data = supplier.model_dump()
    return await createSupplier(data)

@router.post("/add/order")
async def addOrder(order: Order):
    data = order.model_dump()
    return await createOrder(data)

@router.post("/add/transfer")
async def addTransfer(transfer: Transfer):
    data = transfer.model_dump()
    return await createTransfer(data)

@router.post("/add/items/single")
async def addItemS(item: Items):
    data = item.model_dump()
    return await createSingleItem(data)

@router.post("/add/items/bulk")
async def addItemB(items: list[Items]):
    data = [item.model_dump() for item in items]
    return await createBulkItem(data)

@router.post("/search/supplier")
async def getSupplier(
    supplierID: str = None,
    supplierName: str = None,
    supplierContact: str = None,
    supplierPhone: str = None,
    supplierCatalogueItemCode: Optional[str] = None
):
    filters = {}
    if supplierID:
        filters["supplierID"] = supplierID
    if supplierName:
        filters["supplierName"] = supplierName
    if supplierContact:
        filters["supplierContact"] = supplierContact
    if supplierPhone:
        filters["supplierPhone"] = supplierPhone
    if supplierCatalogueItemCode:
        filters["supplierCatalogue.itemCode"] = supplierCatalogueItemCode
    return await findSupplier(filters)

@router.post("/search/order")
async def getOrder(
    orderNum: str = None,
    supplierID: str = None,                
    status: str = None,
    orderDate: str = None,
    orderItems: str = None,
):
    filters = {}
    if orderNum:
        filters["orderNum"] = orderNum
    if supplierID:
        filters["supplierID"] = supplierID
    if status:
        filters["status"] = status
    if orderDate:
        filters["orderDate"] = orderDate
    if orderItems:
        filters["orderItems.itemCode"] = orderItems
    return await findOrder(filters)

@router.post("/delete/bulkitem")
async def removeBulkItem(query: BulkDeleteRequest):
    return await deleteBulkItems(query.itemDescs)

# sets all items "counted" field to true/false for branchID
@router.post("/items/set-counted")
async def setCounted(branchID: str, counted: bool = Body(..., embed=True)):
    return await setItemsCounted(branchID, counted)

# ------------[GET]-----------
@router.get("/search/branch")
async def getBranch(
    branchID: str = None,
    branchName: str = None,
    branchManager: str = None,
    branchContact: str = None
):
    filters = {}
    if branchID:
        filters["branchID"] = branchID
    if branchName:
        filters["branchName"] = branchName
    if branchManager:
        filters["branchManager"] = branchManager
    if branchContact:
        filters["branchContact"] = branchContact
    return await findBranch(filters)

@router.get("/search/employee")
async def getEmployee(
    emplID: str = None,
    emplName: str = None,
    emplClass: str = None,
    emplEmail: str = None,
    emplPhone: str = None,
    emplLocation: str = None,
    emplPass: str = None
):
    filters = {}
    if emplID:
        filters["emplID"] = emplID
    if emplName:
        filters["emplName"] = emplName
    if emplClass:
        filters["emplClass"] = emplClass
    if emplEmail:
        filters["emplEmail"] = emplEmail
    if emplPhone:
        filters["emplPhone"] = emplPhone
    if emplLocation:
        filters["emplLocation"] = emplLocation
    if emplPass:
        filters["emplPass"] = emplPass
    return await findEmployee(filters)

@router.get("/search/item")
async def getItem(
    itemCode: str = None,
    itemDesc: str = None,
    itemClass: str = None,
    itemColour: str = None,
    itemCost: Optional[float] = None, # 
    itemSell: Optional[float] = None, # 
    itemLocation: str = None,
    itemOrder: str = None,
    dateIN: str = None,
    expiry: str = None,
    expired: Optional[bool] = None,
    interest: str = None,
    counted: Optional[bool] = None,
    damaged: Optional[bool] = None
):
    filters = {}
    if itemCode:
        filters["itemCode"] = itemCode
    if itemDesc:
        filters["itemDesc"] = itemDesc
    if itemClass:
        filters["itemClass"] = itemClass
    if itemColour:
        filters["itemColour"] = itemColour
    if itemCost is not None:
        filters["itemCost"] = itemCost
    if itemSell is not None:
        filters["itemSell"] = itemSell
    if itemLocation:
        filters["itemLocation"] = itemLocation
    if itemOrder:
        filters["itemOrder"] = itemOrder
    if dateIN:
        filters["dateIN"] = dateIN
    if expiry:
        filters["expiry"] = expiry
    if expired is not None:
        filters["expired"] = expired
    if interest:
        filters["interest"] = interest
    if counted is not None:
        filters["counted"] = counted
    if damaged is not None:
        filters["damaged"] = damaged
    return await findItem(filters)

@router.get("/search/transfer")
async def getTransfer(
    transferNum: str = None,
    transferDate: str = None, 
    transferSrc: str = None,
    transferDest: str = None,
    transferAuth: str = None,
    completed: Optional[bool] = None,
    transferItems: str = None,
):
    filters = {}
    if transferNum:
        filters["transferNum"] = transferNum
    if transferDate:
        filters["transferDate"] = transferDate
    if transferSrc:
        filters["transferSrc"] = transferSrc
    if transferDest:
        filters["transferDest"] = transferDest
    if transferAuth:
        filters["transferAuth"] = transferAuth
    if completed is not None:
        filters["completed"] = completed
    if transferItems:
        filters["transferItems.itemCode"] = transferItems
    return await findTransfer(filters)

# get dashboard data for employee logged in
@router.get("/dashdata")
async def getDashData(emplID: str):
    return await findDashData(emplID)

# ------------[DELETE]-----------
@router.delete("/delete/branch/{branchID}")
async def removeBranch(branchID:str):
    return await deleteBranch(branchID)

@router.delete("/delete/employee/{emplID}")
async def removeEmployee(emplID:str):
    return await deleteEmployee(emplID)

@router.delete("/delete/supplier/{supplierID}")
async def removeSupplier(supplierID:str):
    return await deleteSupplier(supplierID)

@router.delete("/delete/order/{orderNum}")
async def removeOrder(orderNum:str):
    return await deleteOrder(orderNum)

@router.delete("/delete/transfer/{transferNum}")
async def removeTransfer(transferNum:str):
    return await deleteTransfer(transferNum)

@router.delete("/delete/item/{itemCode}")
async def removeItem(itemCode:str):
    return await deleteSingleItem(itemCode)

# ------------[PATCH]-----------
@router.patch("/edit/branch/{id}")
async def editBranch(branchID: str, changes: UpdateBranch):
    return await updateBranch(branchID, changes.model_dump())

@router.patch("/edit/employee/{id}")
async def editEmployee(employeeID: str, changes: UpdateEmployee):
    return await updateSupplier(employeeID, changes.model_dump())

@router.patch("/edit/supplier/{id}")
async def editSupplier(supplierID: str, changes: UpdateSupplier):
    return await updateSupplier(supplierID, changes.model_dump())

@router.patch("/edit/order/{id}")
async def editOrder(orderNum: str, changes: UpdateOrder):
    return await updateOrder(orderNum, changes.model_dump())

@router.patch("/edit/transfer/{id}")
async def editTransfer(transferNum: str, changes: UpdateTransfer):
    return await updateTransfer(transferNum, changes.model_dump())

@router.patch("/edit/item/{id}")
async def editItem(itemCode: str, changes: UpdateItems):
    return await updateItem(itemCode, changes.model_dump())