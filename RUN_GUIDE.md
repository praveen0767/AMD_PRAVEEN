# 🚀 How to Run the Enterprise Retail Platform

This platform consists of three integrated microservices. To run the full end-to-end flow, follow these steps to start each service in a separate terminal.

## Prerequisites
- **Node.js 20+** (for Frontend & Stitch MCP)
- **Python 3.11+** (for AI Service)
- **Stitch API Key** (in `services/stitch-mcp/.env`)
- **Gemini API Key** (in `services/ai/.env`)

---

### Terminal 1: Stitch UI Engine (Node.js)
Open a **new** terminal window and run:
```bash
cd D:\AMD_D\services\stitch-mcp
npm install
node server.js
```
*Port: 8001 | Status: [http://localhost:8001/health](http://localhost:8001/health)*

---

### Terminal 2: AI Intelligence Layer (Python)
Open a **new** terminal window. *(Your terminal recognized `pip` from Python 3.13, but not the `python` alias. Use `py` instead.)*
```bash
cd D:\AMD_D\services\ai
pip install -r requirements.txt
py main.py
```
*Port: 8005 | Status: [http://localhost:8005/health](http://localhost:8005/health)*

---

### Terminal 3: Customer Storefront (Next.js)
Open a **new** terminal window and run:
```bash
cd D:\AMD_D\apps\web
npm install
npm run dev
```
*Port: 3000 | URL: [http://localhost:3000](http://localhost:3000)*

---

## 🏗️ Deployment Note
For production deployment, you can use the provided **Dockerfiles** in each service directory to deploy to **Google Cloud Run**. The `services/ai` and `services/stitch-mcp` services should ideally be internal-only, with only `apps/web` exposed to the public internet.

## 🧪 Quick Test
1. Visit `http://localhost:3000/search`.
2. Type: `"Show me budget headphones under 1500"`.
3. Observe the AI extracting intent, filtering mock products, and rendering a dynamic UI grid instantly!
