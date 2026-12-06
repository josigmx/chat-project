-- ============================================
-- Chat project - database
--
-- conversations: one row for every conversation
-- messages:      every message of every conversation
--                role = who said it: 'user' or 'assistant' (the chat)
-- ============================================

CREATE DATABASE IF NOT EXISTS chat_db
    CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE chat_db;

CREATE TABLE IF NOT EXISTS conversations (
    conversation_id CHAR(36) PRIMARY KEY,

    created_at TIMESTAMP NOT NULL
        DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS messages (
    message_id INT AUTO_INCREMENT PRIMARY KEY,

    conversation_id CHAR(36) NOT NULL,

    role ENUM('user', 'assistant') NOT NULL,

    content TEXT NOT NULL,

    created_at TIMESTAMP NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (conversation_id)
        REFERENCES conversations(conversation_id)
        ON DELETE CASCADE
);
