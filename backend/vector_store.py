import chromadb
import os
from pathlib import Path


class VectorStore:

    def __init__(self):

        db_path = os.getenv("CHROMA_DB_PATH")

        if not db_path:
            db_path = str(Path(__file__).resolve().parent / "chroma_db")

        self.client = chromadb.PersistentClient(
            path=db_path
        )

        self.collection = self.client.get_or_create_collection(
            name="resume_knowledge"
        )

    def add_documents(
        self,
        chunks: list[str],
        embeddings: list[list[float]]
    ):
        ids = [f"resume_chunk_{i}" for i in range(len(chunks))]

        self.collection.upsert(
            ids=ids,
            documents=chunks,
            embeddings=embeddings
        )

        print(f"Stored {len(chunks)} chunks in ChromaDB!")

    def search(self, query_embedding: list[float], top_k: int = 3):
        results = self.collection.query(
            query_embeddings=[query_embedding],
            n_results=top_k
        )

        return results


if __name__ == "__main__":
    store = VectorStore()

    print("ChromaDB initialized successfully!")
    print("Collection:", store.collection.name)
    print("Existing documents:", store.collection.count())