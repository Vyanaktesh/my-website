import { useState, useRef, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export default function ChatBot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [threadId, setThreadId] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    startConversation();
  }, []);

  const startConversation = async () => {
    setLoading(true);
    try {
      // STEP 1: Create the thread first
      console.log('Creating thread...');
      const createResponse = await fetch('http://127.0.0.1:2024/threads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({})
      });

      if (!createResponse.ok) {
        throw new Error(`Failed to create thread: ${createResponse.status}`);
      }

      const threadData = await createResponse.json();
      const newThreadId = threadData.thread_id;
      console.log('Created thread:', newThreadId);
      setThreadId(newThreadId);

      // STEP 2: Stream the initial greeting
      console.log('Streaming initial greeting to thread:', newThreadId);
      const response = await fetch(`http://127.0.0.1:2024/threads/${newThreadId}/runs/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          assistant_id: 'career_coach',
          input: {
            messages: [{ role: 'user', content: "Hello" }]
          },
          stream_mode: ['values']
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let lastState = null;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const jsonStr = line.slice(6).trim();
              if (!jsonStr) continue;
              
              const data = JSON.parse(jsonStr);
              lastState = data;
              
              console.log('State update:', {
                questions_asked: data.questions_asked,
                current_focus: data.current_focus,
                phase: data.phase
              });
              
            } catch (e) {
              console.warn('Failed to parse line:', line, e);
            }
          }
        }
      }

      console.log('=== INITIAL GREETING RECEIVED ===');
      console.log('Final state:', lastState);

      // Extract ALL AI messages from the greeting
      if (lastState?.messages && Array.isArray(lastState.messages)) {
        const aiMessages = [];
        
        for (const msg of lastState.messages) {
          if (msg.type === 'ai' || msg.type === 'AIMessage') {
            aiMessages.push({ role: 'assistant', content: msg.content || '' });
          } else if (msg.kwargs && (msg.kwargs.type === 'ai' || msg.kwargs.type === 'AIMessage')) {
            aiMessages.push({ role: 'assistant', content: msg.kwargs.content || '' });
          }
        }
        
        console.log('AI messages found:', aiMessages.length);
        console.log('Messages:', aiMessages);
        
        if (aiMessages.length > 0) {
          setMessages(aiMessages);
        } else {
          // Fallback greeting
          setMessages([{ 
            role: 'assistant', 
            content: '👋 Hey! I\'m your career discovery coach.\n\nI help young people find their "spark" in entertainment - that unique thing that excites YOU.\n\n**Let\'s start with a simple question:** What about entertainment catches your interest?\n\nCould be music, video, tech, the business side, live events... anything! No wrong answers. 😊' 
          }]);
        }
      } else {
        // Fallback greeting
        setMessages([{ 
          role: 'assistant', 
          content: '👋 Hey! I\'m your career discovery coach.\n\nI help young people find their "spark" in entertainment - that unique thing that excites YOU.\n\n**Let\'s start with a simple question:** What about entertainment catches your interest?\n\nCould be music, video, tech, the business side, live events... anything! No wrong answers. 😊' 
        }]);
      }
      
    } catch (error) {
      console.error('Error starting conversation:', error);
      setMessages([{ 
        role: 'assistant', 
        content: '👋 Hey! I\'m your career discovery coach.\n\nI help young people find their "spark" in entertainment - that unique thing that excites YOU.\n\n**Let\'s start with a simple question:** What about entertainment catches your interest?\n\nCould be music, video, tech, the business side, live events... anything! No wrong answers. 😊' 
      }]);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading || !threadId) return;

    const userMessage = input.trim();
    setInput('');
    
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      console.log('=== SENDING MESSAGE ===');
      console.log('Thread ID:', threadId);
      console.log('User message:', userMessage);
      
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
          stream_mode: ['values']
        }),
      });
      
      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let lastState = null;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const jsonStr = line.slice(6).trim();
              if (!jsonStr) continue;
              
              const data = JSON.parse(jsonStr);
              lastState = data;
              
              console.log('State update:', {
                questions_asked: data.questions_asked,
                current_focus: data.current_focus,
                phase: data.phase,
                messages_count: data.messages?.length
              });
              
            } catch (e) {
              console.warn('Failed to parse line:', line, e);
            }
          }
        }
      }

      console.log('=== FINAL STATE ===');
      console.log('Questions asked:', lastState?.questions_asked);
      console.log('Phase:', lastState?.phase);
      console.log('Total messages in state:', lastState?.messages?.length);

      // Extract ONLY the NEW AI messages (after user message we just sent)
      if (lastState?.messages && Array.isArray(lastState.messages)) {
        const newMessages = [];
        
        // Find messages after our user message
        let foundOurMessage = false;
        
        for (const msg of lastState.messages) {
          // Check if this is our user message
          if ((msg.type === 'human' || msg.type === 'HumanMessage') && 
              (msg.content === userMessage || msg.kwargs?.content === userMessage)) {
            foundOurMessage = true;
            continue;
          }
          
          // Collect AI messages that come after our user message
          if (foundOurMessage) {
            if (msg.type === 'ai' || msg.type === 'AIMessage') {
              newMessages.push({ role: 'assistant', content: msg.content || '' });
            } else if (msg.kwargs && (msg.kwargs.type === 'ai' || msg.kwargs.type === 'AIMessage')) {
              newMessages.push({ role: 'assistant', content: msg.kwargs.content || '' });
            }
          }
        }
        
        console.log('New AI messages found:', newMessages.length);
        
        if (newMessages.length > 0) {
          setMessages(prev => [...prev, ...newMessages]);
        } else {
          throw new Error('No new assistant messages received');
        }
      } else {
        throw new Error('No messages in final state');
      }

    } catch (error) {
      console.error('Error sending message:', error);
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
      height: 'calc(100vh - 100px)',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '2rem'
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '2rem',
        borderRadius: '12px 12px 0 0',
        textAlign: 'center'
      }}>
        <h1 style={{ margin: 0, fontSize: '2rem' }}>🎭 Career Discovery Coach</h1>
        <p style={{ margin: '0.5rem 0 0 0', opacity: 0.9 }}>
          Find your spark in entertainment - powered by Usher's New Look
        </p>
        {threadId && (
          <p style={{ margin: '0.5rem 0 0 0', opacity: 0.7, fontSize: '0.75rem' }}>
            Session: {threadId.substring(0, 8)}...
          </p>
        )}
      </div>

      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '2rem',
        background: '#f9fafb',
        border: '1px solid #e5e7eb',
        borderTop: 'none'
      }}>
        {messages.map((msg, idx) => (
          <div key={idx} style={{
            marginBottom: '1.5rem',
            display: 'flex',
            justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start'
          }}>
            <div style={{
              maxWidth: '75%',
              padding: '1rem 1.25rem',
              borderRadius: '16px',
              whiteSpace: 'pre-wrap',
              wordWrap: 'break-word',
              lineHeight: '1.6',
              ...(msg.role === 'user' ? {
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                borderBottomRightRadius: '4px'
              } : {
                background: 'white',
                border: '1px solid #e5e7eb',
                color: '#1f2937',
                borderBottomLeftRadius: '4px',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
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
            marginBottom: '1.5rem'
          }}>
            <div style={{
              padding: '1rem 1.25rem',
              borderRadius: '16px',
              borderBottomLeftRadius: '4px',
              background: 'white',
              border: '1px solid #e5e7eb',
              opacity: 0.7,
              fontStyle: 'italic',
              color: '#6b7280'
            }}>
              Thinking...
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={sendMessage} style={{
        display: 'flex',
        padding: '1.5rem',
        background: 'white',
        border: '1px solid #e5e7eb',
        borderTop: 'none',
        borderRadius: '0 0 12px 12px',
        gap: '0.75rem'
      }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          disabled={loading || !threadId}
          autoFocus
          style={{
            flex: 1,
            padding: '1rem',
            border: '2px solid #e5e7eb',
            borderRadius: '10px',
            fontSize: '1rem',
            outline: 'none',
            transition: 'border-color 0.2s',
          }}
          onFocus={(e) => e.target.style.borderColor = '#667eea'}
          onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
        />
        <button 
          type="submit" 
          disabled={loading || !input.trim() || !threadId}
          style={{
            padding: '1rem 2rem',
            background: (loading || !input.trim() || !threadId) ? '#9ca3af' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: (loading || !input.trim() || !threadId) ? 'not-allowed' : 'pointer',
            fontSize: '1rem',
            fontWeight: '600',
            transition: 'transform 0.1s',
            minWidth: '100px'
          }}
          onMouseDown={(e) => !loading && input.trim() && threadId && (e.target.style.transform = 'scale(0.98)')}
          onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        >
          {loading ? '...' : 'Send'}
        </button>
      </form>
    </div>
  );
}