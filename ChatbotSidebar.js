// components/ChatbotSidebar.js
import { useState } from "react";

const canned = {
  "rajasthan": {
    en: "Welcome to Rajasthan! Ask me about festivals, forts, or crafts.",
    hi: "राजस्थान में आपका स्वागत है! मुझसे त्यौहार, किले, या शिल्प के बारे में पूछें।",
  },
  "karnataka": {
    en: "Welcome to Karnataka! I can tell you about music, temples, and crafts.",
    hi: "कर्नाटक में आपका स्वागत है! मैं संगीत, मंदिर और शिल्प के बारे में बता सकता हूँ।",
  },
  "default": {
    en: "Welcome to Sanskriti Sarthi — choose a language and ask about the state's culture.",
    hi: "संस्कृति सार्थी में आपका स्वागत है—एक भाषा चुनें और राज्य की संस्कृति के बारे में पूछें।",
  }
};

export default function ChatbotSidebar({ stateKey = "default", onClose }) {
  const [messages, setMessages] = useState([
    { from: "bot", text: (canned[stateKey]?.en ?? canned.default.en), lang: "en" },
  ]);
  const [input, setInput] = useState("");
  const [lang, setLang] = useState("en");

  function send() {
    if (!input.trim()) return;
    const userMsg = { from: "user", text: input, lang };
    setMessages((m) => [...m, userMsg]);
    setInput("");

    // stubbed bot response — in production call serverless endpoint with stateKey, lang, and user input
    setTimeout(() => {
      const replyText =
        (canned[stateKey]?.[lang] ?? canned.default[lang]) +
        " (This is a demo reply — replace with real chatbot integration.)";
      setMessages((m) => [...m, { from: "bot", text: replyText, lang }]);
    }, 600);
  }

  return (
    <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-xl z-50 flex flex-col">
      <div className="p-4 border-b flex items-center justify-between">
        <div>
          <div className="font-bold">Sanskriti Sarthi</div>
          <div className="text-xs text-gray-500">State: {stateKey.replace("-", " ")}</div>
        </div>
        <div>
          <select value={lang} onChange={(e) => setLang(e.target.value)} className="border rounded px-2 py-1">
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="bn">Bengali</option>
            <option value="ta">Tamil</option>
            <option value="kn">Kannada</option>
            <option value="mr">Marathi</option>
            {/* add more languages */}
          </select>
          <button onClick={onClose} className="ml-2 text-sm px-2">Close</button>
        </div>
      </div>

      <div className="flex-1 p-4 overflow-auto space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={m.from === "bot" ? "text-left" : "text-right"}>
            <div className={`inline-block p-2 rounded ${m.from === "bot" ? "bg-gray-100" : "bg-blue-500 text-white"}`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={2}
          className="w-full border rounded p-2 mb-2"
          placeholder="Ask about festivals, food, craft..."
        />
        <div className="flex justify-between items-center">
          <div className="text-xs text-gray-500">Demo chatbot — replace with API for real replies</div>
          <button onClick={send} className="px-3 py-1 bg-blue-600 text-white rounded">Send</button>
        </div>
      </div>
    </div>
  );
}
