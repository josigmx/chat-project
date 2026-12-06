export default function About() {
  return (
    <div className="page">
      <h1>About</h1>

      <div className="about-card">
        <h3>The system</h3>
        <p>
          My Chat is a ChatGPT-style website. You write a message, the chat answers,
          and you can continue the same conversation - the chat remembers everything
          that was said in it. Every conversation is saved in the database.
        </p>

        <h3>Features</h3>
        <ul>
          <li>A continuous conversation with an AI model, in the same context</li>
          <li>A "New conversation" button that starts a fresh conversation</li>
          <li>Every message is saved in MySQL: who said it and in which conversation</li>
          <li>The AI is called only from the server - the key never reaches the browser</li>
        </ul>

        <h3>Technologies</h3>
        <ul>
          <li>Frontend: React, TypeScript, React Router</li>
          <li>Backend: Python, Flask (REST API)</li>
          <li>Database: MySQL</li>
          <li>AI: OpenAI API</li>
        </ul>

        <h3>Developer</h3>
        <p>
          Yusef Abusalah · Full Stack Developer AI course (FS45800), John Bryce · 2026
        </p>
      </div>
    </div>
  );
}
