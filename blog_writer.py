# from langchain_openai import ChatOpenAI
# from langchain.prompts import PromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_groq import ChatGroq
from dotenv import load_dotenv

load_dotenv()

def generate_blog_post(transcript: str) -> str:
    """Takes a transcript and generates a blog post using LLaMA-3 on Groq."""

    # Initialize model
    llm = ChatGroq(model="llama3-70b-8192", temperature=0.7)

    # Create the chat prompt
    prompt = ChatPromptTemplate.from_template("""
    Role: Act as a skilled content writer.

    Task: Create an informative and engaging blog post based on a provided transcript.

    Output Format: The blog post should be structured with a clear introduction, body, and conclusion. Use subheadings as necessary to enhance readability. Aim for a length of approximately 800 to 1200 words.

    Tone: Maintain a formal and professional tone throughout the post.

    Required Details:
    1. Begin with a compelling introduction that outlines the main theme or subject matter.
    2. Provide clear, well-organized sections that delve into specific topics discussed in the transcript, ensuring that each section flows logically to the next.
    3. Include relevant statistics, quotes, or insights that enrich the content.
    4. Conclude with a summary of key points and any potential implications or future considerations related to the topic.

    Constraints:
    - Avoid any mention of the transcript itself or the process of writing.
    - Do not use first-person language; maintain an objective perspective.
    - Ensure that all information presented is accurate and relevant to the topic at hand.

    Example Structure:
    1. Introduction
    - Hook the reader with an interesting fact or question.
    - Introduce the main topic.

    2. Main Body
    - Section 1: Key Point or Theme
    - Section 2: Supporting Details or Examples
    - Section 3: Analysis or Implications

    3. Conclusion
    - Recap the main findings.
    - Encourage further thought or action related to the topic.

    Transcript:
    {transcript}
    """)

    # Build the chain
    chain = prompt | llm | StrOutputParser()

    # Run the chain
    blog_post = chain.invoke({"transcript": transcript})

    # ✅ Log to console for testing
    print("\n=== Generated Blog Post ===\n")
    print(blog_post)
    print("\n===========================\n")

    return blog_post