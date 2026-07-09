from langgraph.graph import StateGraph, END
from app.agents.state import HCPState
from app.services.groq_service import llm


def process_interaction(state: HCPState):

    prompt = f"""
You are an AI CRM Assistant for Healthcare Professionals.

User Interaction:
{state["user_input"]}

Summarize the interaction professionally.
"""

    result = llm.invoke(prompt)

    return {
        "response": result.content
    }


workflow = StateGraph(HCPState)

workflow.add_node(
    "process_interaction",
    process_interaction
)

workflow.set_entry_point(
    "process_interaction"
)

workflow.add_edge(
    "process_interaction",
    END
)

agent = workflow.compile()