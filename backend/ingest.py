
from backend.document_processor import extract_text_from_pdf, chunk_text
from backend.embedding_service import EmbeddingService
from backend.vector_store import VectorStore
from pathlib import Path

def ingest_resume(pdf_path: str | Path, embedding_service=None, vector_store=None):

    print("\nStarting resume ingestion...")

    # Step 1: Extract text from PDF
    # pdf_path = "Praveenkumar_Sulikeri_SWE_resume.pdf"

    resume_text = extract_text_from_pdf(pdf_path)

    print(f"Extracted {len(resume_text.split())} words")

    # Step 2: Split text into chunks
    chunks = chunk_text(resume_text)

    print(f"Created {len(chunks)} chunks")

    # Step 3: Generate embeddings
    # embedding_service = EmbeddingService()
    if embedding_service is None:
        embedding_service = EmbeddingService()
    embeddings = embedding_service.generate_embeddings(chunks)

    print(f"Generated {len(embeddings)} embeddings")

    # Step 4: Store in ChromaDB
    # vector_store = VectorStore()
    if vector_store is None:
        vector_store = VectorStore()
    vector_store.add_documents(chunks, embeddings)

    print("\nResume ingestion completed successfully!")


if __name__ == "__main__":
    resume_pdf = Path(__file__).resolve().parent / "Praveenkumar_Sulikeri_SWE_resume.pdf"
    ingest_resume(resume_pdf)
