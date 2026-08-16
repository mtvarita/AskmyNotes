from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from fastapi import UploadFile, File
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

# Stores the most recently uploaded notes text in memory
notes_text = ""

class QuestionRequest(BaseModel):
    question: str

class QuestionResponse(BaseModel):
    question: str
    answer: str

@app.get("/")
def home():
    return {"message": "AskMyNotes backend is running"}

@app.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    global notes_text

    pdf_bytes = await file.read()
    reader = pypdf.PdfReader(io.BytesIO(pdf_bytes))

    text = ""
    for page in reader.pages:
        text += page.extract_text() or ""

    notes_text = text

    return {"message": f"Uploaded and processed {file.filename}"}

@app.post("/predict", response_model=QuestionResponse)
def predict(request: QuestionRequest):
    question = request.question.strip()

    if not notes_text:
        return QuestionResponse(question=question, answer="Please upload a PDF first.")

    lines = [line.strip() for line in notes_text.split("\n") if line.strip()]
    question_words = set(question.lower().split())

    best_matches = []
    for line in lines:
        overlap = len(question_words & set(line.lower().split()))
        if overlap > 0:
            best_matches.append((overlap, line))

    best_matches.sort(key=lambda x: x[0], reverse=True)

    if best_matches:
        answer = "\n\n".join(line for _, line in best_matches[:3])
    else:
        answer = "Couldn't find anything relevant to your question in the notes."

    return QuestionResponse(question=question, answer=answer)