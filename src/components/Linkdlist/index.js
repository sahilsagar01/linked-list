import React, { useState } from "react";
import "./index.css";

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

export default function LinkedListVisualizer() {
  const [head, setHead] = useState(null);
  const [tail, setTail] = useState(null);
  const [nodes, setNodes] = useState([]);
  const [input, setInput] = useState("");

  const addNode = () => {
    if (!input.trim()) return;
    const newNode = new Node(input.trim());

    if (!head) {
      setHead(newNode);
      setTail(newNode);
      setNodes([newNode]);
    } else {
      tail.next = newNode;
      setTail(newNode);
      setNodes([...nodes, newNode]);
    }

    setInput("");
  };

  const removeNode = () => {
    if (!head) return;
    if (nodes.length === 1) {
      setHead(null);
      setTail(null);
      setNodes([]);
      return;
    }
    const newNodes = nodes.slice(0, -1);
    newNodes[newNodes.length - 1].next = null;
    setTail(newNodes[newNodes.length - 1]);
    setNodes(newNodes);
  };

  return (
    <div className="container">
      <h1>Linked List Visualizer</h1>
      <p className="description">
        This demo shows how a Linked List works. Each node stores a value and a pointer (next) that connects it to the next node.
      </p>

      <div className="controls">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter value"
          className="input"
        />
        <button onClick={addNode} className="btn add-btn">Add Node</button>
        <button onClick={removeNode} className="btn remove-btn">Remove Node</button>
      </div>

      <div className="linked-list">
        {nodes.map((node, idx) => (
          <div key={idx} className="node-container">
            <div className="node">
              {idx === 0 && <div className="label head">Head</div>}
              {idx === nodes.length - 1 && <div className="label tail">Tail</div>}
              <div className="value">{node.value}</div>
              <div className="next">next → {node.next ? node.next.value : "null"}</div>
            </div>
            {idx < nodes.length - 1 && <div className="arrow">→</div>}
          </div>
        ))}
        {nodes.length === 0 && <p className="empty">The list is empty. Add a node to start.</p>}
      </div>
    </div>
  );
}
