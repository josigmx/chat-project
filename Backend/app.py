import os

from dotenv import load_dotenv

# Must run before the imports below,
# because they read the environment variables when they load.
load_dotenv()

from flask import Flask, jsonify
from flask_cors import CORS

from routes.chat_routes import chat_bp

app = Flask(__name__)

CORS(app)

app.register_blueprint(chat_bp, url_prefix='/api')


@app.get('/')
def home():
    return jsonify(
        {'message': 'Chat API is running'}
    )


if __name__ == '__main__':
    app.run(
        port=int(os.getenv('PORT', '5002')),
        debug=True
    )
