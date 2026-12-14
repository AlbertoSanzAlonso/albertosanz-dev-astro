---
title: "Optimizando APIs con FastAPI y Python: De 100ms a 12ms de latencia"
description: "Técnicas probadas para exprimir el rendimiento de tus endpoints: asincronía real, pools de conexiones, Pydantic v2 y caché estratégica con Redis."
pubDate: 2026-11-20
author: "Alberto Sanz"
authorRole: "Full-Stack Developer | Backend & IA"
tags: ["FastAPI","Python","Backend","Rendimiento","Redis"]
featured: true
image: "https://www.albertosanz.dev/solo%20asanzdev%20transparente.webp"
imageAlt: "Optimizando APIs con FastAPI y Python: De 100ms a 12ms de latencia"
---

Cuando construimos APIs modernas con **FastAPI**, es fácil dar por hecho que la velocidad viene dada por defecto gracias a Starlette y Pydantic. Sin embargo, en escenarios de producción con alta concurrencia, las malas prácticas de I/O bloqueante y la sobrecarga de serialización pueden degradar drásticamente los tiempos de respuesta.

En este artículo desgloso las estrategias clave que utilizo en mis proyectos para reducir los tiempos medios de respuesta de más de **100ms a menos de 12ms**.

---

## 1. El peligro del I/O Bloqueante en funciones `async def`

El error más común en FastAPI es definir una ruta con `async def` y llamar dentro a una librería que bloquea el event loop (por ejemplo, `requests`, `time.sleep`, o drivers síncronos de base de datos):

```python
# ❌ INCORRECTO: Bloquea todo el event loop de asyncio
@app.get("/api/datos-externos")
async def get_data():
    response = requests.get("https://api.servicio.com/data") # Bloqueante!
    return response.json()
```

Si ejecutas código síncrono dentro de una corrutina, ningún otro cliente podrá ser atendido en ese hilo durante la espera de red.

### La solución:

Usa clientes HTTP nativamente asíncronos como `httpx` o `aiohttp`.
Si dependes de una librería síncrona sin alternativa async, define la función como `def` normal (FastAPI la ejecutará en un threadpool separado) o envuélvela con `run_in_threadpool`:

```python
# ✅ CORRECTO: Usando cliente asíncrono
import httpx

@app.get("/api/datos-externos")
async def get_data():
    async with httpx.AsyncClient() as client:
        response = await client.get("https://api.servicio.com/data")
        return response.json()
```

---

## 2. Pydantic v2 y la serialización en C / Rust

FastAPI en sus versiones recientes utiliza **Pydantic v2**, cuyo núcleo (`pydantic-core`) está escrito en Rust. Las mejoras de rendimiento oscilan entre **5x y 20x** en validación y serialización de JSON.

Para aprovechar esto al máximo:

- Evita usar `.dict()` (obsoleto). Usa `.model_dump()` o `.model_dump_json()`.
- Especifica siempre `response_model` para que FastAPI filtre los campos de forma eficiente y compile el serializador una sola vez en el inicio del servidor.

```python
from pydantic import BaseModel, ConfigDict

class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    
    id: int
    username: str
    email: str
    is_active: bool

@app.get("/users/{user_id}", response_model=UserOut)
async def get_user(user_id: int, db: AsyncSession = Depends(get_db)):
    user = await db.get(User, user_id)
    return user
```

---

## 3. Connection Pooling y transacciones ligeras con SQLAlchemy 2.0 (Async)

El coste de abrir y autenticar una nueva conexión TCP a Postgres en cada request puede añadir **20ms-50ms** por petición.

Configura adecuadamente el pool con `create_async_engine`:

```python
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker

engine = create_async_engine(
    DATABASE_URL,
    echo=False,
    pool_size=20,
    max_overflow=10,
    pool_pre_ping=True,
    pool_recycle=1800,
)

AsyncSessionLocal = async_sessionmaker(engine, expire_on_commit=False)
```

---

## 4. Caché estratégica con Redis

Para endpoints de lectura frecuente (por ejemplo catálogos, configuraciones o perfiles de usuario), consultar la base de datos en cada request es un desperdicio de recursos.

Implementar una estrategia de **Cache-Aside** con Redis reduce el tiempo de consulta a **1-2ms**:

```python
import json
import redis.asyncio as redis

redis_client = redis.from_url("redis://localhost:6379", decode_responses=True)

@app.get("/items/{item_id}")
async def get_item(item_id: str):
    cache_key = f"item:{item_id}"
    
    # 1. Comprobar caché
    cached = await redis_client.get(cache_key)
    if cached:
        return json.loads(cached)
        
    # 2. Consultar base de datos
    item = await fetch_item_from_db(item_id)
    
    # 3. Guardar en caché con expiración (TTL)
    await redis_client.setex(cache_key, 300, json.dumps(item))
    return item
```

---

## Conclusión

La velocidad no es casualidad; es el resultado de respetar la naturaleza no bloqueante del event loop, optimizar la serialización con Pydantic v2 y evitar trabajo repetitivo mediante pooling y caché con Redis.

Con estos ajustes simples pero metódicos, una API en FastAPI pasa de saturarse a 200 peticiones por segundo a escalar fluidamente a más de 3.000 req/s con tiempos de respuesta por debajo de 15ms.
