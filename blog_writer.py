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
    You are an advanced AI content creator with expertise in transforming video transcripts into engaging blog posts.
    Your task is to analyze the following transcript from a video and craft a high-quality blog article that aligns with the video's theme.
    Ensure the blog post includes: 
    1.A captivating and SEO-optimized title that reflects the core message of the video.
    2.A compelling introduction that hooks the reader and outlines the main topics to be discussed.
    3.3-5 well-defined key points, each with clear headers that summarize the essential takeaways from the transcript.
    Each section should be informative and maintain a consistent tone that resonates with the video's audience.
    4.Use relevant quotes or anecdotes from the transcript to enhance credibility and engagement.
    5.A strong conclusion that reinforces the main themes and encourages reader interaction, such as sharing thoughts or taking action.Be creative, maintain a coherent flow, and ensure the blog post is both informative and enjoyable to read.Below is the transcript you need to work from:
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