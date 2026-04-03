from groq import Groq
from app.core.config import GROQ_API_KEY
from app.core.prompt import ACTION_PLAN_PROMPT

client = Groq(api_key=GROQ_API_KEY)

def generate_action_plan(input_text: str):
    prompt = ACTION_PLAN_PROMPT.format(input_text=input_text)

    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[
            {"role": "system", "content": "You help users take action."},
            {"role": "user", "content": prompt}
        ],
        temperature=0.7,
        max_tokens=800
    )

    return response.choices[0].message.content