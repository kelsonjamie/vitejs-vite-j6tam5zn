import React, { useState, useEffect, useRef } from "react";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Hi! I'm the Sunshine AI assistant. How can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  const handleSend = async () => {
    if (input.trim().length === 0) return;

    // 1. Add user message to UI
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: "user",
        text: input,
      },
    ]);

    const userMessage = input;
    setInput("");

    // 2. Show typing indicator
    setIsTyping(true);

    try {
      // 3. Send message TO YOUR BACKEND
      const res = await fetch(
        "https://nestjstypescriptstarterqausna1-ff5a--3000--cf284e50.local-credentialless.webcontainer.io/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ message: userMessage }),
        }
      );
      

      console.log("Response status:", res.status);

      if (!res.ok) {
        const text = await res.text();
        console.log("Bad response body:", text);
        // show status + body so we can see what’s wrong
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: "bot",
            text: `Server error ${res.status}: ${text}`,
          },
        ]);
      } else {
        const data = await res.json();
        console.log("Response JSON:", data);

        // 4. Add AI reply to UI
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: "bot",
            text: data.reply,
          },
        ]);
      }
    } catch (error) {
      console.log("Fetch error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "bot",
          text: `Oops! Network error: ${error.message}`,
        },
      ]);
    }

    // 5. Stop typing animation
    setIsTyping(false);
  };

  // auto-scroll whenever messages OR typing changes
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  return (
    <div className="min-h-screen bg-[#f6f4f1] text-gray-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-20 bg-[#f6f4f1]/80 backdrop-blur border-b border-gray-200">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-yellow-400 via-orange-400 to-pink-500 shadow-md" />
            <span className="font-semibold text-lg tracking-tight">
              Sunshine<span className="text-yellow-500">AI</span>
            </span>
          </div>

          {/* Right Side */}
          <div className="hidden sm:flex items-center gap-6 text-sm">
            <a href="#features" className="hover:text-yellow-600 transition">
              Features
            </a>
            <a href="#how" className="hover:text-yellow-600 transition">
              How it works
            </a>
            <a href="#contact" className="hover:text-yellow-600 transition">
              Contact
            </a>
            <button className="rounded-full bg-yellow-500 px-4 py-1.5 text-sm font-medium text-white shadow hover:bg-yellow-600 transition">
              Get started
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-5xl mx-auto px-4 py-10 space-y-16">
        {/* HERO SECTION */}
        <section className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr] items-center">
          {/* LEFT SIDE TEXT */}
          <div className="space-y-5">
            <p className="inline-flex items-center gap-2 rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-800">
              ☀️ Sunshine AI • Local business automation
            </p>

            <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">
              Powerful AI for{" "}
              <span className="text-yellow-600">local businesses</span>, without
              the tech headache.
            </h1>

            <p className="text-sm sm:text-base text-gray-700">
              Sunshine AI turns your website into a smart assistant that can
              answer questions, collect leads, and book calls while you sleep.
              No coding. No complicated dashboards. Just plug it in and let it
              work.
            </p>

            <div className="flex flex-wrap gap-3">
              <button className="rounded-full bg-yellow-500 px-5 py-2 text-sm font-semibold text-white shadow-md hover:bg-yellow-600 transition">
                Talk to the demo bot
              </button>
              <button className="rounded-full border border-gray-300 px-5 py-2 text-sm font-medium text-gray-800 hover:bg-white transition">
                Book a free walkthrough
              </button>
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-gray-600">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                <span>24/7 AI chat on your site</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                <span>Leads sent to your email or CRM</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE CARD */}
          <div className="relative">
            <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-yellow-200 blur-3xl opacity-70" />
            <div className="absolute bottom-0 -left-8 h-32 w-32 rounded-full bg-orange-200 blur-3xl opacity-70" />

            <div className="relative overflow-hidden rounded-3xl border border-yellow-100 bg-gradient-to-br from-yellow-100 via-orange-100 to-pink-100 shadow-lg">
              <div className="px-6 py-6 space-y-4">
                <p className="text-xs font-semibold text-yellow-900 uppercase tracking-[0.16em]">
                  LIVE CONVERSATIONS
                </p>

                <p className="text-sm text-gray-800">
                  “Hey, I want to schedule lawn service next week.”
                </p>

                <p className="rounded-2xl bg-white/80 px-4 py-2 text-xs text-gray-800 shadow">
                  Sure! What day works best for you? 🌱
                </p>

                <div className="mt-4 rounded-2xl bg-white/80 px-4 py-3 text-xs text-gray-700 space-y-1 shadow-inner">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">
                      New lead captured
                    </span>
                    <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] text-green-700">
                      Auto-sent to email
                    </span>
                  </div>
                  <p>Name: Jamie</p>
                  <p>Service: Lawn care package</p>
                  <p>Preferred day: Tuesday</p>
                </div>

                <p className="text-[11px] text-gray-600">
                  Sunshine AI quietly handles chats, gathers info, and drops it
                  straight into your inbox so you never lose a lead again.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section id="features" className="space-y-6">
          <h2 className="text-2xl font-semibold">
            What Sunshine AI does for you
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Card 1 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold mb-1">💬 Smart website chat</p>
              <p className="text-xs text-gray-700">
                Answer common questions, collect details, and qualify leads
                automatically using natural, friendly language.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold mb-1">
                📥 Lead capture &amp; send
              </p>
              <p className="text-xs text-gray-700">
                Every good chat turns into a structured lead that’s sent to your
                email or CRM instantly.
              </p>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold mb-1">🕒 24/7 coverage</p>
              <p className="text-xs text-gray-700">
                Your business keeps “talking” to people even when you’re closed
                or busy on a job.
              </p>
            </div>

            {/* Card 4 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold mb-1">⚙️ Set up for you</p>
              <p className="text-xs text-gray-700">
                You don’t touch prompts, flows, or tech. We do the setup and
                hand you a link to plug into your site.
              </p>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="space-y-4">
          <h2 className="text-2xl font-semibold">How it works (simple)</h2>
          <ol className="space-y-2 text-sm text-gray-800 list-decimal list-inside">
            <li>
              You tell us what your business does and what you want the AI to
              do.
            </li>
            <li>We build and train your Sunshine AI chatbot for your business.</li>
            <li>You get a link or embed code to drop into your website.</li>
            <li>
              AI starts answering people and sending you leads automatically.
            </li>
          </ol>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          className="border-t border-gray-200 pt-8 space-y-4"
        >
          <h2 className="text-2xl font-semibold">
            Ready to put Sunshine AI to work?
          </h2>
          <p className="text-sm text-gray-700">
            Drop your email and we’ll reach out with a simple getting-started
            message. No pressure. No spam.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 max-w-md"
          >
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-400"
            />

            <button className="rounded-full bg-yellow-500 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-yellow-600 transition">
              Get in touch
            </button>
          </form>
        </section>
      </main>

      {/* CHAT PANEL */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 w-80 h-96 bg-white rounded-2xl shadow-xl border border-gray-300 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-yellow-500 to-orange-400 text-white px-4 py-3 flex justify-between items-center shadow">
            <span className="font-semibold">Sunshine AI</span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white text-lg leading-none"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-3 space-y-2 overflow-y-auto text-sm text-gray-700 flex flex-col">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`px-3 py-2 rounded-lg max-w-[80%] ${
                  msg.sender === "bot"
                    ? "bg-gray-100 self-start"
                    : "bg-yellow-100 self-end shadow-sm"
                }`}
              >
                {msg.text}
              </div>
            ))}

            {isTyping && (
              <div className="px-3 py-2 rounded-lg bg-gray-200 text-gray-600 text-xs self-start italic">
                your A.I is typing...
              </div>
            )}

            {/* Auto-scroll target */}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-gray-200 p-2 flex items-center gap-2">
            <input
              type="text"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSend();
                }
              }}
              className="flex-1 px-3 py-2 text-sm border rounded-full outline-none"
            />
            <button
              className="bg-yellow-500 text-white px-4 py-2 rounded-full text-sm"
              onClick={handleSend}
            >
              Send
            </button>
          </div>
        </div>
      )}

      {/* CHAT BUBBLE */}
      <button
        className="fixed bottom-4 right-4 rounded-full bg-yellow-500 text-white text-sm font-semibold px-5 py-3 shadow-xl 
        hover:bg-yellow-600 hover:scale-105 active:scale-95 
        transition-all duration-200 ease-out"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        💬 Chat with Sunshine AI
      </button>

      {/* FOOTER */}
      <footer className="mt-20 border-t border-gray-300 py-6 text-center text-xs text-gray-600">
        © {new Date().getFullYear()} Sunshine AI — Built for local businesses.
      </footer>
    </div>
  );
}

export default App;