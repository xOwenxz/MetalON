# MetalON API (Python)

Back-end simples em FastAPI para servir o catálogo da MetalON e calcular estimativas de frete/pedidos.

## Pré-requisitos

- Python 3.11+
- `pip`

## Instalação e execução

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate  # Windows
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

O servidor ficará disponível em `http://127.0.0.1:8000`. A documentação interativa pode ser acessada via `http://127.0.0.1:8000/docs`.

## Endpoints

- `GET /health` – status do serviço
- `GET /products` – lista de produtos
- `GET /products/{id}` – detalhes de um produto
- `POST /cart/estimate` – calcula subtotal e frete para itens `{ product_id, quantity }`

## Integrando com o app Expo

Defina a variável `EXPO_PUBLIC_API_URL` (por exemplo em um arquivo `.env`) apontando para o endereço do servidor:

```
EXPO_PUBLIC_API_URL=http://127.0.0.1:8000
```

Durante o desenvolvimento local, inicie o back-end antes de rodar `npx expo start` para que o aplicativo consiga carregar o catálogo remoto. Caso o serviço não esteja disponível, o app utiliza uma lista offline de emergência.

