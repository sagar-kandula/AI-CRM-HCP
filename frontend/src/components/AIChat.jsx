function AIChat() {
  return (
    <div className="card">
      <h2>💬 AI Assistant</h2>

      <textarea
        rows="6"
        placeholder="Example:
Today I met Dr. Ramesh at Apollo Hospital. We discussed Product X and he requested a follow-up next week."
      ></textarea>

      <button>Send to AI</button>
    </div>
  );
}

export default AIChat;