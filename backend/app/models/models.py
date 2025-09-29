# BabyBargains-IMS
# backend/app/models/models.py
# Adapted from: https://docs.pydantic.dev/latest/concepts/models/#extra-data

'''
Collections are defined as pydantic models.
Allows for treating collections as classes.
Can be "dumped" as dicts for query handling.
'''


from enum import Enum
from typing import Optional, List
from pydantic import BaseModel, Field, create_model
from datetime import datetime

# ------------[Other]----------------
class BulkDeleteRequest(BaseModel):
    itemDescs: List[str]
# ------------[Enums]----------------
class ItemClass(str, Enum):
    FOOD = "food"
    MED = "med"
    CARE = "care"
    CLOTHING = "clothing"
    TOYS = "toys"

class OrderStatus(str, Enum):
    INCOMPLETE = "incomplete"
    PARTIAL = "partial"
    COMPLETE = "complete"

class EmployeeClass(str, Enum):
    ADMIN = "admin"
    MANAGER = "manager"
    CLERK = "clerk"
    STOCKTAKING = "stocktaking"

class Interest(str, Enum):
    STAGNANT = "stagnant"
    SLOW = "slow"
    NORMAL = "normal"
    BESTSELLER = "bestseller"

# ------------[Collections]----------------
class Employee(BaseModel):
    emplID: str
    emplName: str
    emplClass: EmployeeClass
    emplEmail: Optional[str] = None
    emplPhone: Optional[str] = None
    emplLocation: str 
    emplPass: str

class Branch(BaseModel):
    branchID: str
    branchName: str
    branchManager: str 
    branchContact: str

class Items(BaseModel):
    itemCode: str
    itemDesc: str
    itemColour: str
    itemCost: float 
    itemSell: float 
    itemLocation: str 
    itemOrder: str 
    itemClass: ItemClass
    dateIN: str
    expiry: str
    expired: bool
    intrest: Interest
    counted: bool
    damaged:bool

class Order(BaseModel):
    orderNum: str
    supplierID: str                
    status: OrderStatus
    orderDate: str
    orderItems: list[Items]

class Supplier(BaseModel):
    supplierID: str
    supplierName: str
    supplierContact: Optional[str] = None
    supplierPhone: Optional[str] = None
    supplierCatalogue: list[Items] = Field(default_factory=list)

class Transfer(BaseModel):
    transferNum: str
    transferDate: str
    transferSrc: str 
    transferDest: str 
    transferAuth: str 
    completed: bool
    transferItems: list[Items] = Field(default_factory=list)

# ------------[update collections]----------------
class UpdateEmployee(BaseModel):
    emplID: Optional[str] = None
    emplName: Optional[str] = None
    emplClass: Optional[EmployeeClass] = None
    emplEmail: Optional[str] = None
    emplPhone: Optional[str] = None
    emplLocation: Optional[str] = None 
    emplPass: Optional[str] = None 

class UpdateBranch(BaseModel):
    branchID: Optional[str] = None
    branchName: Optional[str] = None
    branchManager: Optional[str] = None 
    branchContact: Optional[str] = None


class UpdateItems(BaseModel):
    itemCode: Optional[str] = None
    itemDesc: Optional[str] = None
    itemClass: Optional[ItemClass] = None
    itemColour: Optional[str] = None
    inTransit: Optional[bool] = None
    itemCost: Optional[float ] = None
    itemSell: Optional[float ] = None
    itemLocation: Optional[str] = None 
    itemOrder: Optional[str] = None 
    dateIN: Optional[str] = None
    expiry: Optional[str] = None
    expired: Optional[bool] = None
    intrest: Optional[Interest] = None
    damaged:Optional[bool] = None

class UpdateOrder(BaseModel):
    orderNum: Optional[str] = None
    supplierID: Optional[str] = None                
    status: Optional[OrderStatus] = None
    orderDate: str
    orderItems: Optional[List[Items]] = None

class UpdateSupplier(BaseModel):
    supplierID: Optional[str] = None
    supplierName: Optional[str] = None
    supplierContact: Optional[str] = None
    supplierPhone: Optional[str] = None
    supplierCatalogue: Optional[List[Items]] = None

class UpdateTransfer(BaseModel):
    transferNum: Optional[str] = None
    transferDate: str
    transferSrc: Optional[str] = None 
    transferDest: Optional[str] = None 
    transferAuth: Optional[str] = None 
    completed: Optional[bool] = None
    transferItems: Optional[List[Items]] = None
