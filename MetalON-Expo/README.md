# MetalON Expo App

Aplicativo Expo simplificado para o catálogo MetalON, conectado a um back-end Python leve.

## Scripts

- `yarn start` – inicia o Metro bundler
- `yarn android` – abre no emulador/dispositivo Android
- `yarn ios` – abre no simulador iOS (macOS)
- `yarn web` – roda no navegador

## Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto Expo (mesmo nível do `App.js`) para apontar para a API Python:

```
EXPO_PUBLIC_API_URL=http://127.0.0.1:8000
```

Se não definir a variável ou o servidor estiver offline, o app utiliza uma lista local de produtos.

## Fluxo principal

1. Login rápido (nome + telefone)
2. Catálogo com botão “Adicionar”
3. Carrinho com ajuste de quantidades e cálculo de frete (via endpoint `/cart/estimate`)
4. Perfil com atalhos para Configurações e Sobre

## Back-end

O back-end em FastAPI vive na pasta `../backend`. Consulte o `backend/README.md` para instalar dependências (`pip install -r requirements.txt`) e iniciar o serviço (`uvicorn main:app --reload --port 8000`). Lembre de subir o servidor antes de iniciar o app para consumir os dados em tempo real.

