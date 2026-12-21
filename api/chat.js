const KNOWLEDGE = {
  founder: "ITZKEYDE was founded by Naeem Zulfiqar Ali, an author, philosophical thinker, and technology entrepreneur. The central idea is: “Break the Self. Redefine Everything.” Explore https://itzkeyde.vercel.app/.",
  ecosystem: "ITZKEYDE is a creative and technology universe with six distinct ventures: Breaking the Self (https://breaking-the-self.vercel.app/), THE DOT Mystery (https://thedotmystery.vercel.app/), THE DOT Search (https://thedotsearch.vercel.app/), HIKEYDE (https://hikeyde.vercel.app/), Neural Wire (https://nwire.vercel.app/), and ITZKEYDE DIGITAL (https://naeemzulfiqar.vercel.app/).",
  books: "Breaking the Self is a seven-volume philosophical and psychological series. Volume I is “The Construct” and Volume II is “The Prison Within”. Explore https://breaking-the-self.vercel.app/.",
  dot: "THE DOT Mystery explores consciousness, the observer, awareness, and philosophical research: https://thedotmystery.vercel.app/. THE DOT Search is a separate search and research venture: https://thedotsearch.vercel.app/.",
  digital: "ITZKEYDE DIGITAL offers web design and digital solutions. Visit https://naeemzulfiqar.vercel.app/ to explore the website and services.",
  community: "HIKEYDE is the community and social networking venture within ITZKEYDE. Visit https://hikeyde.vercel.app/.",
  neural: "Neural Wire covers AI, technology, and science. Visit https://nwire.vercel.app/.",
  contact: "For web design and digital enquiries, visit https://naeemzulfiqar.vercel.app/ and use the contact details published there. Explore the main hub at https://itzkeyde.vercel.app/."
};

function answerFor(message) {
  const q = String(message || "").toLowerCase();
  if (/^(hi|hello|hey|salam|assalam|good morning|good evening)[!. ]*$/.test(q)) return "Hello! 👋 Welcome to ITZKEYDE. I can help you explore the founder, ventures, books, philosophy, technology, and digital services. What would you like to discover?";
  if (/founder|who (made|created|started)|naeem|owner/.test(q)) return KNOWLEDGE.founder;
  if (/all ventures|ventures|universe|projects|what is itzkeyde|about itzkeyde/.test(q)) return KNOWLEDGE.ecosystem;
  if (/book|breaking the self|construct|prison within|volume|author/.test(q)) return KNOWLEDGE.books;
  if (/dot mystery|consciousness|observer|dot search|search engine/.test(q)) return KNOWLEDGE.dot;
  if (/web design|website|digital service|digital solution|itzkeyde digital|price|pricing|hire|work with/.test(q)) return KNOWLEDGE.digital;
  if (/hikeyde|community|social network/.test(q)) return KNOWLEDGE.community;
  if (/neural wire|technology|science|artificial intelligence|\bai\b/.test(q)) return KNOWLEDGE.neural;
  if (/contact|email|phone|reach/.test(q)) return KNOWLEDGE.contact;
  if (/help|what can you do|options/.test(q)) return "I can guide you around ITZKEYDE: the founder and vision, all six ventures, the Breaking the Self book series, THE DOT projects, HIKEYDE, Neural Wire, and web design services. Ask about any of these, or say “show all ventures”.";
  return "Thanks for your question! I’m the free ITZKEYDE website assistant. I can answer questions about Naeem Zulfiqar Ali, ITZKEYDE and its six ventures, the Breaking the Self books, philosophy and research, technology, community, and web design services. Try asking about one of those topics, or visit https://itzkeyde.vercel.app/.";
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  const incoming = Array.isArray(req.body && req.body.messages) ? req.body.messages : [];
  const lastUserMessage = incoming.slice(-12).reverse().find(m => m && m.role === "user" && typeof m.content === "string");
  if (!lastUserMessage || !lastUserMessage.content.trim()) return res.status(400).json({ error: "Please enter a message." });
  return res.status(200).json({ reply: answerFor(lastUserMessage.content.slice(0, 4000)) });
};
