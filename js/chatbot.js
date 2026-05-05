/* =============================================
   AKSHAR TECH — LLM-Style Smart Chatbot Engine
   ============================================= */

(function() {
  const toggle = document.getElementById('chatbotToggle');
  const win = document.getElementById('chatbotWindow');
  const close = document.getElementById('chatbotClose');
  const input = document.getElementById('chatInput');
  const send = document.getElementById('chatSend');
  const msgs = document.getElementById('chatMessages');
  if (!toggle || !win) return;

  // Toggle & Close
  toggle.onclick = () => win.classList.toggle('active');
  if (close) close.onclick = () => win.classList.remove('active');

  // Conversation memory
  const history = [];
  let lastTopic = null;

  // ── KNOWLEDGE GRAPH ──
  const K = {
    company: {
      name: "Akshar Tech",
      founded: 2021,
      location: "San Francisco, CA",
      teamSize: "20+",
      projects: "150+",
      clients: "50+",
      satisfaction: "98%",
      experience: "5 years",
      founders: [
        { name: "Yogi Patel", role: "Founder & CEO", desc: "Visionary leader with 10+ years in tech" },
        { name: "Yagna Patel", role: "Founder & CTO", desc: "Full-stack architect, scalable & secure solutions" }
      ],
      mission: "To empower businesses with innovative, high-quality digital solutions that drive measurable growth",
      vision: "To become the most trusted digital partner for ambitious brands worldwide",
      values: ["Innovation First", "Client Partnership", "Quality Obsessed"],
      timeline: [
        { year: 2021, event: "Founded with 3 developers" },
        { year: 2022, event: "First enterprise client, grew to 10 people" },
        { year: 2023, event: "100+ projects, 98% satisfaction, second office" },
        { year: 2024, event: "Top agency award, 20+ team, international markets" },
        { year: 2025, event: "AI-powered solutions, pushing boundaries" }
      ],
      strengths: ["150+ projects", "Modern tech stack", "24/7 support", "Transparent pricing", "Agile process", "SEO built-in"]
    },
    services: [
      { name: "Web Development", icon: "💻", features: ["Custom responsive websites", "PWAs", "API development", "CMS (WordPress, Headless)", "Performance optimization", "Cross-browser compatibility"] },
      { name: "UI/UX Design", icon: "🎨", features: ["User research & personas", "Wireframing & prototyping", "Visual design & branding", "Design systems", "Usability testing", "WCAG accessibility"] },
      { name: "E-commerce", icon: "🛒", features: ["Shopify & WooCommerce", "Custom platforms", "Payment gateways", "Inventory management", "Conversion optimization", "Multi-currency support"] },
      { name: "SEO & Performance", icon: "📈", features: ["Technical audits", "On-page & off-page SEO", "Keyword research", "Core Web Vitals", "Local SEO & Google Business", "Analytics & reporting"] }
    ],
    portfolio: [
      { name: "ShopFlow Platform", type: "E-commerce", tech: "Next.js, Shopify, Tailwind" },
      { name: "DataViz Dashboard", type: "Web App", tech: "React, Node.js, D3.js" },
      { name: "FinanceHub App", type: "UI/UX Design", tech: "Figma, Prototyping" },
      { name: "NexGen Corporate", type: "Web Development", tech: "Gatsby, Contentful" },
      { name: "Lumiere Boutique", type: "E-commerce", tech: "WordPress, WooCommerce" },
      { name: "PropView Portal", type: "UX Design", tech: "UX Research, Figma" }
    ],
    careers: [
      { title: "Senior Frontend Developer", type: "Full-Time", mode: "Remote", skills: "React, Next.js, Tailwind CSS", dept: "Engineering" },
      { title: "UI/UX Designer", type: "Full-Time", mode: "Hybrid (San Francisco)", skills: "Figma, Prototyping, User Research", dept: "Design" },
      { title: "Backend Engineer", type: "Full-Time", mode: "Remote", skills: "Node.js, PostgreSQL, AWS", dept: "Engineering" },
      { title: "Digital Marketing Specialist", type: "Part-Time", mode: "Remote", skills: "SEO, Content Strategy, Analytics", dept: "Marketing" }
    ],
    benefits: ["Flexible remote work", "Competitive salary & equity", "Health coverage", "Learning & development budget", "Inclusive culture"],
    contact: { email: "hello@akshartech.com", support: "support@akshartech.com", phone: "+1 (555) 123-4567", hours: "Mon-Fri, 9am-6pm PST", address: "123 Innovation Drive, San Francisco, CA 94105" },
    blog: [
      { title: "10 Tips to Improve Core Web Vitals", author: "Yogi Patel", category: "Development" },
      { title: "UI Design Trends to Watch in 2026", author: "Yagna Patel", category: "Design" },
      { title: "Maximizing E-commerce Conversion Rates", author: "Yogi Patel", category: "E-commerce" },
      { title: "Choosing the Right Framework: React vs Vue", author: "Yagna Patel", category: "Development" },
      { title: "The Importance of Web Accessibility", author: "Team", category: "Design" }
    ],
    techStack: ["React", "Next.js", "Gatsby", "Node.js", "Express", "Shopify", "WooCommerce", "WordPress", "Contentful", "Figma", "Tailwind CSS", "D3.js", "PostgreSQL", "AWS"],
    process: ["Research — Understand goals & audience", "Design — Wireframes, prototypes & visuals", "Build — Agile development with updates", "Launch — Testing, deployment & support"],
    timelines: { "Landing page": "1-2 weeks", "Full website": "4-8 weeks", "E-commerce store": "6-12 weeks", "Complex web app": "8-16+ weeks" },
    pages: ["Home", "About", "Services", "Portfolio", "Blog", "Careers", "Contact"]
  };

  // ── INTENT DETECTION (NLP-like) ──
  const intents = [
    { id: "greet", patterns: [/^(hi|hello|hey|hola|sup|yo|howdy|greetings)/i, /good (morning|evening|afternoon|day)/i] },
    { id: "farewell", patterns: [/^(bye|goodbye|see you|later|take care|that'?s all|done|exit)/i] },
    { id: "thanks", patterns: [/thank|thanks|thx|appreciate/i] },
    { id: "compliment", patterns: [/great|awesome|amazing|love it|nice|beautiful|cool|good job|well done|excellent|fantastic|wonderful/i] },
    { id: "about", patterns: [/about|who are you|company|akshar|tell me about|what is/i] },
    { id: "founders", patterns: [/founder|ceo|cto|owner|leadership|yogi|yagna|who (started|created|founded|runs)/i] },
    { id: "team", patterns: [/team|people|employee|staff|how many people|team size|members/i] },
    { id: "mission", patterns: [/mission|vision|values|purpose|what drives|believe/i] },
    { id: "history", patterns: [/history|timeline|journey|when (founded|started)|origin|story/i] },
    { id: "whyus", patterns: [/why choose|why akshar|different|advantage|unique|better|stand out/i] },
    { id: "services_all", patterns: [/services?|what (do you|can you) (do|offer)|help with|solutions/i] },
    { id: "webdev", patterns: [/web dev|website|build a (website|site|web)|web app|custom (website|site)|responsive/i] },
    { id: "design", patterns: [/\b(ui|ux)\b|design|user (interface|experience)|figma|prototype|wireframe|branding/i] },
    { id: "ecommerce", patterns: [/e-?commerce|online store|shop(ify)?|woo ?commerce|store|sell online|payment/i] },
    { id: "seo", patterns: [/\bseo\b|search engine|ranking|google|traffic|optimi[sz]/i] },
    { id: "portfolio", patterns: [/portfolio|projects?|work|case stud|examples?|showcase|built/i] },
    { id: "specific_project", patterns: [/shopflow|dataviz|financehub|nexgen|lumiere|propview/i] },
    { id: "tech", patterns: [/react|next\.?js|node|gatsby|wordpress|tailwind|tech(nology|stack)|framework|tools|language/i] },
    { id: "pricing", patterns: [/pric|cost|how much|quot|budget|estimat|rate|charge|fee|afford|pay|invest/i] },
    { id: "consultation", patterns: [/free|consultation|free call|meeting|book|schedule|demo/i] },
    { id: "process", patterns: [/process|how (do )?you work|steps|methodology|workflow|approach|stage/i] },
    { id: "timeline", patterns: [/timeline|how long|duration|deadline|turnaround|time to (build|make|develop)|delivery/i] },
    { id: "careers_all", patterns: [/careers?|jobs?|hir(e|ing)|position|opening|vacanc|work (at|for|with)|join|apply/i] },
    { id: "frontend_job", patterns: [/frontend (dev|job|position|role)|react (job|position)/i] },
    { id: "backend_job", patterns: [/backend (dev|job|eng|position)|node\.?js (job|position)|server/i] },
    { id: "designer_job", patterns: [/(ui|ux|design) (job|position|role)|figma (job|position)/i] },
    { id: "marketing_job", patterns: [/market(ing)? (job|position|role)|seo (job|position)|content (job|position)/i] },
    { id: "benefits", patterns: [/benefits?|perks?|salary|compensation|remote work|work from home|culture|equity/i] },
    { id: "howapply", patterns: [/how (to|do i) apply|resume|cv|application|submit|upload/i] },
    { id: "contact", patterns: [/contact|reach|get in touch|talk to|speak|connect|message us/i] },
    { id: "email", patterns: [/\bemail|mail\b/i] },
    { id: "phone", patterns: [/phone|call|number|dial/i] },
    { id: "address", patterns: [/address|office|location|where|visit|direction|map|find you/i] },
    { id: "hours", patterns: [/hours|working hours|business hours|open|when (are you|do you)/i] },
    { id: "blog", patterns: [/blog|articles?|read|posts?|news|insights|learn/i] },
    { id: "support", patterns: [/support|maintenance|help|issue|bug|fix|problem|update|existing client/i] },
    { id: "newsletter", patterns: [/newsletter|subscribe|updates?|signup|mailing list/i] },
    { id: "social", patterns: [/social|twitter|linkedin|instagram|facebook|follow/i] },
    { id: "stats", patterns: [/stats|numbers|how many (projects|clients)|experience|satisfaction|track record/i] },
    { id: "navigation", patterns: [/pages?|navigat|sitemap|menu|sections|what('s| is) on/i] },
    { id: "darkmode", patterns: [/dark mode|theme|light mode|night mode|appearance|toggle/i] },
  ];

  function detectIntent(text) {
    const t = text.toLowerCase().trim();
    let matches = [];
    for (const intent of intents) {
      for (const p of intent.patterns) {
        if (p.test(t)) { matches.push(intent.id); break; }
      }
    }
    return matches.length > 0 ? matches : ["unknown"];
  }

  // ── DYNAMIC RESPONSE GENERATOR ──
  function vary(options) { return options[Math.floor(Math.random() * options.length)]; }

  function generateResponse(intentIds, userText) {
    const id = intentIds[0];
    lastTopic = id;

    switch (id) {
      case "greet": {
        const greets = [
          `Hey there! 👋 Welcome to Akshar Tech. I'm your virtual assistant — I know everything about our services, portfolio, careers, and more. What can I help you with?`,
          `Hello! 😊 Great to have you here. I can answer questions about anything on our website — services, pricing, careers, our team, you name it. What's on your mind?`,
          `Hi! 👋 I'm the Akshar Tech AI assistant. Ask me about our web development services, portfolio projects, job openings, or anything else about our agency!`
        ];
        return vary(greets);
      }

      case "farewell":
        return vary([
          `Thanks for chatting with us! 😊 If you ever need anything, just come back. Have an amazing day! 🚀`,
          `Goodbye! 👋 It was great talking to you. Don't hesitate to reach out anytime at hello@akshartech.com. Take care!`,
          `See you later! 😊 Remember, you can always visit our Contact page if you need to get in touch. Bye! ✨`
        ]);

      case "thanks":
        return vary([
          `You're welcome! 😊 Is there anything else about Akshar Tech I can help you with?`,
          `Happy to help! If you have more questions about our services, portfolio, or careers — just ask! 🚀`,
          `Anytime! 😊 Feel free to explore our website or ask me anything else.`
        ]);

      case "compliment":
        return vary([
          `Thank you so much! 🎉 We pour our heart into everything we do. Would you like to explore working with us?`,
          `That means a lot! 😊 Our team of ${K.company.teamSize} works hard to deliver excellence. Anything I can help you with?`,
          `You're too kind! ✨ We've delivered ${K.company.projects} projects and counting. Want to be next?`
        ]);

      case "about":
        return `${K.company.name} is a modern digital agency founded in ${K.company.founded} in ${K.company.location}. We're a team of ${K.company.teamSize} passionate professionals who've delivered ${K.company.projects} projects with a ${K.company.satisfaction} client satisfaction rate across ${K.company.experience}. We specialize in web development, UI/UX design, e-commerce, and SEO. Want to know more about our team, mission, or services?`;

      case "founders": {
        const f = K.company.founders;
        return `${K.company.name} was co-founded by:\n\n👤 ${f[0].name} — ${f[0].role}\n${f[0].desc}\n\n👤 ${f[1].name} — ${f[1].role}\n${f[1].desc}\n\nTogether, they lead our team of ${K.company.teamSize} to deliver exceptional digital experiences. Would you like to know about our values or culture?`;
      }

      case "team":
        return `We have a talented team of ${K.company.teamSize} professionals including developers, designers, strategists, and marketers. Our leadership team includes ${K.company.founders.map(f => `${f.name} (${f.role})`).join(' and ')}. We're always growing — check our Careers page for open positions! Want to know about specific roles we're hiring for?`;

      case "mission":
        return `Here's what drives us at ${K.company.name}:\n\n🎯 Mission: ${K.company.mission}\n\n🔭 Vision: ${K.company.vision}\n\n💡 Our Core Values:\n${K.company.values.map((v, i) => `${i + 1}. ${v}`).join('\n')}\n\nThese principles guide every project we deliver. Would you like to see our track record?`;

      case "history":
        return `📅 The Akshar Tech Journey:\n\n${K.company.timeline.map(t => `• ${t.year} — ${t.event}`).join('\n')}\n\nFrom 3 developers to ${K.company.teamSize} team members and ${K.company.projects} projects — it's been an incredible ride! Want to learn about our services or team?`;

      case "whyus":
        return `Here's why ${K.company.clients} clients trust us:\n\n${K.company.strengths.map(s => `✓ ${s}`).join('\n')}\n\nWith a ${K.company.satisfaction} satisfaction rate, we deliver results that speak for themselves. Want a free consultation to discuss your project?`;

      case "services_all":
        return `We offer ${K.services.length} core services:\n\n${K.services.map(s => `${s.icon} ${s.name}`).join('\n')}\n\nEach service is tailored to your specific business goals. Which one would you like to learn more about? Or I can tell you about all of them!`;

      case "webdev": {
        const s = K.services[0];
        return `${s.icon} ${s.name}:\n\nWe build fast, scalable, and secure websites using modern technologies. Our capabilities include:\n\n${s.features.map(f => `• ${f}`).join('\n')}\n\nFrom landing pages to complex web apps — we've got you covered. Ready to start your project? Visit our Contact page!`;
      }

      case "design": {
        const s = K.services[1];
        return `${s.icon} ${s.name}:\n\nBeautiful interfaces grounded in user research and data. We create experiences users love:\n\n${s.features.map(f => `• ${f}`).join('\n')}\n\nWant a design quote? Head to our Contact page or ask me about pricing!`;
      }

      case "ecommerce": {
        const s = K.services[2];
        return `${s.icon} ${s.name}:\n\nPowerful online stores designed to maximize your sales:\n\n${s.features.map(f => `• ${f}`).join('\n')}\n\nWhether it's Shopify, WooCommerce, or a custom build — we'll create the perfect store for your brand. Interested?`;
      }

      case "seo": {
        const s = K.services[3];
        return `${s.icon} ${s.name}:\n\nGet found online with data-driven strategies:\n\n${s.features.map(f => `• ${f}`).join('\n')}\n\nWe optimize every project for search engines from day one. Want to boost your rankings? Let's talk!`;
      }

      case "portfolio":
        return `Here are our recent projects:\n\n${K.portfolio.map(p => `🔹 ${p.name} — ${p.type} (${p.tech})`).join('\n')}\n\nEach project showcases our commitment to quality and innovation. Visit our Portfolio page for the full showcase! Want details on any specific project?`;

      case "specific_project": {
        const t = userText.toLowerCase();
        const proj = K.portfolio.find(p => t.includes(p.name.toLowerCase().split(' ')[0].toLowerCase()));
        if (proj) return `🔹 ${proj.name}:\n• Type: ${proj.type}\n• Technologies: ${proj.tech}\n\nThis project demonstrates our expertise in ${proj.type.toLowerCase()}. Want to see more projects or start yours?`;
        return `We have ${K.portfolio.length} showcase projects. Which one interests you? ${K.portfolio.map(p => p.name).join(', ')}`;
      }

      case "tech":
        return `We work with a modern, cutting-edge tech stack:\n\n🖥️ Frontend: React, Next.js, Gatsby, Tailwind CSS\n⚙️ Backend: Node.js, Express, PostgreSQL\n🛒 E-commerce: Shopify, WooCommerce\n🎨 Design: Figma\n📝 CMS: WordPress, Contentful\n☁️ Cloud: AWS\n📊 Data: D3.js\n\nWe choose the best tools for each project. Have a specific stack in mind? Let us know!`;

      case "pricing":
        return `Great question! Our pricing is transparent and depends on your project's scope:\n\n${Object.entries(K.timelines).map(([k, v]) => `• ${k}: varies (timeline: ${v})`).join('\n')}\n\nWe don't believe in hidden fees — you get clear milestones and deliverables. For a personalized quote, email ${K.contact.email} or fill out our contact form. Would you like to book a free consultation?`;

      case "consultation":
        return `Absolutely! We offer free consultations where we:\n\n1️⃣ Discuss your project goals\n2️⃣ Recommend the right approach\n3️⃣ Provide a custom quote & timeline\n\n📧 Email: ${K.contact.email}\n📞 Call: ${K.contact.phone}\n📬 Or fill out the form on our Contact page\n\nNo commitment required — let's just chat about your idea!`;

      case "process":
        return `Our proven 4-stage process ensures quality results:\n\n${K.process.map((s, i) => `${['1️⃣', '2️⃣', '3️⃣', '4️⃣'][i]} ${s}`).join('\n')}\n\nWe use agile methodology with regular check-ins, so you're always in the loop. Interested in starting a project with us?`;

      case "timeline":
        return `Project timelines depend on complexity:\n\n${Object.entries(K.timelines).map(([k, v]) => `⏱️ ${k}: ${v}`).join('\n')}\n\nWe'll provide a detailed timeline during our free consultation. Every project gets dedicated attention to meet deadlines. Shall I help you get started?`;

      case "careers_all":
        return `We're hiring! Here are our open positions:\n\n${K.careers.map(j => `💼 ${j.title}\n   ${j.type} • ${j.mode} • ${j.dept}\n   Skills: ${j.skills}`).join('\n\n')}\n\nVisit our Careers page to apply! Want details on a specific role or our benefits?`;

      case "frontend_job": { const j = K.careers[0]; return `👨‍💻 ${j.title}:\n• Type: ${j.type}, ${j.mode}\n• Department: ${j.dept}\n• Required Skills: ${j.skills}\n\nApply on our Careers page by clicking 'Apply Now'. Want to know about our benefits?`; }
      case "backend_job": { const j = K.careers[2]; return `⚙️ ${j.title}:\n• Type: ${j.type}, ${j.mode}\n• Department: ${j.dept}\n• Required Skills: ${j.skills}\n\nApply on our Careers page! Interested in our culture and benefits?`; }
      case "designer_job": { const j = K.careers[1]; return `🎨 ${j.title}:\n• Type: ${j.type}, ${j.mode}\n• Department: ${j.dept}\n• Required Skills: ${j.skills}\n\nApply on our Careers page! Want to hear about what makes working here great?`; }
      case "marketing_job": { const j = K.careers[3]; return `📣 ${j.title}:\n• Type: ${j.type}, ${j.mode}\n• Department: ${j.dept}\n• Required Skills: ${j.skills}\n\nApply on our Careers page! Any questions about the role?`; }

      case "benefits":
        return `At Akshar Tech, we take care of our people:\n\n${K.benefits.map(b => `✓ ${b}`).join('\n')}\n\nWe believe that happy teams build amazing products. Ready to join us? Check our open positions on the Careers page!`;

      case "howapply":
        return `Here's how to apply:\n\n1. Visit our Careers page\n2. Find a role that excites you\n3. Click 'Apply Now'\n4. Fill in your name, email & phone\n5. Upload your resume (PDF/DOC)\n6. Add an optional cover letter\n7. Hit submit!\n\nWe review every application carefully. Good luck! 🍀`;

      case "contact":
        return `Here's how to reach us:\n\n📧 Email: ${K.contact.email}\n📧 Support: ${K.contact.support}\n📞 Phone: ${K.contact.phone}\n🕐 Hours: ${K.contact.hours}\n📍 Office: ${K.contact.address}\n\nOr fill out the form on our Contact page — we respond within 24 hours! What would you like to discuss?`;

      case "email": return `📧 You can email us at:\n• ${K.contact.email} (General inquiries)\n• ${K.contact.support} (Support)\n\nWe typically respond within 24 hours!`;
      case "phone": return `📞 Call us at ${K.contact.phone}\nAvailable ${K.contact.hours}. We're always happy to chat!`;
      case "address": return `📍 Our office:\n${K.contact.address}\n\nYou can find directions on our Contact page map. We'd love to meet you in person!`;
      case "hours": return `🕐 Business hours: ${K.contact.hours}\nCall us during these hours, or email anytime — we respond within 24 hours!`;

      case "blog":
        return `📝 Our latest blog posts:\n\n${K.blog.map(b => `• "${b.title}"\n  by ${b.author} — ${b.category}`).join('\n\n')}\n\nVisit our Blog page to read them all! We cover web development, design trends, e-commerce, and more.`;

      case "support": return `We offer 24/7 dedicated support! 🛡️\n\n• Existing client? Email ${K.contact.support}\n• Call: ${K.contact.phone}\n• Or fill out our Contact form\n\nWe'll get back to you as quickly as possible. How can we help?`;
      case "newsletter": return `Subscribe to our newsletter at the bottom of our homepage! 📬 Get the latest on projects, blog posts, and industry insights delivered to your inbox.`;
      case "social": return `Follow us on social media! You'll find our links in the footer of every page — we're active on Twitter (X), LinkedIn, and Instagram. Stay connected! 🌐`;
      case "stats": return `Our track record speaks for itself:\n\n🚀 ${K.company.projects} Projects Delivered\n😊 ${K.company.clients} Happy Clients\n📅 ${K.company.experience}\n⭐ ${K.company.satisfaction} Satisfaction Rate\n👥 ${K.company.teamSize} Team Members\n\nWant to be our next success story?`;
      case "navigation": return `Our website pages:\n\n${K.pages.map(p => `• ${p}`).join('\n')}\n\nEach page is designed to give you the information you need. Which section interests you?`;
      case "darkmode": return `You can toggle between Light and Dark mode using the 🌙/☀️ button in the top-right of the navigation bar. Your preference is saved automatically! Try it out!`;

      default:
        return vary([
          `I appreciate your question! I'm specifically trained on everything about Akshar Tech — our services, portfolio, careers, team, pricing, and contact info. Could you try asking about one of those? 😊`,
          `That's an interesting one! While I focus on Akshar Tech topics, I can help with info about our ${K.services.length} services, ${K.portfolio.length} projects, ${K.careers.length} open positions, and more. What would you like to know?`,
          `I'd love to help! I specialize in Akshar Tech information. Try asking me about our services, portfolio, pricing, careers, or team — I have detailed answers for all of these! 🚀`
        ]);
    }
  }

  // ── TYPING ANIMATION ──
  function addMsg(text, sender) {
    const el = document.createElement('div');
    el.className = `chat-msg ${sender}`;
    if (sender === 'bot') {
      el.textContent = '';
      msgs.appendChild(el);
      msgs.scrollTop = msgs.scrollHeight;
      // Typewriter effect
      let i = 0;
      const speed = 12;
      function type() {
        if (i < text.length) {
          el.textContent += text.charAt(i);
          i++;
          msgs.scrollTop = msgs.scrollHeight;
          setTimeout(type, speed);
        }
      }
      type();
    } else {
      el.textContent = text;
      msgs.appendChild(el);
      msgs.scrollTop = msgs.scrollHeight;
    }
  }

  // ── SEND ──
  function handleSend() {
    const text = input.value.trim();
    if (!text) return;
    addMsg(text, 'user');
    input.value = '';
    history.push({ role: 'user', text });

    // Typing indicator
    const dot = document.createElement('div');
    dot.className = 'chat-msg bot typing-indicator';
    dot.innerHTML = '<span>●</span><span>●</span><span>●</span>';
    dot.style.cssText = 'opacity:0.5;animation:pulse 1s infinite;';
    msgs.appendChild(dot);
    msgs.scrollTop = msgs.scrollHeight;

    const delay = 400 + Math.random() * 600;
    setTimeout(() => {
      dot.remove();
      const intentIds = detectIntent(text);
      const response = generateResponse(intentIds, text);
      addMsg(response, 'bot');
      history.push({ role: 'bot', text: response });
    }, delay);
  }

  if (send) send.addEventListener('click', handleSend);
  if (input) input.addEventListener('keypress', e => { if (e.key === 'Enter') handleSend(); });
})();
