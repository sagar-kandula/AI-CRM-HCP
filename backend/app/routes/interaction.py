from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from datetime import date

from app.agents.hcp_agent import agent
from app.database import get_db
from app.models.interaction import Interaction

router = APIRouter()


# ---------- AI Chat ----------
class InteractionRequest(BaseModel):
    user_input: str


@router.post("/chat")
def chat(request: InteractionRequest):
    result = agent.invoke(
        {
            "user_input": request.user_input
        }
    )
    return result


# ---------- Save Interaction ----------
class InteractionCreate(BaseModel):
    doctor: str
    hospital: str
    product: str
    discussion: str
    interaction_date: date


# ---------- Update Interaction ----------
class InteractionUpdate(BaseModel):
    doctor: str
    hospital: str
    product: str
    discussion: str
    interaction_date: date


@router.post("/interaction")
def save_interaction(
    data: InteractionCreate,
    db: Session = Depends(get_db)
):
    interaction = Interaction(
        doctor=data.doctor,
        hospital=data.hospital,
        product=data.product,
        discussion=data.discussion,
        interaction_date=data.interaction_date
    )

    db.add(interaction)
    db.commit()
    db.refresh(interaction)

    return {
        "message": "Interaction Saved Successfully",
        "id": interaction.id
    }


# ---------- Get All Interactions ----------
@router.get("/interactions")
def get_interactions(db: Session = Depends(get_db)):
    interactions = db.query(Interaction).all()
    return interactions


# ---------- Update Interaction ----------
@router.put("/interaction/{interaction_id}")
def update_interaction(
    interaction_id: int,
    data: InteractionUpdate,
    db: Session = Depends(get_db)
):
    interaction = (
        db.query(Interaction)
        .filter(Interaction.id == interaction_id)
        .first()
    )

    if not interaction:
        return {"message": "Interaction Not Found"}

    interaction.doctor = data.doctor
    interaction.hospital = data.hospital
    interaction.product = data.product
    interaction.discussion = data.discussion
    interaction.interaction_date = data.interaction_date

    db.commit()
    db.refresh(interaction)

    return {
        "message": "Interaction Updated Successfully"
    }
# ---------- Delete Interaction ----------
@router.delete("/interaction/{interaction_id}")
def delete_interaction(
    interaction_id: int,
    db: Session = Depends(get_db)
):
    interaction = (
        db.query(Interaction)
        .filter(Interaction.id == interaction_id)
        .first()
    )

    if not interaction:
        return {"message": "Interaction Not Found"}

    db.delete(interaction)
    db.commit()

    return {
        "message": "Interaction Deleted Successfully"
    }