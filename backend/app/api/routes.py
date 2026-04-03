from fastapi import APIRouter
from app.models.schemas import InputSchema
from app.services.llm_service import generate_action_plan

router = APIRouter()

@router.post("/generate")
def generate_plan(request: InputSchema):
    result = generate_action_plan(request.text)
    return {"result": result}