from fastapi import APIRouter, HTTPException, Request
from langchain_core.messages import HumanMessage

from app.schemas.chat import ChatRequest, ChatResponse

router = APIRouter(
    prefix="/api",
    tags=["Chat"],
)


@router.post("/chat", response_model=ChatResponse)
def chat(
    payload: ChatRequest,
    request: Request,
):
    chatbot = request.app.state.chatbot

    config = {
        "configurable": {
            "thread_id": payload.thread_id,
        }
    }

    try:
        result = chatbot.invoke(
            {
                "messages": [
                    HumanMessage(content=payload.message)
                ]
            },
            config=config,
        )

        reply = result["messages"][-1].content

        if not isinstance(reply, str) or not reply.strip():
            raise ValueError("Invalid AI response")

        return ChatResponse(
            reply=reply.strip()
        )

    except Exception:
        import logging

        logging.exception("LangGraph execution failed")

        raise HTTPException(
            status_code=502,
            detail="AI response generation failed",
        )