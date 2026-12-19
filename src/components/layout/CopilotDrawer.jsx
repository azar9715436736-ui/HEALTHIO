import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  X,
  Send,
  Plus,
  Maximize2,
  Minimize2,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  AlertTriangle,
  MessageSquare,
  Trash2
} from 'lucide-react';
import { generateHealthCopilotReply } from '../../utils/aiSafetyEngine';
import { useLanguage } from '../../context/LanguageContext';

const QUICK_PROMPTS = [
  'Best hospital & specialist for chest tightness?',
  'Explain my lipid & HbA1c medical report',
  'Who can donate blood to an A+ patient?',
  'Daily water liters & meal plan for heart health',
  'Safe 2nd trimester pregnancy daily activities'
];

function formatText(text) {
  return text.split('\n').map((line, idx) => {
    const parts = line.split(/(\*\*.*?\*\*)/g);
    return (
      <p key={idx} style={{ margin: idx === 0 ? 0 : '6px 0 0', lineHeight: 1.55 }}>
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

export default function CopilotDrawer({
  isOpen,
  onClose,
  conversations,
  setConversations,
  activeConvId,
  setActiveConvId,
  pendingPrompt,
  onClearPendingPrompt
}) {
  const { t } = useLanguage();
  const [input, setInput] = useState('');
  const [loadingReply, setLoadingReply] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const messagesEndRef = useRef(null);

  const activeConv =
    conversations.find((c) => c.id === activeConvId) || conversations[0] || null;

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, activeConv?.messages?.length, loadingReply]);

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
        title: clean.slice(0, 38) + (clean.length > 38 ? '...' : ''),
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
                    ? clean.slice(0, 38) + (clean.length > 38 ? '...' : '')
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
        isEmergency: aiReply.isEmergency,
        text: aiReply.text,
        whenToSeekCare: aiReply.whenToSeekCare,
        questionsForDoctor: aiReply.questionsForDoctor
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
    if (isOpen && pendingPrompt) {
      const text = pendingPrompt;
      onClearPendingPrompt();
      sendPrompt(text);
    }
  }, [isOpen, pendingPrompt]);

  const handleNewChat = () => {
    const newId = `conv_${Date.now()}`;
    setConversations((prev) => [
      { id: newId, title: 'New Clinical Consultation', updatedAt: 'Just now', messages: [] },
      ...prev
    ]);
    setActiveConvId(newId);
    setShowHistory(false);
  };

  const handleDeleteConv = (id, e) => {
    e.stopPropagation();
    setConversations((prev) => {
      const next = prev.filter((c) => c.id !== id);
      if (activeConvId === id) {
        setActiveConvId(next[0]?.id || null);
      }
      return next;
    });
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(2, 10, 8, 0.55)',
          backdropFilter: 'blur(3px)',
          zIndex: 65
        }}
      />

      <aside
        className={`copilot-right-drawer ${expanded ? 'expanded' : ''}`}
        aria-label="Right-Side AI Health Copilot"
      >
        {/* Header */}
        <div
          style={{
            padding: '16px 18px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                background: 'var(--accent-gradient)',
                color: '#031510',
                display: 'grid',
                placeItems: 'center',
                boxShadow: '0 0 18px var(--accent-glow)'
              }}
            >
              <Bot size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{t('common.aiCopilot')}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
                ● Clinical Safety Guardrails Active
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button
              type="button"
              onClick={() => setShowHistory((p) => !p)}
              className="btn btn-secondary btn-sm"
              title="Chat history"
            >
              <MessageSquare size={14} /> {conversations.length}
            </button>
            <button
              type="button"
              onClick={handleNewChat}
              className="btn btn-secondary btn-sm"
              title="New conversation"
            >
              <Plus size={14} />
            </button>
            <button
              type="button"
              onClick={() => setExpanded((p) => !p)}
              className="btn btn-ghost btn-sm"
              style={{ padding: 6 }}
              aria-label="Toggle drawer width"
            >
              {expanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-ghost btn-sm"
              style={{ padding: 6 }}
              aria-label="Close AI Copilot"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Optional History Dropdown */}
        {showHistory && (
          <div
            style={{
              padding: 12,
              borderBottom: '1px solid var(--border-subtle)',
              background: 'var(--bg-surface)',
              maxHeight: 200,
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: 6
            }}
          >
            {conversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => {
                  setActiveConvId(conv.id);
                  setShowHistory(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-sm)',
                  background: conv.id === activeConv?.id ? 'var(--accent-soft)' : 'var(--bg-pill)',
                  border:
                    conv.id === activeConv?.id
                      ? '1px solid var(--accent-primary)'
                      : '1px solid transparent',
                  cursor: 'pointer',
                  fontSize: '0.8rem'
                }}
              >
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {conv.title}
                </span>
                <button
                  type="button"
                  onClick={(e) => handleDeleteConv(conv.id, e)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: 2
                  }}
                  aria-label="Delete thread"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Messages Stream */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 14
          }}
        >
          {(!activeConv || activeConv.messages.length === 0) && (
            <div style={{ textAlign: 'center', padding: '24px 10px' }}>
              <Sparkles size={28} color="var(--accent-primary)" style={{ marginBottom: 10 }} />
              <div style={{ fontWeight: 700, fontSize: '1.02rem', marginBottom: 6 }}>
                Ask Your Clinical Health Copilot
              </div>
              <p style={{ margin: '0 0 16px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                Get clear guidance on symptoms, lab reports, blood donation, hospital specialties,
                daily nutrition, and pregnancy schedules.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendPrompt(q)}
                    className="btn btn-secondary btn-sm"
                    style={{
                      justifyContent: 'flex-start',
                      textAlign: 'left',
                      whiteSpace: 'normal',
                      borderRadius: 'var(--radius-md)'
                    }}
                  >
                    <Sparkles size={13} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
                    {q}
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
                  maxWidth: '90%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6
                }}
              >
                <div
                  style={{
                    padding: '12px 15px',
                    borderRadius: isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                    background: isUser
                      ? 'var(--accent-gradient)'
                      : msg.isEmergency
                      ? 'rgba(225, 29, 72, 0.14)'
                      : 'var(--bg-surface)',
                    color: isUser ? '#031510' : 'var(--text-primary)',
                    border: isUser
                      ? 'none'
                      : msg.isEmergency
                      ? '1px solid rgba(225, 29, 72, 0.48)'
                      : '1px solid var(--border-subtle)',
                    fontSize: '0.85rem',
                    fontWeight: isUser ? 600 : 400
                  }}
                >
                  {msg.isEmergency && (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        color: '#fb7185',
                        fontWeight: 700,
                        fontSize: '0.78rem',
                        marginBottom: 6
                      }}
                    >
                      <AlertTriangle size={15} /> URGENT EMERGENCY GUIDANCE
                    </div>
                  )}
                  {formatText(msg.text)}
                </div>

                {!isUser && msg.whenToSeekCare && (
                  <div
                    style={{
                      padding: '9px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(245, 158, 11, 0.1)',
                      border: '1px solid rgba(245, 158, 11, 0.3)',
                      fontSize: '0.76rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.45
                    }}
                  >
                    <strong style={{ color: 'var(--warning)' }}>
                      <ShieldAlert size={12} style={{ verticalAlign: 'middle' }} /> When to Seek
                      Care:
                    </strong>{' '}
                    {msg.whenToSeekCare}
                  </div>
                )}

                {!isUser && msg.questionsForDoctor?.length > 0 && (
                  <div
                    style={{
                      padding: '9px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--accent-soft)',
                      border: '1px solid var(--border-strong)',
                      fontSize: '0.76rem',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    <div style={{ fontWeight: 700, color: 'var(--accent-primary)', marginBottom: 4 }}>
                      <Stethoscope size={12} style={{ verticalAlign: 'middle' }} /> Questions for
                      Your Doctor:
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 16 }}>
                      {msg.questionsForDoctor.map((q, i) => (
                        <li key={i}>{q}</li>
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
                padding: '10px 14px',
                borderRadius: 14,
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.82rem',
                color: 'var(--accent-primary)'
              }}
            >
              Analyzing clinical guidance...
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendPrompt(input);
          }}
          style={{
            padding: 14,
            borderTop: '1px solid var(--border-subtle)',
            background: 'var(--bg-elevated)',
            display: 'flex',
            gap: 8
          }}
        >
          <input
            type="text"
            className="input-field"
            style={{ padding: '10px 14px', fontSize: '0.86rem' }}
            placeholder="Ask Health Copilot anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            disabled={!input.trim() || loadingReply}
            className="btn btn-primary"
            style={{ padding: '10px 16px' }}
            aria-label="Send message"
          >
            <Send size={16} />
          </button>
        </form>
      </aside>
    </>
  );
}
