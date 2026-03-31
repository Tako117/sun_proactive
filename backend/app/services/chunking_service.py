from typing import List


def chunk_text(text: str, chunk_size: int = 500, overlap: int = 50) -> List[str]:
    """
    Split task descriptions into overlapping chunks.

    RAG works better on smaller, semantically coherent chunks because retrieval compares the
    question embedding to chunk embeddings rather than to the whole document.
    """
    words = text.split()
    if not words:
        return []

    chunks: list[str] = []
    start = 0
    while start < len(words):
        end = min(start + chunk_size, len(words))
        chunks.append(' '.join(words[start:end]))
        if end == len(words):
            break
        start = max(0, end - overlap)
    return chunks
