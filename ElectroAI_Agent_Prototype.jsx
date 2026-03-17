import { useState, useRef, useEffect } from "react";

// ── Simulated product catalog ──
const PRODUCTS = [
  { id: "SNY-WH1000XM5", name: "Sony WH-1000XM5", price: 349, stock: 12, category: "Headphones", rating: 4.8, desc: "Industry-leading noise cancellation, 30hr battery, multipoint connection." },
  { id: "APL-AIRPODSPRO2", name: "Apple AirPods Pro (2nd Gen)", price: 249, stock: 5, category: "Earbuds", rating: 4.9, desc: "Adaptive transparency, H2 chip, personalized spatial audio." },
  { id: "SAM-GALAXYTAB9", name: "Samsung Galaxy Tab S9", price: 799, stock: 8, category: "Tablets", rating: 4.7, desc: "Dynamic AMOLED 2X, Snapdragon 8 Gen 2, IP68 water resistance." },
  { id: "DJI-MINI4PRO", name: "DJI Mini 4 Pro", price: 759, stock: 3, category: "Drones", rating: 4.8, desc: "4K/60fps omnidirectional obstacle sensing, 34-min flight time." },
  { id: "LGC-OLED55C3", name: "LG OLED 55\" C3", price: 1299, stock: 2, category: "TVs", rating: 4.9, desc: "Evo OLED panel, 120Hz, Dolby Vision, webOS smart platform." },
];

// ── Order tracking mock data ──
const ORDERS = {
  "ORD-28471": { product: "Sony WH-1000XM5", status: "In Transit", eta: "Mar 13", carrier: "FedEx", tracking: "799534284723" },
  "ORD-29103": { product: "DJI Mini 4 Pro", status: "Out for Delivery", eta: "Today", carrier: "DHL", tracking: "1234567890" },
  "ORD-27055": { product: "Apple AirPods Pro (2nd Gen)", status: "Delivered", eta: "Mar 7", carrier: "UPS", tracking: "1Z999AA10123456784" },
};

// ── Qwen-style AI response simulation ──
const getAIResponse = async (message, lang, history) => {
  const lower = message.toLowerCase();

  // Order tracking
  const orderMatch = message.match(/ORD-\d+/i);
  if (orderMatch) {
    const order = ORDERS[orderMatch[0].toUpperCase()];
    if (order) {
      if (lang === "zh") return `您好！我查到了您的订单 ${orderMatch[0]} 的详情：\n\n📦 **商品**: ${order.product}\n🚚 **状态**: ${order.status}\n📅 **预计到达**: ${order.eta}\n🏷️ **承运商**: ${order.carrier}\n🔢 **追踪号**: ${order.tracking}\n\n有什么其他需要帮助的吗？`;
      if (lang === "id") return `Halo! Saya menemukan detail pesanan ${orderMatch[0]}:\n\n📦 **Produk**: ${order.product}\n🚚 **Status**: ${order.status}\n📅 **Estimasi Tiba**: ${order.eta}\n🏷️ **Kurir**: ${order.carrier}\n\nAda yang bisa saya bantu lagi?`;
      return `I found your order ${orderMatch[0]}:\n\n📦 **Product**: ${order.product}\n🚚 **Status**: ${order.status}\n📅 **ETA**: ${order.eta}\n🏷️ **Carrier**: ${order.carrier}\n🔢 **Tracking**: ${order.tracking}\n\nAnything else I can help with?`;
    }
    return lang === "zh" ? `抱歉，我找不到订单 ${orderMatch[0]}，请确认订单号是否正确。` :
           lang === "id" ? `Maaf, saya tidak dapat menemukan pesanan ${orderMatch[0]}.` :
           `Sorry, I couldn't find order ${orderMatch[0]}. Please double-check your order number.`;
  }

  // Product Q&A
  const prodMatch = PRODUCTS.find(p =>
    lower.includes(p.name.toLowerCase().split(" ")[0].toLowerCase()) ||
    lower.includes(p.category.toLowerCase())
  );
  if ((lower.includes("headphone") || lower.includes("sony") || lower.includes("airpod") || lower.includes("drone") || lower.includes("tablet") || lower.includes("tv") || lower.includes("oled")) && prodMatch) {
    if (lang === "zh") return `关于 **${prodMatch.name}**：\n\n${prodMatch.desc}\n\n💰 价格: $${prodMatch.price}\n⭐ 评分: ${prodMatch.rating}/5\n📦 库存: ${prodMatch.stock} 件\n\n需要比较其他产品或查看规格吗？`;
    if (lang === "id") return `Tentang **${prodMatch.name}**:\n\n${prodMatch.desc}\n\n💰 Harga: $${prodMatch.price}\n⭐ Rating: ${prodMatch.rating}/5\n📦 Stok: ${prodMatch.stock} unit\n\nMau membandingkan dengan produk lain?`;
    return `Here's what I know about **${prodMatch.name}**:\n\n${prodMatch.desc}\n\n💰 Price: $${prodMatch.price}\n⭐ Rating: ${prodMatch.rating}/5\n📦 In Stock: ${prodMatch.stock} units\n\nWant a comparison with similar products?`;
  }

  // Return / refund
  if (lower.includes("return") || lower.includes("refund") || lower.includes("退款") || lower.includes("kembali")) {
    if (lang === "zh") return `我们的退货政策：\n\n✅ **30天无理由退货**\n✅ 商品需保持原包装\n✅ 退款将在3-5个工作日内处理\n\n请提供您的订单号，我可以立即为您发起退货申请。`;
    if (lang === "id") return `Kebijakan pengembalian kami:\n\n✅ **30 hari pengembalian gratis**\n✅ Produk harus dalam kemasan asli\n✅ Pengembalian dana dalam 3-5 hari kerja\n\nSilakan berikan nomor pesanan Anda.`;
    return `Our return policy:\n\n✅ **30-day hassle-free returns**\n✅ Item must be in original packaging\n✅ Refunds processed within 3–5 business days\n\nProvide your order number and I'll start the return process right away.`;
  }

  // Escalation
  if (lower.includes("human") || lower.includes("agent") || lower.includes("representative") || lower.includes("人工") || lower.includes("manusia")) {
    return "⚠️ **Escalating to human agent...**\n\nI've summarized our conversation and a specialist will join this chat within 2 minutes. Your ticket ID is **TKT-98234**.\n\n*Context transferred: Product inquiry / support history attached*";
  }

  // Greeting
  if (lower.includes("hello") || lower.includes("hi") || lower.includes("你好") || lower.includes("halo") || lower.length < 15) {
    if (lang === "zh") return "你好！👋 我是 TechBot，您的专属电子产品客服助手。\n\n我可以帮您：\n• 🔍 查询订单状态\n• 💬 解答产品问题\n• 🔄 处理退换货申请\n• 👨‍💼 转接人工客服\n\n请问有什么需要帮助的？";
    if (lang === "id") return "Halo! 👋 Saya TechBot, asisten layanan pelanggan elektronik Anda.\n\nSaya dapat membantu:\n• 🔍 Lacak pesanan\n• 💬 Pertanyaan produk\n• 🔄 Pengembalian & refund\n• 👨‍💼 Hubungkan ke agen manusia\n\nAda yang bisa saya bantu?";
    return "Hi there! 👋 I'm **TechBot**, your Electronics AI assistant.\n\nI can help with:\n• 🔍 Order tracking\n• 💬 Product Q&A\n• 🔄 Returns & refunds\n• 👨‍💼 Connect to human agent\n\nWhat can I help you with today?";
  }

  // Fallback
  if (lang === "zh") return "感谢您的提问！我正在理解您的需求。您可以告诉我：\n• 具体的订单号（如 ORD-28471）\n• 想了解的产品名称\n• 是否需要退货/退款？\n\n或者输入\"人工\"转接客服。";
  if (lang === "id") return "Terima kasih! Bisakah Anda memberikan detail lebih lanjut? Coba sebutkan:\n• Nomor pesanan (contoh: ORD-28471)\n• Nama produk yang ingin ditanyakan\n• Atau ketik 'manusia' untuk agen manusia.";
  return "Thanks for reaching out! I'd love to help. Could you provide more details?\n\nTry:\n• An order number (e.g., **ORD-28471**)\n• A product name (e.g., *Sony headphones*)\n• Type **return** for return policy\n• Type **human** to reach a live agent";
};

// ── E-Commerce Sales Agent ──
const SalesAgent = () => {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [sortBy, setSortBy] = useState("rating");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const categories = ["All", ...new Set(PRODUCTS.map(p => p.category))];

  const filtered = PRODUCTS
    .filter(p => filter === "All" || p.category === filter)
    .filter(p => !query || p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => sortBy === "rating" ? b.rating - a.rating : sortBy === "price_asc" ? a.price - b.price : b.price - a.price);

  const runAIAnalysis = async (product) => {
    setAnalyzing(true);
    setAnalysisResult(null);
    // Simulate AI pricing analysis
    await new Promise(r => setTimeout(r, 1200));
    const competitorDiff = Math.floor(Math.random() * 20) - 5;
    const demandScore = Math.floor(Math.random() * 30) + 70;
    const recommendation = competitorDiff > 5 ? "🔴 Reduce price by 5% to stay competitive" :
                           competitorDiff < -5 ? "🟢 You can increase margin — priced below market" :
                           "🟡 Competitive pricing — monitor weekly";
    setAnalysisResult({ competitorDiff, demandScore, recommendation, product: product.name });
    setAnalyzing(false);
  };

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ padding: "14px 18px 10px", borderBottom: "1px solid rgba(255,120,0,0.15)", background: "rgba(255,100,0,0.04)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: "0.18em", color: "#FF6A00", marginBottom: 2 }}>QWEN-POWERED</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 17, color: "#1a1a2e" }}>E-Commerce Sales Agent</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ fontSize: 12, color: "#888" }}>Cart</div>
            <div style={{ background: "#FF6A00", color: "#fff", borderRadius: "50%", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: "bold" }}>{cart.length}</div>
          </div>
        </div>
        {/* Search */}
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search products with AI… e.g. 'best headphones'"
          style={{ width: "100%", padding: "8px 12px", borderRadius: 6, border: "1px solid rgba(0,0,0,0.1)", fontSize: 13, outline: "none", background: "#fff", fontFamily: "inherit" }}
        />
      </div>

      {/* Filters */}
      <div style={{ padding: "8px 18px", display: "flex", gap: 6, overflowX: "auto", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        {categories.map(c => (
          <button key={c} onClick={() => setFilter(c)} style={{ padding: "4px 12px", borderRadius: 20, border: "none", cursor: "pointer", fontSize: 11, fontWeight: filter === c ? "bold" : "normal", background: filter === c ? "#FF6A00" : "rgba(0,0,0,0.06)", color: filter === c ? "#fff" : "#555", whiteSpace: "nowrap", fontFamily: "inherit" }}>{c}</button>
        ))}
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ marginLeft: "auto", padding: "4px 8px", borderRadius: 6, border: "1px solid rgba(0,0,0,0.1)", fontSize: 11, outline: "none", cursor: "pointer", background: "#fff", fontFamily: "inherit" }}>
          <option value="rating">Top Rated</option>
          <option value="price_asc">Price ↑</option>
          <option value="price_desc">Price ↓</option>
        </select>
      </div>

      {/* Product Grid */}
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 18px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {filtered.map(p => (
          <div key={p.id} onClick={() => setSelectedProduct(p)} style={{ background: "#fff", borderRadius: 10, padding: 12, cursor: "pointer", border: selectedProduct?.id === p.id ? "2px solid #FF6A00" : "2px solid transparent", boxShadow: "0 2px 8px rgba(0,0,0,0.07)", transition: "all 0.2s" }}>
            <div style={{ fontSize: 28, marginBottom: 6, textAlign: "center" }}>
              {p.category === "Headphones" ? "🎧" : p.category === "Earbuds" ? "🎵" : p.category === "Tablets" ? "📱" : p.category === "Drones" ? "🚁" : "📺"}
            </div>
            <div style={{ fontSize: 11, fontWeight: "bold", color: "#1a1a2e", marginBottom: 2, lineHeight: 1.3 }}>{p.name}</div>
            <div style={{ fontSize: 10, color: "#888", marginBottom: 6 }}>{p.category}</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: "bold", color: "#FF6A00", fontSize: 13 }}>${p.price}</div>
              <div style={{ fontSize: 10, color: "#FFB347" }}>{"★".repeat(Math.round(p.rating))} {p.rating}</div>
            </div>
            <div style={{ fontSize: 10, color: p.stock <= 3 ? "#e53e3e" : "#38a169", marginTop: 4 }}>
              {p.stock <= 3 ? `⚠ Only ${p.stock} left!` : `✓ In stock (${p.stock})`}
            </div>
          </div>
        ))}
      </div>

      {/* Product Detail Panel */}
      {selectedProduct && (
        <div style={{ borderTop: "1px solid rgba(0,0,0,0.08)", background: "#fafafa", padding: "12px 18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
            <div>
              <div style={{ fontWeight: "bold", fontSize: 13, color: "#1a1a2e" }}>{selectedProduct.name}</div>
              <div style={{ fontSize: 11, color: "#777", marginTop: 2 }}>{selectedProduct.desc}</div>
            </div>
            <button onClick={() => setSelectedProduct(null)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 16, color: "#999" }}>✕</button>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => { setCart([...cart, selectedProduct]); }} style={{ flex: 1, padding: "8px", background: "#FF6A00", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontWeight: "bold", fontSize: 12, fontFamily: "inherit" }}>+ Add to Cart</button>
            <button onClick={() => runAIAnalysis(selectedProduct)} style={{ flex: 1, padding: "8px", background: "#1a1a2e", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>
              {analyzing ? "Analyzing…" : "🤖 AI Price Analysis"}
            </button>
          </div>
          {analysisResult && analysisResult.product === selectedProduct.name && (
            <div style={{ marginTop: 8, padding: "10px 12px", background: "#fff", borderRadius: 8, border: "1px solid rgba(0,0,0,0.08)", fontSize: 11, lineHeight: 1.7 }}>
              <div style={{ fontWeight: "bold", marginBottom: 4, color: "#1a1a2e" }}>🤖 AI Market Analysis</div>
              <div>📊 Demand Score: <strong>{analysisResult.demandScore}%</strong></div>
              <div>🏷️ vs. Market: <strong>{analysisResult.competitorDiff > 0 ? "+" : ""}{analysisResult.competitorDiff}%</strong></div>
              <div style={{ marginTop: 4, color: "#555" }}>{analysisResult.recommendation}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ── Customer Service Agent ──
const CustomerServiceAgent = () => {
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hi there! 👋 I'm **TechBot**, your Electronics AI assistant.\n\nI can help with:\n• 🔍 Order tracking\n• 💬 Product Q&A\n• 🔄 Returns & refunds\n• 👨‍💼 Connect to human agent\n\nWhat can I help you with today?" }
  ]);
  const [input, setInput] = useState("");
  const [lang, setLang] = useState("en");
  const [loading, setLoading] = useState(false);
  const [escalated, setEscalated] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setLoading(true);

    await new Promise(r => setTimeout(r, 800 + Math.random() * 600));

    // Fix the typo in the getAIResponse function
    let response;
    try {
      const lower = userMsg.toLowerCase();
      const prodMatch = PRODUCTS.find(p =>
        lower.includes(p.name.toLowerCase().split(" ")[0].toLowerCase()) ||
        lower.includes(p.category.toLowerCase())
      );

      const orderMatch = userMsg.match(/ORD-\d+/i);
      if (orderMatch) {
        const order = ORDERS[orderMatch[0].toUpperCase()];
        if (order) {
          response = lang === "zh" ? `您好！订单 ${orderMatch[0]}：\n\n📦 **商品**: ${order.product}\n🚚 **状态**: ${order.status}\n📅 **预计到达**: ${order.eta}\n🏷️ **承运商**: ${order.carrier}` :
                     lang === "id" ? `Pesanan ${orderMatch[0]}:\n\n📦 **Produk**: ${order.product}\n🚚 **Status**: ${order.status}\n📅 **ETA**: ${order.eta}\n🏷️ **Kurir**: ${order.carrier}` :
                     `Order **${orderMatch[0]}** found!\n\n📦 **Product**: ${order.product}\n🚚 **Status**: ${order.status}\n📅 **ETA**: ${order.eta}\n🏷️ **Carrier**: ${order.carrier}\n🔢 **Tracking**: ${order.tracking}`;
        } else {
          response = `Sorry, I couldn't locate order ${orderMatch[0]}. Please verify the order number.`;
        }
      } else if (lower.includes("return") || lower.includes("refund") || lower.includes("退款")) {
        response = lang === "zh" ? "退货政策：\n\n✅ **30天无理由退货**\n✅ 商品保持原包装\n✅ 退款3-5个工作日\n\n请提供订单号开始退货。" :
                   lang === "id" ? "Kebijakan pengembalian:\n\n✅ **30 hari pengembalian**\n✅ Kemasan asli\n✅ Refund 3-5 hari kerja" :
                   "Return policy:\n\n✅ **30-day free returns**\n✅ Original packaging required\n✅ Refunds in 3–5 business days\n\nShare your order number to start.";
      } else if (lower.includes("human") || lower.includes("agent") || lower.includes("人工") || lower.includes("manusia")) {
        setEscalated(true);
        response = "⚠️ **Escalating to human agent...**\n\nA specialist will join in ~2 minutes.\n**Ticket**: TKT-98234\n\n*Full conversation context transferred ✓*";
      } else if (prodMatch && (lower.includes(prodMatch.category.toLowerCase()) || lower.includes(prodMatch.name.toLowerCase().split(" ")[0]))) {
        response = lang === "zh" ? `关于 **${prodMatch.name}**：\n\n${prodMatch.desc}\n\n💰 价格: $${prodMatch.price}\n⭐ 评分: ${prodMatch.rating}/5\n📦 库存: ${prodMatch.stock} 件` :
                   lang === "id" ? `**${prodMatch.name}**:\n\n${prodMatch.desc}\n\n💰 Harga: $${prodMatch.price}\n⭐ Rating: ${prodMatch.rating}/5` :
                   `About **${prodMatch.name}**:\n\n${prodMatch.desc}\n\n💰 Price: $${prodMatch.price}\n⭐ Rating: ${prodMatch.rating}/5\n📦 Stock: ${prodMatch.stock} units`;
      } else if (lower.includes("hello") || lower.includes("hi") || lower.includes("你好") || lower.includes("halo")) {
        response = lang === "zh" ? "你好！👋 请问有什么需要帮助的？您可以查询订单、了解产品或申请退货。" :
                   lang === "id" ? "Halo! 👋 Ada yang bisa saya bantu? Lacak pesanan, pertanyaan produk, atau pengembalian." :
                   "Hello! 👋 How can I help? Try:\n• Order number (e.g., **ORD-28471**)\n• Product name\n• Type **return** for return policy";
      } else {
        response = lang === "zh" ? "感谢您的提问！请告诉我订单号或产品名称，或输入\"人工\"转接客服。" :
                   lang === "id" ? "Terima kasih! Bisa berikan nomor pesanan atau nama produk? Atau ketik 'manusia' untuk agen." :
                   "Thanks! Could you share:\n• An order number (e.g., **ORD-28471**)\n• A product question\n• Or type **human** to reach a live agent";
      }
    } catch(e) {
      response = "I'm here to help! Try asking about an order number like ORD-28471, or a product like Sony headphones.";
    }

    setMessages(prev => [...prev, { role: "bot", text: response }]);
    setLoading(false);
  };

  const renderText = (text) => {
    return text.split("\n").map((line, i) => {
      const parts = line.split(/\*\*(.*?)\*\*/g);
      return <div key={i} style={{ minHeight: "1em" }}>{parts.map((p, j) => j % 2 === 1 ? <strong key={j}>{p}</strong> : p)}</div>;
    });
  };

  const quickReplies = lang === "zh"
    ? ["查询订单 ORD-28471", "退货政策", "推荐耳机", "转人工客服"]
    : lang === "id"
    ? ["Lacak ORD-28471", "Kebijakan retur", "Rekomendasi headphone", "Hubungi agen"]
    : ["Track ORD-28471", "Return policy", "Best headphones?", "Talk to human"];

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ padding: "12px 16px", background: "#1a1a2e", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #00C9FF, #0075ff)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🤖</div>
          <div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, color: "#fff", fontSize: 14 }}>TechBot CS Agent</div>
            <div style={{ fontSize: 10, color: "#00C9FF", display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: escalated ? "#FFD700" : "#00C9FF", display: "inline-block" }} />
              {escalated ? "Connecting to specialist..." : "Online • Powered by Qwen"}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {["en", "zh", "id"].map(l => (
            <button key={l} onClick={() => setLang(l)} style={{ padding: "3px 8px", borderRadius: 4, border: "none", cursor: "pointer", fontSize: 10, background: lang === l ? "#00C9FF" : "rgba(255,255,255,0.1)", color: lang === l ? "#1a1a2e" : "#aaa", fontWeight: lang === l ? "bold" : "normal", fontFamily: "inherit" }}>
              {l === "en" ? "EN" : l === "zh" ? "中文" : "ID"}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "14px 14px", background: "#f0f4f8", display: "flex", flexDirection: "column", gap: 10 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{
              maxWidth: "82%", padding: "9px 13px", borderRadius: m.role === "user" ? "16px 4px 16px 16px" : "4px 16px 16px 16px",
              background: m.role === "user" ? "#1a1a2e" : "#fff",
              color: m.role === "user" ? "#fff" : "#1a1a2e",
              fontSize: 12, lineHeight: 1.65,
              boxShadow: "0 1px 4px rgba(0,0,0,0.08)"
            }}>
              {renderText(m.text)}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div style={{ background: "#fff", borderRadius: "4px 16px 16px 16px", padding: "10px 14px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
              <span style={{ display: "flex", gap: 4 }}>
                {[0,1,2].map(j => <span key={j} style={{ width: 6, height: 6, borderRadius: "50%", background: "#00C9FF", display: "inline-block", animation: `bounce 1s ${j * 0.2}s infinite` }} />)}
              </span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick Replies */}
      <div style={{ padding: "8px 12px", background: "#f0f4f8", display: "flex", gap: 6, overflowX: "auto", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
        {quickReplies.map((q, i) => (
          <button key={i} onClick={() => { setInput(q); }} style={{ padding: "5px 11px", borderRadius: 16, border: "1px solid #1a1a2e", background: "transparent", cursor: "pointer", fontSize: 10, color: "#1a1a2e", whiteSpace: "nowrap", fontFamily: "inherit" }}>{q}</button>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding: "10px 12px", background: "#fff", borderTop: "1px solid rgba(0,0,0,0.06)", display: "flex", gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
          placeholder={lang === "zh" ? "输入您的问题…" : lang === "id" ? "Ketik pesan…" : "Type your message…"}
          style={{ flex: 1, padding: "9px 13px", borderRadius: 20, border: "1px solid rgba(0,0,0,0.12)", fontSize: 13, outline: "none", fontFamily: "inherit" }}
        />
        <button onClick={sendMessage} style={{ width: 38, height: 38, borderRadius: "50%", background: "#1a1a2e", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>➤</button>
      </div>

      <style>{`
        @keyframes bounce { 0%, 80%, 100% { transform: translateY(0); } 40% { transform: translateY(-5px); } }
      `}</style>
    </div>
  );
};

// ── Main App ──
export default function App() {
  const [tab, setTab] = useState("cs");

  return (
    <div style={{ width: "100%", height: "100vh", display: "flex", flexDirection: "column", background: "#f5f5f5", fontFamily: "'DM Mono', monospace" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@700;800&display=swap'); * { box-sizing: border-box; }`}</style>

      {/* Top bar */}
      <div style={{ background: "#1a1a2e", padding: "10px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, color: "#fff", fontSize: 15, letterSpacing: "-0.3px" }}>
          <span style={{ color: "#FF6A00" }}>⚡</span> ElectroAI — Alibaba Cloud Workshop Demo
        </div>
        <div style={{ fontSize: 10, color: "#555", letterSpacing: "0.1em" }}>Qwen LLM · DashScope · PAI</div>
      </div>

      {/* Tab Nav */}
      <div style={{ display: "flex", background: "#fff", borderBottom: "2px solid rgba(0,0,0,0.06)" }}>
        {[
          { key: "cs", label: "🤖 Customer Service Agent", color: "#00C9FF" },
          { key: "sales", label: "🛒 E-Commerce Sales Agent", color: "#FF6A00" }
        ].map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            flex: 1, padding: "12px 16px", border: "none", background: tab === t.key ? "#fff" : "rgba(0,0,0,0.02)",
            borderBottom: tab === t.key ? `3px solid ${t.color}` : "3px solid transparent",
            cursor: "pointer", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 12,
            color: tab === t.key ? "#1a1a2e" : "#999", letterSpacing: "0.02em",
          }}>{t.label}</button>
        ))}
      </div>

      {/* Agent Panel */}
      <div style={{ flex: 1, overflow: "hidden" }}>
        {tab === "cs" ? <CustomerServiceAgent /> : <SalesAgent />}
      </div>
    </div>
  );
}
