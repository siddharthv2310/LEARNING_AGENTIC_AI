
from contextlib import asynccontextmanager

from fastapi import FastAPI

from psycopg.rows import dict_row
from psycopg_pool import ConnectionPool

from langgraph.checkpoint.postgres import PostgresSaver

from app.config import DATABASE_URL
from app.graph.chatbot import build_graph
from app.routes.chat import router as chat_router


@asynccontextmanager
async def lifespan(app: FastAPI):

    pool = ConnectionPool(
        conninfo=DATABASE_URL,
        min_size=2,
        max_size=10,
        max_idle=300,
        max_lifetime=3600,
        kwargs={
            "autocommit": True,
            "prepare_threshold": 0,
            "row_factory": dict_row,
        },
        open=False,
    )

    try:
        pool.open(wait=True)

        checkpointer = PostgresSaver(pool)

        # Create LangGraph checkpoint tables if necessary.
        checkpointer.setup()

        # Compile the graph once.
        app.state.chatbot = build_graph(checkpointer)

        app.state.db_pool = pool

        print("PostgreSQL connection pool initialized")
        print("LangGraph chatbot initialized")

        yield

    finally:
        pool.close()
        print("PostgreSQL connection pool closed")


app = FastAPI(
    title="Neura AI Service",
    version="1.0.0",
    lifespan=lifespan,
)


app.include_router(chat_router)


@app.get("/health")
async def health():

    return {
        "success": True,
        "message": "Neura AI service is running",
    }
