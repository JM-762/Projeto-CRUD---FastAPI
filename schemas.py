from typing import Optional
from pydantic import BaseModel
class ItemBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    is_on_sale: Optional[bool] = False
class ItemCreate(ItemBase):
    pass
class Item(ItemBase):
    id: int
    class Config:
        from_attributes = True
class ItemUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    is_on_sale: Optional[bool] = None