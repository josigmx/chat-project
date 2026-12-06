from flask import Blueprint
from controllers.chat_controller import ChatController

chat_bp = Blueprint('chat', __name__)

chat_bp.post('/conversations')(ChatController.create_conversation)

chat_bp.get('/conversations/<conversation_id>/messages')(ChatController.get_messages)

chat_bp.post('/conversations/<conversation_id>/messages')(ChatController.send_message)
