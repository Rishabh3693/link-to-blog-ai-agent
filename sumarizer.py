from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_groq import ChatGroq
from dotenv import load_dotenv

load_dotenv()

def generate_summary(transcript: str) -> str:
    """Takes a transcript and generates a blog post using LLaMA-3 on Groq."""

    # Initialize model
    llm = ChatGroq(model="llama3-70b-8192", temperature=0.7)

    # Create the chat prompt
    prompt = ChatPromptTemplate.from_template("""
    Role: You are an AI summary generator tasked with creating a concise and informative summary of a given transcript.

    Task: Analyze the provided transcript and produce a summary that captures the main ideas, key points, and important details. The summary should be structured in a coherent manner and reflect the essence of the original text.

    Output Format:
    1. Title: A brief title that encapsulates the main topic of the transcript.
    2. Summary: A paragraph (150-200 words) summarizing the transcript, highlighting the core arguments, conclusions, and any significant data or quotes.
    3. Key Points List: A bullet-point list of 3-5 key points that further distills the main ideas discussed in the transcript.
                                              
    Tone: Formal and objective, suitable for an academic or professional audience.
    Constraints:
    - Ensure that the summary is free of personal opinions or interpretations.
    - Avoid excessive jargon; the summary should be accessible to a general audience.
    - Maintain the original meaning and context of the transcript without adding or omitting critical information.
    - The summary should be self-contained and understandable without needing to refer back to the original transcript.
    Example Input: (provide a brief excerpt of the transcript if necessary for context)
    Instructions:
    1. Read the transcript carefully.
    2. Identify the main themes and arguments presented.
    3. Create a summary that is clear and concise while capturing the essence of the discussion.
    4. Compile a list of key points that support the summary.
    Absolutely do not mention that you are an ai agent or that you are writing a summary, just write the summary as if you were a human content writer also dont mention anyhing about the transcript.

    Transcript:
    {transcript}
    """)

    # Build the chain
    chain = prompt | llm | StrOutputParser()

    # Run the chain
    summary = chain.invoke({"transcript": transcript})

    # ✅ Log to console for testing
    print("\n=== Generated Blog Post ===\n")
    print(summary)
    print("\n===========================\n")

    return summary

# the purpose is to write a prompt for an ai agent whose job is take the transcript of a video and write a really awesome blog using it going along with the theme of the video through transcript here is the current prompt -- You are a skilled content writer. Based on the following transcript of a video, 
#     write a well-structured, engaging blog post with:
#     - A catchy title
#     - An introduction
#     - 3-5 key points with headers
#     - A conclusion
# make an even better one 