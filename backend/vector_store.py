
import chromadb


class VectorStore:

    def __init__(self):
        self.client = chromadb.PersistentClient(
            path="./chroma_db"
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
