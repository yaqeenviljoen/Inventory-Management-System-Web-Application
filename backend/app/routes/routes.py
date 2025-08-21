from fastapi import APIRouter
from ..crud import *

router = APIRouter()

# ------------[POST]-----------
@router.post("/branch")
async def addBranch(item: dict):
    return await createBranch(item)

@router.post("/employee")
async def addEmployee(item: dict):
    return await createEmployee(item)

@router.post("/supplier")
async def addSupplier(item: dict):
    return await createSupplier(item)

@router.post("/order")
async def addOrder(item: dict):
    return await createOrder(item)

@router.post("/transfer")
async def addTransfer(item: dict):
    return await createTransfer(item)

@router.post("/items/single")
async def add_item(item: dict):
    return await createSingleItem(item)

@router.post("/items/bulk")
async def add_item(item: list[dict]):
    return await createBulkItem(item)


# ------------[GET]-----------
@router.get("/search/branch")
async def get_items(item:dict):
    documents = await findBranch(item)
    return documents

@router.get("/search/employee")
async def get_items(item:dict):
    documents = await findEmployee(item)
    return documents

@router.get("/search/supplier")
async def get_items(item:dict):
    documents = await findSupplier(item)
    return documents

@router.get("/search/order")
async def get_items(item:dict):
    documents = await findOrder(item)
    return documents

@router.get("/search/transfer")
async def get_items(item:dict):
    documents = await findTransfer(item)
    return documents

@router.get("/search/item")
async def get_items(item:dict):
    documents = await findItem(item)
    return documents