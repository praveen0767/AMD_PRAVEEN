# Enterprise Retail AI Platform

An intelligent, next-generation E-commerce platform built for the Indian market, capable of scaling to 1 Million+ users through Google Cloud Run, Stitch MCP, and a Multi-Agent architecture powered by Gemini 3 Flash.

## 🚀 Hyper-Scalable Architecture
1. **Frontend UI Generation (Stitch MCP)**: UIs are dynamically authored by Stitch MCP based on AI decisions.
2. **Multi-Agent Orchestration (Gemini 3 Flash)**: 
   - **Shopping Agent**: Processes NLP queries ("shoes under 1500") into personalized catalogs.
   - **Retail Intel Agent**: Scans real-time inventory and signals demand spikes for admin operations.
3. **Google Cloud Run (Serverless)**: Backend encapsulated in Docker containers, auto-scaling instantly.
4. **Data Layer (Firestore)**: High-throughput document store for low-latency personalization.

## 📁 System Modules
- `src/agents`: Intelligent components executing specific business domains.
- `src/workflows`: Coordinated multi-agent pathways (Customer Journey, Admin Ops).
- `src/api`: Fast stateless routing.
- `src/stitch`: Secure SDK wrapper for UI materialization.

## ⚡ Deployment & Running Config
The backend service relies entirely on isolated environment variables ensuring strict enterprise security.

```bash
# 1. Environment Setup
cp .env.template .env
# Populate with STITCH_API_KEY and GEMINI_API_KEY (optional, fallback provided)

# 2. Dependency Installation
npm install

# 3. Enterprise Ideathon Demo (E2E Customer + Admin flow)
npm start
```

## 🌐 Docker (Cloud Run) Standard Build
```bash
docker build -t retail-ai-platform .
docker run -p 8080:8080 -e STITCH_API_KEY="your-key" retail-ai-platform
```

## 🏆 Innovation Differentiators
- **No Static Frontends**: Mobile-first interfaces are composed strictly on-demand, reducing shipping time.
- **Decision Traceability**: Every orchestration routing step is logged centrally.
- **Fail-Safe Processing**: The backend seamlessly falls back to pre-defined logic if the LLM encounters quotas.
