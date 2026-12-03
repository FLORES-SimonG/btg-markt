from fastapi import FastAPI, Depends
import os
from fastapi.encoders import jsonable_encoder
from supabase import acreate_client, AsyncClient, Client
from dotenv import load_dotenv
from pydantic import BaseModel

load_dotenv()

url: str = os.getenv("DB_URL")
key: str = os.getenv("DB_APIKEY")

class Product(BaseModel):
   name: str | None = None
   category: str | None = None

app = FastAPI()

async def create_supabase():
  supabase: AsyncClient = await acreate_client(url, key)
  return supabase

@app.get("/products")
async def getProducts(supabase: Client = Depends(create_supabase)):
    response = (
        await supabase.table("product")
        .select("*")
        .execute()
    )
    return response.data

@app.get("/products/{product_id}")
async def getProductById(product_id: int, supabase: Client = Depends(create_supabase)):
   response = (
      await supabase.table("product")
      .select("*")
      .eq("id", product_id)
      .execute()
   )
   return response.data

@app.put("/products/{product_id}")
async def updateProductById(product: Product, product_id: int, supabase: Client = Depends(create_supabase)):
       updatedProduct = product.model_dump(exclude_unset=True)
       productJSON = jsonable_encoder(updatedProduct)
       response = (
          await supabase.table("product")
          .update(productJSON)
          .eq("id", product_id)
          .execute()
       )
       return response.data

@app.post("/products")
async def insertNewProduct(product: Product, supabase: Client = Depends(create_supabase)):
    productJSON = jsonable_encoder(product)
    response = (
        await supabase.table("product")
        .insert(productJSON)
        .execute()
    )
    return response.data

@app.delete("/products/{product_id}")
async def deleteProductById(product_id: int, supabase: Client = Depends(create_supabase)):
    response = (
        await supabase.table("product")
        .delete()
        .eq("id", product_id)
        .execute()
    )
    return response.data