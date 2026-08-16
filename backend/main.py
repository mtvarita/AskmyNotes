from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pypdf
import io

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QuestionResponse(BaseModel):
    question: str
    answer: str

@app.post("/predict", response_model=QuestionResponse)
async def predict(file: UploadFile = File(...), question: str = Form(...)):
    # Extract text from the uploaded PDF
    pdf_bytes = await file.read()
    reader = pypdf.PdfReader(io.BytesIO(pdf_bytes))
    full_text = ""
    for page in reader.pages:
        full_text += page.extract_text() or ""

    # Split into lines/sentences and search for keyword matches
    lines = [line.strip() for line in full_text.split("\n") if line.strip()]

    question_words = set(question.lower().split())
    best_matches = []

    for line in lines:
        line_words = set(line.lower().split())
        overlap = len(question_words & line_words)
        if overlap > 0:
            best_matches.append((overlap, line))

    best_matches.sort(key=lambda x: x[0], reverse=True)

    if best_matches:
        top_lines = [line for _, line in best_matches[:3]]
        answer = "\n\n".join(top_lines)
    else:
        answer = "Couldn't find anything relevant to your question in the notes."

    return QuestionResponse(question=question, answer=answer)