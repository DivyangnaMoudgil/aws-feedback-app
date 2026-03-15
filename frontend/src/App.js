import { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);

  const API = "http://YOUR_ALB_DNS";

  const loadMessages = async () => {
    const res = await axios.get(API + "/messages");
    setMessages(res.data);
  };

  const submit = async () => {

    await axios.post(API + "/messages", {
      text: text
    });

    setText("");
    loadMessages();
  };

  useEffect(() => {
    loadMessages();
  }, []);

  return (

    <div style={{padding:"40px",fontFamily:"Arial"}}>

      <h1>AWS Feedback App</h1>

      <input
        value={text}
        onChange={(e)=>setText(e.target.value)}
        placeholder="Enter message"
      />

      <button onClick={submit}>
        Submit
      </button>

      <h2>Messages</h2>

      {messages.map((m)=>(
        <p key={m.id}>• {m.text}</p>
      ))}

    </div>
  );
}

export default App;