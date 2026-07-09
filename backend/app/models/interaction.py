from sqlalchemy import Column, Integer, String, Text, Date
from app.database import Base


class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    doctor = Column(String(100))
    hospital = Column(String(100))
    product = Column(String(100))
    discussion = Column(Text)
    interaction_date = Column(Date)