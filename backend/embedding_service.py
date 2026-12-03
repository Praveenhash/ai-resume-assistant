
from sentence_transformers import SentenceTransformer


class EmbeddingService:

    def __init__(self):
        print("Loading embedding model...")
        self.model = SentenceTransformer("all-MiniLM-L6-v2")
        print("Embedding model loaded successfully!")

    def generate_embeddings(self, chunks: list[str]) -> list[list[float]]:
        embeddings = self.model.encode(
            chunks,
            convert_to_numpy=True,
            normalize_embeddings=True
        )

        return embeddings.tolist()


if __name__ == "__main__":
    service = EmbeddingService()

    sample_chunks = [
        "Backend Software Engineer with experience in Java and Spring Boot.",
        "Experienced in building microservices using Apache Kafka."
    ]

    embeddings = service.generate_embeddings(sample_chunks)

    print("\nNumber of embeddings:", len(embeddings))
    print("Dimensions of each embedding:", len(embeddings[0]))
    print("First embedding:", embeddings[0][:5])
