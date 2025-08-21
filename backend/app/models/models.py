import datetime
from enum import Enum
from pydantic import BaseModel, Field

# ------------[Enums]----------------
class ItemClass(str, Enum):
    FOOD = "food"
    MED = "med"
    CARE = "care"
    CLOTHING = "clothing"
    TOYS = "toys"

class ItemType(str, Enum):
    UNIT = "unit"
    BULK = "bulk"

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
    empCode: str
    empName: str
    empClass: EmployeeClass
    empEmail: str | None = None
    empPhone: str | None = None


class Branch(BaseModel):
    branchCode: str
    branchName: str
    branchLocation: str | None = None


class Supplier(BaseModel):
    supplierCode: str
    supplierName: str
    supplierContact: str | None = None
    supplierPhone: str | None = None


class Order(BaseModel):
    orderCode: str
    supplierCode: str                
    status: OrderStatus
    orderDate: datetime.date


class Transfer(BaseModel):
    transferCode: str
    fromBranch: str
    toBranch: str
    transferDate: datetime.date


class Items(BaseModel):
    itemCode: str
    itemDesc: str
    itemCost: float = Field(ge=0)
    itemSell: float = Field(ge=0)
    itemLocation: str = Field(min_length=6, max_length=6)
    itemOrder: str = Field(min_length=8, max_length=8)
    itemClass: ItemClass
    itemType: ItemType
    itemQty: int = Field(ge=0)
    dateIN: datetime.date
    expiry: datetime.date
