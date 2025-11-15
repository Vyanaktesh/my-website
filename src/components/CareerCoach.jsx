import { useState, useRef, useEffect } from 'react';

export default function CareerCoach() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [threadId] = useState(() => `thread-${Date.now()}`);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Start with greeting
  useEffect(() => {
    startConversation();
  }, []);

  const startConversation = async () => {
    setLoading(true);
    try {
      const response = await fetch(`http://127.0.0.1:2024/threads/${threadId}/runs/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          assistant_id: 'career_coach',
          input: {
            messages: [{ role: 'user', content: 'Hello' }]
          },
          stream_mode: 'values'
        }),
      });

      if (!response.ok) throw new Error('Failed to start');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantMessage = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.messages && data.messages.length > 0) {
                const lastMsg = data.messages[data.messages.length - 1];
                if (lastMsg.type === 'ai' || lastMsg.kwargs?.type === 'ai') {
                  assistantMessage = lastMsg.content || lastMsg.kwargs?.content || '';
                }
              }
            } catch (e) {
              // Ignore parse errors
            }
          }
        }
      }

      if (assistantMessage) {
        setMessages([{ role: 'assistant', content: assistantMessage }]);
      }
    } catch (error) {
      console.error('Error:', error);
      setMessages([{ 
        role: 'assistant', 
        content: '👋 Hey! I\'m your career discovery coach. What interests you about entertainment?' 
      }]);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch(`http://127.0.0.1:2024/threads/${threadId}/runs/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          assistant_id: 'career_coach',
          input: {
            messages: [{ role: 'user', content: userMessage }]
          },
          stream_mode: 'values'
        }),
      });

      if (!response.ok) throw new Error('Failed to get response');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantMessage = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.messages && data.messages.length > 0) {
                const lastMsg = data.messages[data.messages.length - 1];
                if (lastMsg.type === 'ai' || lastMsg.kwargs?.type === 'ai') {
                  assistantMessage = lastMsg.content || lastMsg.kwargs?.content || '';
                }
              }
            } catch (e) {
              // Ignore parse errors
            }
          }
        }
      }

      if (assistantMessage) {
        setMessages(prev => [...prev, { role: 'assistant', content: assistantMessage }]);
      }

    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Sorry, I encountered an error. Please try again.' 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '600px',
      maxWidth: '800px',
      margin: '2rem auto',
      border: '1px solid #e5e7eb',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '1.5rem',
        textAlign: 'center'
      }}>
        <h2 style={{ margin: 0, fontSize: '1.5rem' }}>🎭 Career Discovery Coach</h2>
        <p style={{ margin: '0.5rem 0 0 0', opacity: 0.9, fontSize: '0.9rem' }}>
          Find your spark in entertainment
        </p>
      </div>

      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '1.5rem',
        background: '#f9fafb'
      }}>
        {messages.map((msg, idx) => (
          <div key={idx} style={{
            marginBottom: '1rem',
            display: 'flex',
            justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start'
          }}>
            <div style={{
              maxWidth: '70%',
              padding: '0.75rem 1rem',
              borderRadius: '12px',
              whiteSpace: 'pre-wrap',
              wordWrap: 'break-word',
              ...(msg.role === 'user' ? {
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white'
              } : {
                background: 'white',
                border: '1px solid #e5e7eb',
                color: '#1f2937'
              })
            }}>
              {msg.content}
            </div>
          </div>
        ))}
        
        {loading && (
          <div style={{
            display: 'flex',
            justifyContent: 'flex-start',
            marginBottom: '1rem'
          }}>
            <div style={{
              padding: '0.75rem 1rem',
              borderRadius: '12px',
              background: 'white',
              border: '1px solid #e5e7eb',
              opacity: 0.7,
              fontStyle: 'italic'
            }}>
              Thinking...
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={sendMessage} style={{
        display: 'flex',
        padding: '1rem',
        background: 'white',
        borderTop: '1px solid #e5e7eb'
      }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          disabled={loading}
          style={{
            flex: 1,
            padding: '0.75rem',
            border: '1px solid #d1d5db',
            borderRadius: '8px',
            marginRight: '0.5rem',
            fontSize: '1rem',
            outline: 'none'
          }}
        />
        <button 
          type="submit" 
          disabled={loading || !input.trim()}
          style={{
            padding: '0.75rem 1.5rem',
            background: loading || !input.trim() ? '#9ca3af' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
            fontSize: '1rem',
            fontWeight: '600'
          }}
        >
          Send
        </button>
      </form>
    </div>
  );
}