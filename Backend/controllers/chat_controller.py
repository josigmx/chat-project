from flask import jsonify, request

from models.conversation_model import ConversationModel
from models.message_model import MessageModel
from services.llm_service import ask_llm

MAX_MESSAGE_LENGTH = 2000


class ChatController:

    # POST /api/conversations
    @staticmethod
    def create_conversation():
        try:
            conversation_id = ConversationModel.create_conversation()

            return jsonify(
                {'conversationId': conversation_id}
            ), 201

        except Exception as error:
            print(error)
            return jsonify(
                {'error': 'Failed to create conversation'}
            ), 500

    # GET /api/conversations/<conversation_id>/messages
    @staticmethod
    def get_messages(conversation_id):
        try:
            if not ConversationModel.get_conversation_by_id(conversation_id):
                return jsonify(
                    {'error': 'Conversation not found'}
                ), 404

            return jsonify(MessageModel.get_messages(conversation_id))

        except Exception as error:
            print(error)
            return jsonify(
                {'error': 'Failed to get messages'}
            ), 500

    # POST /api/conversations/<conversation_id>/messages
    @staticmethod
    def send_message(conversation_id):
        try:
            data = request.get_json(silent=True) or {}
            message = data.get('message')

            if not isinstance(message, str) or not message.strip():
                return jsonify(
                    {'error': 'Message is required'}
                ), 400

            message = message.strip()

            if len(message) > MAX_MESSAGE_LENGTH:
                return jsonify(
                    {'error': f'Message can be up to {MAX_MESSAGE_LENGTH} characters'}
                ), 400

            if not ConversationModel.get_conversation_by_id(conversation_id):
                return jsonify(
                    {'error': 'Conversation not found'}
                ), 404

            # 1. save the message of the user
            MessageModel.create_message(conversation_id, 'user', message)

            # 2. the whole conversation so far - the context for the model
            history = MessageModel.get_messages(conversation_id)

            # 3. ask the model (from the server, never from the client)
            answer = ask_llm(history)

            # 4. save the answer of the chat
            MessageModel.create_message(conversation_id, 'assistant', answer)

            return jsonify({'answer': answer})

        except Exception as error:
            print(error)
            return jsonify(
                {'error': 'Failed to get AI response'}
            ), 500
