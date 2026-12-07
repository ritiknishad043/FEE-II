import { useState } from "react";
import Icon from "./Icon";

const actions = [
  { label: "Debug", icon: "debug" },
  { label: "Agent", icon: "cloud" },
  { label: "Create issue", icon: "issue" },
  { label: "Write code", icon: "file", menu: true },
  { label: "Git", icon: "branch", menu: true },
];

export default function PromptBox() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState("");
  const [showPromo, setShowPromo] = useState(true);

  function send() {
    if (!text.trim()) return;
    setSent(text);
    setText("");
  }

  return (
    <>
      <div className="card prompt">
        <textarea
          placeholder="Ask anything or type @ to add context"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
        />
        <div className="row prompt-bar">
          <div className="group">
            <button className="btn"><Icon name="chat" /> Ask <Icon name="chevron" /></button>
            <button className="btn"><Icon name="book" /> <strong>All repositories</strong> <Icon name="chevron" /></button>
            <button className="btn" aria-label="Add context"><Icon name="plus" /></button>
          </div>
          <div className="group muted">
            <span>Auto</span>
            <span>Optimized for: Balance</span>
            <button className={"send" + (text.trim() ? " ready" : "")} onClick={send} aria-label="Send">
              <Icon name="send" />
            </button>
          </div>
        </div>
      </div>

      {sent && <p className="sent">You asked: “{sent}”</p>}

      <div className="actions">
        {actions.map((a) => (
          <button key={a.label} className="pill" onClick={() => setText(a.label + ": ")}>
            <Icon name={a.icon} /> {a.label} {a.menu && <Icon name="chevron" />}
          </button>
        ))}
      </div>

      {showPromo && (
        <div className="card promo row">
          <div>
            <strong>The GitHub Copilot app</strong> <span className="badge green">New</span>
            <p>An agent-driven desktop experience built natively on GitHub.</p>
          </div>
          <div className="group">
            <button className="btn">Download for Windows <Icon name="chevron" /></button>
            <button className="icon-btn plain" onClick={() => setShowPromo(false)} aria-label="Dismiss">
              <Icon name="x" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
