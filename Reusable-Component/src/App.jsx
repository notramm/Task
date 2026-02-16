// App.jsx
import React, { useState } from "react";
import Modal from "./components/Modal";
import "./index.css";

function App() {
  const [showModal1, setShowModal1] = useState(false);
  const [showModal2, setShowModal2] = useState(false);

  return (
    <div className="app">
      <h1>Reusable Modal Demo</h1>
      <button onClick={() => setShowModal1(true)}>Open Info Modal</button>
      <button onClick={() => setShowModal2(true)}>Open Delete Modal</button>
      <Modal
        isOpen={showModal1}
        onClose={() => setShowModal1(false)}
        title="Welcome!👋"
      >
        <div>
          <strong>Key Features:</strong>
          <ul>
            <li>Closes on ESC key press</li>
            <li>Closes when clicking outside</li>
          </ul>
        </div>

        <p>
          Press ESC or click outside to close this modal.
        </p>

        <button onClick={() => setShowModal1(false)}>
          Got it, Close
        </button>
      </Modal>
      {/* Modal 2: Confirm Delete */}
      <Modal
        isOpen={showModal2}
        onClose={() => setShowModal2(false)}
        title="Confirm Deletion"
      >
        <p>You are about to delete.</p>

        <div>
          <strong>Warning:</strong>
          <p>
            This action is permanent and cannot be undone. All associated data
            will be permanently removed from the database.
          </p>
        </div>

        <p>
          Are you absolutely sure you want to proceed with this deletion?
        </p>

        <div>
          <button onClick={() => setShowModal2(false)} className="btn-cancel">
            Cancel
          </button>
          <button
            onClick={() => {
              alert("Item successfully deleted!");
              setShowModal2(false);
            }}
            className="btn-delete"
          >
            Yes, Delete
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default App;
