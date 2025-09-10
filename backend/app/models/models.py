# backend/app/models/models.py
# https://docs.pydantic.dev/latest/concepts/models/#extra-data

from enum import Enum
from typing import Optional, List
from pydantic import BaseModel, Field, create_model
from datetime import datetime

# ------------[Other]----------------
class BulkDeleteRequest(BaseModel):
    itemCodes: List[str]
# ------------[Enums]----------------
class ItemClass(str, Enum):
    FOOD = "food"
    MED = "med"
    CARE = "care"
    CLOTHING = "clothing"
    TOYS = "toys"

class OrderStatus(str, Enum):
    INCOMPLETE = "Incomplete"
    PARTIAL = "Partial"
    COMPLETE = "Complete"

class EmployeeClass(str, Enum):
    ADMIN = "admin"
    MANAGER = "manager"
    CLERK = "clerk"
    STOCKTAKING = "stocktaking"


# ------------[Collections]----------------
class Employee(BaseModel):
    emplID: str
    emplName: str
    emplClass: EmployeeClass
    emplEmail: Optional[str] = None
    emplPhone: Optional[str] = None
    emplLocation: str 


class Branch(BaseModel):
    branchID: str
    branchName: str
    branchManager: str 

class Items(BaseModel):
    itemCode: str
    itemDesc: str
    itemClass: ItemClass
    itemColour: str
    inTransit: bool
    itemCost: float 
    itemSell: float 
    itemLocation: str 
    itemOrder: str 
    dateIN: datetime
    expiry: datetime

class Order(BaseModel):
    orderNum: str
    supplierID: str                
    status: OrderStatus
    orderDate: datetime
    orderItems: list[Items]

class Supplier(BaseModel):
    supplierID: str
    supplierName: str
    supplierContact: Optional[str] = None
    supplierPhone: Optional[str] = None
    supplierCatalogue: list[Items] = Field(default_factory=list)

class Transfer(BaseModel):
    transferNum: str
    transferDate: datetime
    transferSrc: str 
    transferDest: str 
    transferAuth: str 
    transferItems: list[Items] = Field(default_factory=list)

# ------------[update collections]----------------
class UpdateEmployee(BaseModel):
    emplID: Optional[str] = None
    emplName: Optional[str] = None
    emplClass: Optional[EmployeeClass] = None
    emplEmail: Optional[str] = None
    emplPhone: Optional[str] = None
    emplLocation: Optional[str] = None 


class UpdateBranch(BaseModel):
    branchID: Optional[str] = None
    branchName: Optional[str] = None
    branchManager: Optional[str] = None 

class UpdateItems(BaseModel):
    itemCode: Optional[str] = None
    itemDesc: Optional[str] = None
    itemClass: Optional[ItemClass] = None
    itemColour: Optional[str] = None
    inTransit: Optional[bool] = None
    itemCost: Optional[float] = None
    itemSell: Optional[float] = None
    itemLocation: Optional[str] = None 
    itemOrder: Optional[str] = None 
    #dateIN: datetime
    #expiry: datetime

class UpdateOrder(BaseModel):
    orderNum: Optional[str] = None
    supplierID: Optional[str] = None                
    status: Optional[OrderStatus] = None
    #orderDate: datetime
    orderItems: Optional[List[Items]] = None

class UpdateSupplier(BaseModel):
    supplierID: Optional[str] = None
    supplierName: Optional[str] = None
    supplierContact: Optional[str] = None
    supplierPhone: Optional[str] = None
    supplierCatalogue: Optional[List[Items]] = None

class UpdateTransfer(BaseModel):
    transferNum: Optional[str] = None
    #transferDate: datetime
    transferSrc: Optional[str] = None 
    transferDest: Optional[str] = None 
    transferAuth: Optional[str] = None 
    transferItems: Optional[List[Items]] = None
