from config.db import get_connection


class MessageModel:

    # role = 'user' or 'assistant'
    @staticmethod
    def create_message(conversation_id, role, content):
        connection = get_connection()
        try:
            cursor = connection.cursor()
            cursor.execute(
                "INSERT INTO messages (conversation_id, role, content) VALUES (%s, %s, %s)",
                (conversation_id, role, content)
            )
            connection.commit()
            new_id = cursor.lastrowid
            cursor.close()
            return new_id
        finally:
            connection.close()

    # All the messages of ONE conversation, from the first to the last
    @staticmethod
    def get_messages(conversation_id):
        connection = get_connection()
        try:
            cursor = connection.cursor(dictionary=True)
            cursor.execute(
                "SELECT message_id, conversation_id, role, content, created_at "
                "FROM messages WHERE conversation_id = %s ORDER BY message_id",
                (conversation_id,)
            )
            return cursor.fetchall()
        finally:
            connection.close()
