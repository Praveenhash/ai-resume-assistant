
from pathlib import Path
from pypdf import PdfReader


def extract_text_from_pdf(pdf_path: str) -> str:
    reader = PdfReader(pdf_path)

    text = ""

    for page in reader.pages:
        page_text = page.extract_text()

        if page_text:
            text += page_text + "\n"

    return text


def chunk_text(text: str, chunk_size: int = 500, overlap: int = 50) -> list[str]:
    words = text.split()

    chunks = []
    start = 0

    while start < len(words):
        end = start + chunk_size
        chunk = " ".join(words[start:end])

        chunks.append(chunk)
        start += chunk_size - overlap

    return chunks


if __name__ == "__main__":
    pdf_path = Path("Praveenkumar_Sulikeri_SWE_resume.pdf")

    resume_text = extract_text_from_pdf(str(pdf_path))
    chunks = chunk_text(resume_text)

    print(f"Extracted {len(resume_text.split())} words")
    print(f"Created {len(chunks)} chunks")

    for index, chunk in enumerate(chunks):
        print(f"\n--- Chunk {index + 1} ---")
        print(chunk)