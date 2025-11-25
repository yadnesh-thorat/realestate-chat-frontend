import { useState, useRef, useEffect } from "react";
import axios from "axios";
import ChartDisplay from "./ChartDisplay";
import TableDisplay from "./TableDisplay";

function Chat() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendQuery = async () => {
    if (!query.trim()) return;

    const userInput = query;
    setLoading(true);

    
    setMessages((prev) => [...prev, { from: "user", text: userInput }]);
    setQuery(""); 

   
    setMessages((prev) => [...prev, { from: "bot", text: "⏳ analyzing...", typing: true }]);

    try {
      const res = await axios.post(
  "https://realestate-chatbot-backend-czom.onrender.com/api/analyze/",
  { query: userInput }
);


      setTimeout(() => {
        setMessages((prev) => [
          ...prev.slice(0, -1), 
          {
            from: "bot",
            text: res.data.summary || "No summary available.",
            chart: res.data.chart,
            table: res.data.table,
          },
        ]);
        setLoading(false);
      }, 1200); 
    } catch (error) {
      setMessages((prev) => [...prev.slice(0, -1), { from: "bot", text: "⚠️ Server Error, please try again." }]);
      setLoading(false);
    }
  };

  return (
    <div className="card shadow-lg p-4 mb-4 chat-container">

      {/* 💬 Chat Messages Section */}
      <div className="chat-window">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-bubble ${
              msg.typing ? "typing-bubble" : msg.from === "user" ? "user-query" : "bot-response"
            }`}
          >
           {msg.text.split("\n").map((line, idx) => (
  <p key={idx} style={{ marginBottom: "4px" }}>{line}</p>
))}


            
            {msg.chart && <ChartDisplay data={msg.chart} />}

           
            {msg.table && msg.table.length > 0 && (
              <>
                <TableDisplay data={msg.table} />
                <button
                  className="btn btn-success mt-2"
                  onClick={() => {
                    const filename = msg.text.replace(/\s+/g, "_");
                    import("xlsx").then((xlsx) => {
                      const worksheet = xlsx.utils.json_to_sheet(msg.table);
                      const workbook = { Sheets: { Data: worksheet }, SheetNames: ["Data"] };
                      const buffer = xlsx.write(workbook, { bookType: "xlsx", type: "array" });
                      import("file-saver").then((fs) => {
                        fs.saveAs(new Blob([buffer]), `${filename}_analysis.xlsx`);
                      });
                    });
                  }}
                >
                  📥 Download Table
                </button>
              </>
            )}

            
          
          </div>
        ))}

        <div ref={chatEndRef}></div>
      </div>

      {/* ⬇️ Input Bar at Bottom (ChatGPT style) */}
      <div className="input-group mt-3">
        <input
          id="chatInput"
          ref={inputRef}
          type="text"
          className="form-control"
          placeholder="Type your query here..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendQuery()}
        />
        <button className="btn btn-primary" onClick={sendQuery}>
          🔎 Analyze
        </button>
      </div>
    </div>
  );
}

export default Chat;
