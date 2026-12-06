import uuid

from config.db import get_connection


class ConversationModel:

    # A new conversation gets a unique id (uuid)
    @staticmethod
    def create_conversation():
        conversation_id = str(uuid.uuid4())
        connection = get_connection()
        try:
            cursor = connection.cursor()
            cursor.execute(
                "INSERT INTO conversations (conversation_id) VALUES (%s)",
                (conversation_id,)
            )
            connection.commit()
            cursor.close()
            return conversation_id
        finally:
            connection.close()

    @staticmethod
    def get_conversation_by_id(conversation_id):
        connection = get_connection()
        try:
            cursor = connection.cursor(dictionary=True)
            cursor.execute(
                "SELECT * FROM conversations WHERE conversation_id = %s",
                (conversation_id,)
            )
            return cursor.fetchone()
        finally:
            connection.close()
