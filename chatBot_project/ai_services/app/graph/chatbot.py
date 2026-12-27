
from typing import TypedDict, Annotated

from langgraph.graph import StateGraph, START, END
from langgraph.graph.message import add_messages

from langchain_core.messages import BaseMessage
from langchain_google_genai import ChatGoogleGenerativeAI


# --------------------------------------------------
# 1. LangGraph State
# --------------------------------------------------

class ChatState(TypedDict):
    messages: Annotated[list[BaseMessage], add_messages]


# --------------------------------------------------
# 2. Gemini LLM
# --------------------------------------------------

llm = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",
)


# --------------------------------------------------
# 3. Chat Node
# --------------------------------------------------

def chat_node(state: ChatState):

    messages = state["messages"]

    response = llm.invoke(messages)

    return {
        "messages": [response]
    }


# --------------------------------------------------
# 4. Build LangGraph
# --------------------------------------------------

def build_graph(checkpointer):

    graph = StateGraph(ChatState)

    graph.add_node("chat_node", chat_node)

    graph.add_edge(START, "chat_node")
    graph.add_edge("chat_node", END)

    chatbot = graph.compile(checkpointer=checkpointer)

    return chatbot
