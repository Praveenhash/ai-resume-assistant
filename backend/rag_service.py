
from backend.embedding_service import EmbeddingService
from backend.vector_store import VectorStore
from groq import Groq
import os
from dotenv import load_dotenv


load_dotenv()


class RAGService:

    def __init__(self):
        self.embedding_service = EmbeddingService()
        self.vector_store = VectorStore()
        self.client = Groq(api_key=os.getenv("GROQ_API_KEY"))

    def retrieve_context(self, question: str, top_k: int = 3) -> list[str]:

        query_embedding = self.embedding_service.generate_embeddings(
            [question]
        )[0]

        results = self.vector_store.search(
            query_embedding=query_embedding,
            top_k=top_k
        )

        documents = results.get("documents", [[]])[0]

        return documents

    def generate_answer(self, question: str) -> str:

        # Step 1: Retrieve relevant context
        retrieved_chunks = self.retrieve_context(question)

        if not retrieved_chunks:
            return "I don't have enough information to answer that."

        context = "\n\n".join(retrieved_chunks)

        # Step 2: Build the prompt
        system_prompt = f"""
        You are an AI assistant representing Praveenkumar Sulikeri.

        Answer the user's question using ONLY the provided context.

        Rules:
        - Do not invent information.
        - If the answer is not available in the context, say:
          "I don't have enough information to answer that."
        - Answer professionally and concisely.
        - Use first person when discussing Praveenkumar's experience.

        Retrieved Context:
        {context}
        """

        # Step 3: Generate answer using Groq
        response = self.client.chat.completions.create(
            model="openai/gpt-oss-120b",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": question}
            ],
            temperature=0
        )

        return response.choices[0].message.content


if __name__ == "__main__":

    rag = RAGService()

    question = "What is my experience with Kafka?"

    answer = rag.generate_answer(question)

    print("\nQuestion:", question)
    print("\nGenerated Answer:")
    print(answer)
