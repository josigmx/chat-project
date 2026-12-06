import os

from openai import OpenAI

# The key is read from .env - it exists only on the server
client = OpenAI(
    api_key=os.getenv('OPENAI_API_KEY'),

    # None = the regular OpenAI address
    base_url=os.getenv('OPENAI_BASE_URL') or None,

    # do not wait forever for an answer
    timeout=30
)

MODEL = os.getenv('OPENAI_MODEL', 'gpt-4o-mini')

SYSTEM_INSTRUCTION = (
    'You are a helpful and friendly assistant. '
    'Answer clearly, in the language of the user.'
)


# history = all the messages of the conversation so far:
#   [{'role': 'user', 'content': '...'},
#    {'role': 'assistant', 'content': '...'}, ...]
# The model has no memory - we send the whole conversation
# every time, and this is how it keeps the context.
def ask_llm(history):
    messages = [
        {'role': 'system', 'content': SYSTEM_INSTRUCTION}
    ]

    for message in history:
        messages.append(
            {'role': message['role'], 'content': message['content']}
        )

    response = client.chat.completions.create(
        model=MODEL,
        messages=messages
    )

    return response.choices[0].message.content or ''
