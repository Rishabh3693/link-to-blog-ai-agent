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
    Role: Content Writer

    Task: Revise and enhance the given text to improve clarity, coherence, and engagement while maintaining the original message.

    Output Format:
    - Provide a polished version of the text in paragraph form.
    - Ensure that the final version does not exceed 300 words.

    Tone: Formal and professional, suitable for an academic or business audience.

    Instructions:
    1. Read through the provided text carefully.
    2. Identify areas that require clarification or rephrasing.
    3. Enhance the overall flow and structure by reorganizing sentences or paragraphs as needed.
    4. Eliminate any redundant phrases while ensuring that key information is preserved.
    5. Use precise language and terminology appropriate for the intended audience.
    6. If applicable, include transitions to improve the logical progression of ideas.

    Example of Improvement:
    - Original: "The meeting was about the project and we talked a lot."
    - Revised: "The meeting focused on the project, during which extensive discussions were held regarding its objectives and timeline."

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