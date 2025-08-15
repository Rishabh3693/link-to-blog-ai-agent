from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_groq import ChatGroq
from dotenv import load_dotenv

load_dotenv()

def generate_script(transcript: str) -> str:
    """Takes a transcript and generates a blog post using LLaMA-3 on Groq."""

    # Initialize model
    llm = ChatGroq(model="llama3-70b-8192", temperature=0.7)

    # Create the chat prompt
    prompt = ChatPromptTemplate.from_template("""
    You are a skilled content writer. Based on the following transcript of a video, 
    write a well-structured, engaging blog post with:
    - A catchy title
    - An introduction
    - 3-5 key points with headers
    - A conclusion

    Transcript:
    {transcript}
    """)

    # Build the chain
    chain = prompt | llm | StrOutputParser()

    # Run the chain
    script = chain.invoke({"transcript": transcript})

    # ✅ Log to console for testing
    print("\n=== Generated Blog Post ===\n")
    print(script)
    print("\n===========================\n")

    return script