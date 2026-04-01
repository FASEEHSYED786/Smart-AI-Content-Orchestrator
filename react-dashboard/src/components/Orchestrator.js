
import React, { useState } from "react";

export default function Orchestrator() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const run = async () => {
    const res = await fetch("http://localhost/wp-json/orchestrator/v1/process", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ prompt: input })
    });

    const data = await res.json();
    setOutput(JSON.stringify(data, null, 2));
  };

  return (
    <div>
      <textarea onChange={e=>setInput(e.target.value)} style={{width:"100%",height:"100px"}} />
      <br/><br/>
      <button onClick={run}>Run Pipeline</button>
      <pre>{output}</pre>
    </div>
  );
}
