import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  Send,
  Plus,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  Trash2,
  AlertTriangle
} from 'lucide-react';
import MedicalDisclaimerBanner from '../components/common/MedicalDisclaimerBanner';
import { generateHealthCopilotReply } from '../utils/aiSafetyEngine';

const SUGGESTED_PROMPTS = [
  'What does a blood pressure of 118/76 mean?',
  'Explain Paracetamol safety precautions',
  'When should a fever be checked by a doctor?',
  'What is HbA1c in simple words?',
  'What causes mild afternoon headaches?'
];

function formatMessageText(text) {
  return text.split('\n').map((line, idx) => {
    const parts = line.split(/(\*\*.*?\*\*)/g);
    return (
      <p key={idx} style={{ margin: idx === 0 ? 0 : '8px 0 0', lineHeight: 1.6 }}>
        {parts.map((part, pIdx) =>
          part.startsWith('**') && part.endsWith('**') ? (
            <strong key={pIdx}>{part.slice(2, -2)}</strong>
          ) : (
            <React.Fragment key={pIdx}>{part}</React.Fragment>
          )
        )}
      </p>
    );
  });
}

export default function AssistantPage({
  conversations,
  setConversations,
  activeConvId,
  setActiveConvId,
  pendingPrompt,
  onClearPendingPrompt
}) {
  const [input, setInput] = useState('');
  const [loadingReply, setLoadingReply] = useState(false);
  const messagesEndRef = useRef(null);

  const activeConv =
    conversations.find((c) => c.id === activeConvId) || conversations[0] || null;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages?.length, loadingReply]);

  const sendPrompt = async (promptText) => {
    const clean = promptText.trim();
    if (!clean || loadingReply) return;

    let targetId = activeConv?.id;
    const userMessage = {
      id: `msg_${Date.now()}`,
      role: 'user',
      text: clean
    };

    if (!targetId) {
      targetId = `conv_${Date.now()}`;
      const newConv = {
        id: targetId,
        title: clean.slice(0, 40) + (clean.length > 40 ? '...' : ''),
        updatedAt: 'Just now',
        messages: [userMessage]
      };
      setConversations((prev) => [newConv, ...prev]);
      setActiveConvId(targetId);
    } else {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === targetId
            ? {
                ...c,
                updatedAt: 'Just now',
                title:
                  c.messages.length === 0
                    ? clean.slice(0, 40) + (clean.length > 40 ? '...' : '')
                    : c.title,
                messages: [...c.messages, userMessage]
              }
            : c
        )
      );
    }

    setInput('');
    setLoadingReply(true);

    try {
      const aiReply = await generateHealthCopilotReply(clean);
      const assistantMessage = {
        id: `msg_${Date.now() + 1}`,
        role: 'assistant',
        ...aiReply
      };
      setConversations((prev) =>
        prev.map((c) =>
          c.id === targetId
            ? { ...c, updatedAt: 'Just now', messages: [...c.messages, assistantMessage] }
            : c
        )
      );
    } finally {
      setLoadingReply(false);
    }
  };

  useEffect(() => {
    if (pendingPrompt) {
      sendPrompt(pendingPrompt);
      onClearPendingPrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingPrompt]);

  const createNewConversation = () => {
    const id = `conv_${Date.now()}`;
    const blank = {
      id,
      title: 'New Health Inquiry',
      updatedAt: 'Just now',
      messages: []
    };
    setConversations((prev) => [blank, ...prev]);
    setActiveConvId(id);
  };

  const deleteConversation = (id) => {
    setConversations((prev) => {
      const remaining = prev.filter((c) => c.id !== id);
      if (activeConvId === id) {
        setActiveConvId(remaining[0]?.id || null);
      }
      return remaining;
    });
  };

  return (
    <div className="animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <MedicalDisclaimerBanner
        compact
        text="HEALTHIO AI Health Copilot provides educational health explanations only. It does not diagnose medical conditions, replace a clinician, or prescribe/adjust medications."
      />

      <div className="assistant-layout">
        {/* Conversation History Sidebar */}
        <div
          className="glass-card"
          style={{
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 12
          }}
        >
          <button
            type="button"
            onClick={createNewConversation}
            className="btn btn-primary"
            style={{ width: '100%' }}
          >
            <Plus size={16} /> New Health Chat
          </button>

          <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', paddingLeft: 4 }}>
            RECENT CONVERSATIONS
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, overflowY: 'auto' }}>
            {conversations.map((conv) => {
              const selected = conv.id === activeConv?.id;
              return (
                <div
                  key={conv.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '10px 11px',
                    borderRadius: 'var(--radius-md)',
                    background: selected ? 'var(--accent-soft)' : 'var(--bg-surface)',
                    border: selected
                      ? '1px solid var(--border-strong)'
                      : '1px solid var(--border-subtle)'
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveConvId(conv.id)}
                    style={{
                      flex: 1,
                      textAlign: 'left',
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-primary)',
                      cursor: 'pointer',
                      padding: 0
                    }}
                  >
                    <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>{conv.title}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 2 }}>
                      {conv.updatedAt}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteConversation(conv.id)}
                    className="btn btn-ghost btn-sm"
                    style={{ padding: 5 }}
                    aria-label="Delete conversation"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Chat Thread */}
        <div
          className="glass-card"
          style={{
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            minHeight: 540
          }}
        >
          {/* Chat Header */}
          <div
            style={{
              padding: '16px 20px',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  background: 'var(--accent-soft)',
                  border: '1px solid var(--border-strong)',
                  display: 'grid',
                  placeItems: 'center',
                  color: 'var(--accent-primary)'
                }}
              >
                <Bot size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                  HEALTHIO Educational AI Copilot
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  Clinical Safety Engine • Set <code>VITE_AI_API_URL</code> for live LLM gateway
                </div>
              </div>
            </div>

            <span className="badge badge-success">Non-Diagnostic Mode</span>
          </div>

          {/* Messages Scroll Area */}
          <div
            style={{
              flex: 1,
              padding: 20,
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: 16
            }}
          >
            {(!activeConv || activeConv.messages.length === 0) && (
              <div style={{ margin: 'auto', textAlign: 'center', maxWidth: 540, padding: '24px 12px' }}>
                <div
                  style={{
                    width: 66,
                    height: 66,
                    margin: '0 auto 14px',
                    borderRadius: '50%',
                    background: 'var(--accent-soft)',
                    border: '1px solid var(--border-strong)',
                    display: 'grid',
                    placeItems: 'center',
                    color: 'var(--accent-primary)'
                  }}
                >
                  <Sparkles size={28} />
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: '1.15rem' }}>
                  Ask About Symptoms, Medicines, or Medical Terms
                </h3>
                <p style={{ margin: '0 0 18px', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  Get clear, structured health education and guidance on when to contact a doctor.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
                  {SUGGESTED_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendPrompt(prompt)}
                      className="btn btn-secondary btn-sm"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeConv?.messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  style={{
                    alignSelf: isUser ? 'flex-end' : 'flex-start',
                    maxWidth: '84%',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8
                  }}
                >
                  <div
                    style={{
                      padding: '13px 17px',
                      borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                      background: isUser ? 'var(--accent-gradient)' : 'var(--bg-surface)',
                      color: isUser ? '#031320' : 'var(--text-primary)',
                      border: msg.isEmergency
                        ? '1px solid rgba(239, 68, 68, 0.5)'
                        : '1px solid var(--border-subtle)',
                      fontSize: '0.88rem',
                      fontWeight: isUser ? 500 : 400
                    }}
                  >
                    {msg.isEmergency && (
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 7,
                          color: '#ef4444',
                          fontWeight: 700,
                          marginBottom: 8
                        }}
                      >
                        <AlertTriangle size={16} /> URGENT MEDICAL SAFETY NOTICE
                      </div>
                    )}
                    {formatMessageText(msg.text)}
                  </div>

                  {/* Structured Educational Guidance Cards */}
                  {!isUser && msg.whenToSeekCare && (
                    <div
                      style={{
                        padding: '10px 14px',
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(245, 158, 11, 0.1)',
                        border: '1px solid rgba(245, 158, 11, 0.28)',
                        fontSize: '0.78rem',
                        lineHeight: 1.5
                      }}
                    >
                      <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <ShieldAlert size={14} color="var(--warning)" /> When to seek medical care:
                      </strong>{' '}
                      {msg.whenToSeekCare}
                    </div>
                  )}

                  {!isUser && msg.questionsForDoctor?.length > 0 && (
                    <div
                      style={{
                        padding: '10px 14px',
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--accent-soft)',
                        border: '1px solid var(--border-strong)',
                        fontSize: '0.78rem'
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                          fontWeight: 600,
                          marginBottom: 4
                        }}
                      >
                        <Stethoscope size={14} color="var(--accent-primary)" /> Helpful Questions
                        for Your Doctor:
                      </div>
                      <ul style={{ margin: 0, paddingLeft: 18 }}>
                        {msg.questionsForDoctor.map((q) => (
                          <li key={q}>{q}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}

            {loadingReply && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  padding: '11px 16px',
                  borderRadius: 16,
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.84rem',
                  color: 'var(--accent-primary)'
                }}
              >
                Reviewing educational health references...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Prompt Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt(input);
            }}
            style={{
              padding: 16,
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              gap: 10
            }}
          >
            <input
              type="text"
              className="input-field"
              style={{ borderRadius: 999 }}
              placeholder="Ask about a symptom, condition, medicine, or medical term..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" disabled={loadingReply} className="btn btn-primary">
              <Send size={16} /> Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
