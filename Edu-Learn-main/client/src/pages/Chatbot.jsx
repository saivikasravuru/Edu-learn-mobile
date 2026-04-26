import React, { useState, useRef, useEffect } from 'react';
import BottomNav from '../components/BottomNav';
import './Chatbot.css';

const qaData = [
  // HTML
  { q: ['what is html', 'html meaning', 'define html'], a: 'HTML (HyperText Markup Language) is the standard language for creating web pages. It uses tags like <div>, <p>, <h1> etc. to structure content on the web.' },
  { q: ['html tags', 'basic html tags', 'common html tags'], a: 'Common HTML tags include: <html>, <head>, <body>, <h1>-<h6> (headings), <p> (paragraph), <a> (link), <img> (image), <div> (division), <span>, <ul>/<ol> (lists), <table>, <form>, <input>.' },
  { q: ['html form', 'html forms', 'form in html'], a: 'HTML forms use the <form> tag. Example:\n<form action="/submit" method="POST">\n  <input type="text" name="name">\n  <input type="submit" value="Submit">\n</form>' },
  { q: ['semantic html', 'semantic tags'], a: 'Semantic HTML tags give meaning to content: <header>, <nav>, <main>, <section>, <article>, <aside>, <footer>. They improve SEO and accessibility.' },
  // CSS
  { q: ['what is css', 'css meaning', 'define css'], a: 'CSS (Cascading Style Sheets) is used to style HTML elements — controlling layout, colors, fonts, spacing, animations and more.' },
  { q: ['css flexbox', 'flexbox', 'flex in css'], a: 'Flexbox is a CSS layout model. Use display: flex on a container. Key properties: flex-direction, justify-content, align-items, flex-wrap, gap. Perfect for 1D layouts.' },
  { q: ['css grid', 'grid layout', 'grid in css'], a: 'CSS Grid is a 2D layout system. Use display: grid. Key properties: grid-template-columns, grid-template-rows, gap, grid-column, grid-row. Great for complex layouts.' },
  { q: ['css selector', 'css selectors', 'types of selectors'], a: 'CSS selectors: Element (p), Class (.class), ID (#id), Universal (*), Attribute ([type="text"]), Pseudo-class (:hover), Pseudo-element (::before), Descendant (div p), Child (div > p), Sibling (div + p).' },
  { q: ['css position', 'position in css', 'css positioning'], a: 'CSS position values: static (default), relative (offset from normal position), absolute (removed from flow, relative to nearest positioned parent), fixed (relative to viewport), sticky (hybrid of relative/fixed).' },
  // JavaScript
  { q: ['what is javascript', 'javascript meaning', 'define javascript', 'what is js'], a: 'JavaScript is a dynamic programming language that makes web pages interactive. It runs in browsers and also on servers (Node.js). It handles events, DOM manipulation, API calls, and much more.' },
  { q: ['javascript variables', 'var let const', 'declare variable'], a: 'JS has 3 ways to declare variables:\n• var – function-scoped, can be re-declared (avoid)\n• let – block-scoped, can be reassigned\n• const – block-scoped, cannot be reassigned\nPrefer const > let > var.' },
  { q: ['javascript array', 'array methods', 'js array'], a: 'Common array methods: push(), pop(), shift(), unshift(), map(), filter(), reduce(), find(), findIndex(), forEach(), slice(), splice(), concat(), includes(), indexOf(), sort(), reverse(), join().' },
  { q: ['javascript promise', 'promise in js', 'async await'], a: 'Promises handle async operations. async/await is modern syntax:\nasync function fetchData() {\n  try {\n    const res = await fetch(url);\n    const data = await res.json();\n    return data;\n  } catch(err) {\n    console.error(err);\n  }\n}' },
  { q: ['javascript closure', 'closure in js'], a: 'A closure is a function that remembers variables from its outer scope even after the outer function returns. Closures are used for data privacy, factory functions, and memoization.' },
  { q: ['dom manipulation', 'javascript dom', 'what is dom'], a: 'DOM (Document Object Model) is the tree representation of HTML. JS can manipulate it:\ndocument.getElementById("id")\ndocument.querySelector(".class")\nelement.textContent = "Hello"\nelement.style.color = "red"\nelement.addEventListener("click", handler)' },
  // Python
  { q: ['what is python', 'python language', 'define python'], a: 'Python is a high-level, interpreted programming language known for its simple syntax. It\'s widely used for web development, data science, AI/ML, automation, scripting, and more.' },
  { q: ['python list', 'list in python', 'python lists'], a: 'Python lists: fruits = ["apple", "banana"]\nKey methods: append(), extend(), insert(), remove(), pop(), sort(), reverse(), len(), index(), count(), copy(), clear()\nList comprehension: [x*2 for x in range(10)]' },
  { q: ['python dictionary', 'dict in python', 'python dict'], a: 'Python dict: person = {"name": "Alice", "age": 25}\nKey methods: get(), keys(), values(), items(), update(), pop(), del\nAccess: person["name"] or person.get("name", default)' },
  { q: ['python class', 'oop python', 'class in python'], a: 'Python class example:\nclass Dog:\n    def __init__(self, name):\n        self.name = name\n    def bark(self):\n        return f"{self.name} says Woof!"\n\ndog = Dog("Rex")\nprint(dog.bark())' },
  { q: ['python function', 'functions in python', 'def keyword'], a: 'Python functions:\ndef greet(name, greeting="Hello"):\n    return f"{greeting}, {name}!"\n\nLambda: double = lambda x: x * 2\n*args for variable args, **kwargs for keyword args.' },
  // Java
  { q: ['what is java', 'java language', 'define java'], a: 'Java is a class-based, object-oriented, platform-independent language. "Write once, run anywhere" — compiled to bytecode run on JVM. Used for Android, enterprise apps, backend systems.' },
  { q: ['java oops', 'oop in java', 'java oop concepts'], a: 'Java OOP pillars:\n1. Encapsulation – hiding data with private fields + getters/setters\n2. Inheritance – extends keyword\n3. Polymorphism – method overriding/overloading\n4. Abstraction – abstract classes + interfaces' },
  { q: ['java arraylist', 'java list', 'java collections'], a: 'Java Collections: ArrayList, LinkedList, HashSet, TreeSet, HashMap, TreeMap, Queue, Stack\nArrayList example:\nArrayList<String> list = new ArrayList<>();\nlist.add("Java");\nlist.get(0);\nlist.remove(0);' },
  { q: ['java interface', 'interface in java'], a: 'Interface in Java is a blueprint with abstract methods. A class implements it:\ninterface Drawable {\n    void draw();\n}\nclass Circle implements Drawable {\n    public void draw() { System.out.println("Drawing circle"); }\n}' },
  // C / C++
  { q: ['what is c', 'c language', 'c programming'], a: 'C is a general-purpose, procedural programming language. It\'s close to hardware, very fast, and used in operating systems (Linux, Windows), embedded systems, drivers, and as a foundation for many languages.' },
  { q: ['pointer in c', 'pointers', 'c pointers'], a: 'Pointers store memory addresses:\nint x = 10;\nint *ptr = &x;  // ptr holds address of x\nprintf("%d", *ptr); // dereference: prints 10\n*ptr = 20;  // changes x to 20\nUsed for dynamic memory and efficiency.' },
  { q: ['what is cpp', 'c++ language', 'cpp programming', 'what is c++'], a: 'C++ is an extension of C with OOP features. It adds classes, inheritance, templates, STL, and more. Used in game development (Unreal Engine), system software, competitive programming, and high-performance applications.' },
  { q: ['c++ stl', 'standard template library', 'stl in cpp'], a: 'C++ STL includes:\n• Containers: vector, list, map, set, queue, stack\n• Algorithms: sort(), find(), count(), reverse(), max_element()\n• Iterators: begin(), end()\nvector<int> v = {3,1,2};\nsort(v.begin(), v.end());' },
  // General/CS
  { q: ['what is algorithm', 'algorithm meaning', 'define algorithm'], a: 'An algorithm is a step-by-step procedure to solve a problem. Key properties: finite steps, clear instructions, effective. Common types: sorting (quicksort, mergesort), searching (binary search), graph (BFS, DFS), dynamic programming.' },
  { q: ['time complexity', 'big o notation', 'complexity'], a: 'Time complexity with Big O:\nO(1) – constant (array index)\nO(log n) – logarithmic (binary search)\nO(n) – linear (loop)\nO(n log n) – linearithmic (merge sort)\nO(n²) – quadratic (nested loops)\nO(2ⁿ) – exponential (fibonacci recursive)' },
  { q: ['what is api', 'api meaning', 'define api'], a: 'API (Application Programming Interface) is a way for applications to communicate. REST APIs use HTTP methods (GET, POST, PUT, DELETE) and return JSON/XML. Example: weather API, payment API, social media API.' },
  { q: ['git commands', 'git basics', 'what is git'], a: 'Essential Git commands:\ngit init – start a repo\ngit add . – stage changes\ngit commit -m "msg" – save snapshot\ngit push – upload to remote\ngit pull – download changes\ngit branch – list branches\ngit checkout -b new-branch – create branch\ngit merge – merge branches' },
  { q: ['database', 'sql basics', 'what is sql'], a: 'SQL (Structured Query Language) manages relational databases.\nBasic commands:\nSELECT * FROM users WHERE age > 18;\nINSERT INTO users (name) VALUES ("Alice");\nUPDATE users SET age=25 WHERE id=1;\nDELETE FROM users WHERE id=1;' },
  { q: ['hello', 'hi', 'hey'], a: 'Hello! 👋 I\'m EduBot, your learning assistant! Ask me anything about HTML, CSS, JavaScript, Python, Java, C, or C++. I\'m here to help!' },
  { q: ['help', 'what can you do', 'what topics'], a: 'I can help you with:\n📌 HTML – tags, forms, semantic elements\n🎨 CSS – flexbox, grid, selectors, positioning\n⚡ JavaScript – arrays, promises, DOM, closures\n🐍 Python – lists, dicts, classes, functions\n☕ Java – OOP, collections, interfaces\n⚙️ C/C++ – pointers, STL, algorithms\n🔧 CS Concepts – algorithms, Big O, Git, APIs, SQL' },
];

function findAnswer(input) {
  const lower = input.toLowerCase().trim();
  for (const item of qaData) {
    if (item.q.some(q => lower.includes(q) || q.includes(lower))) {
      return item.a;
    }
  }
  // fuzzy: check if any word from input matches
  const words = lower.split(/\s+/);
  for (const item of qaData) {
    if (item.q.some(q => words.some(w => w.length > 3 && q.includes(w)))) {
      return item.a;
    }
  }
  return "I'm not sure about that one 🤔. Try asking about HTML, CSS, JavaScript, Python, Java, C, or C++ concepts. Type \"help\" to see what I can do!";
}

const suggestions = ['What is JavaScript?', 'CSS Flexbox', 'Python list methods', 'Big O notation', 'What is a pointer?', 'Git commands'];

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! 👋 I\'m EduBot, your coding assistant! Ask me anything about HTML, CSS, JavaScript, Python, Java, C, or C++. Type "help" to see all topics.' }
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');
    setMessages(prev => [...prev, { from: 'user', text: msg }]);
    setTimeout(() => {
      setMessages(prev => [...prev, { from: 'bot', text: findAnswer(msg) }]);
    }, 600);
  };

  return (
    <div className="chatbot-page">
      <div className="chatbot-header">
        <div className="bot-avatar">🤖</div>
        <div>
          <h1>EduBot</h1>
          <span className="bot-status">● Online</span>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`message-row ${msg.from}`}>
            {msg.from === 'bot' && <div className="msg-avatar">🤖</div>}
            <div className={`message-bubble ${msg.from}`}>
              <pre>{msg.text}</pre>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="chat-suggestions">
        {suggestions.map((s, i) => (
          <button key={i} className="suggestion-chip" onClick={() => send(s)}>{s}</button>
        ))}
      </div>

      <div className="chat-input-row">
        <input
          className="chat-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Ask me anything..."
        />
        <button className="send-btn" onClick={() => send()}>➤</button>
      </div>

      <BottomNav />
    </div>
  );
}
