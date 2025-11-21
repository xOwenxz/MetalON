from __future__ import annotations

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI(title="MetalON API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Product(BaseModel):
    id: int
    nome: str
    preco: float
    descricao: str
    imagem: str
    categoria: str
    estoque: int


class CartItem(BaseModel):
    product_id: int
    quantity: int


class CartRequest(BaseModel):
    items: List[CartItem]


INVENTORY: List[Product] = [
    Product(
        id=1,
        nome="Capacete Pro Shield",
        preco=199.9,
        descricao="Proteção completa com viseira anti-risco e conforto prolongado.",
        imagem="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=60",
        categoria="EPI",
        estoque=8,
    ),
    Product(
        id=2,
        nome="Luva Flex Grip",
        preco=74.5,
        descricao="Acabamento em nitrilo e reforço nas pontas para máxima sensibilidade.",
        imagem="https://images.unsplash.com/photo-1597187308173-a74e0a93b3e6?auto=format&fit=crop&w=600&q=60",
        categoria="EPI",
        estoque=24,
    ),
    Product(
        id=3,
        nome="Bota Steel Guard",
        preco=289.0,
        descricao="Solado antiderrapante, biqueira de aço e palmilha antibacteriana.",
        imagem="https://images.unsplash.com/photo-1549298916-f52d724204b4?auto=format&fit=crop&w=600&q=60",
        categoria="Calçados",
        estoque=12,
    ),
    Product(
        id=4,
        nome="Óculos Vision Clear",
        preco=52.9,
        descricao="Tratamento antiembaçante com lente panorâmica de alta definição.",
        imagem="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=60",
        categoria="Acessórios",
        estoque=30,
    ),
]


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/products")
def list_products():
    return [product.model_dump() for product in INVENTORY]


@app.get("/products/{product_id}")
def get_product(product_id: int):
    product = next((item for item in INVENTORY if item.id == product_id), None)
    if not product:
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    return product


@app.post("/cart/estimate")
def estimate_cart(payload: CartRequest):
    if not payload.items:
        raise HTTPException(status_code=400, detail="Carrinho vazio")

    total = 0.0
    detailed_items = []

    for item in payload.items:
        product = next((p for p in INVENTORY if p.id == item.product_id), None)
        if not product:
            raise HTTPException(status_code=404, detail=f"Produto {item.product_id} não encontrado")

        subtotal = product.preco * item.quantity
        total += subtotal

        detailed_items.append(
            {
                "id": product.id,
                "nome": product.nome,
                "preco": product.preco,
                "quantity": item.quantity,
                "subtotal": round(subtotal, 2),
            }
        )

    freight = 0.0 if total >= 200 else 15.0

    return {
        "total": round(total, 2),
        "frete": freight,
        "itens": detailed_items,
    }

