import React, { useState, useRef, useEffect } from 'react'

export default function ChatBox() {
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const listRef = useRef(null)

  const send = () => {
    const txt = draft.trim()
    if (!txt) return
    setMessages(msgs => [...msgs, txt])
    setDraft('')
  }

  // auto-scroll to the newest message
  useEffect(() => {
    listRef.current?.scrollTo(0, listRef.current.scrollHeight)
  }, [messages])

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: '#111',
        borderTop: '1px solid #333',
        display: 'flex',
        flexDirection: 'column',
        height: 160,               // ← hard-cap overall height
        zIndex: 10                 // keep on top of other content
      }}
    >
      {/* message history */}
      <div
        ref={listRef}
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '8px 12px 4px',
          fontSize: 13,
          color: '#ddd'
        }}
      >
        {messages.map((m, i) => (
          <div key={i} style={{ marginBottom: 4 }}>
            <strong style={{ color: '#8cf' }}>you:</strong> {m}
          </div>
        ))}
      </div>

      {/* input */}
      <input
        value={draft}
        onChange={e => setDraft(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && send()}
        placeholder="type a message and hit enter…"
        style={{
          width: '100%',
          padding: '6px 8px',
          border: 'none',
          borderTop: '1px solid #444',
          background: '#222',
          color: '#eee',
          fontSize: 14
        }}
      />
    </div>
  )
}