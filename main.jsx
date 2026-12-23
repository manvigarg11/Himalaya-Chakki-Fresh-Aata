import {ChevronLeft,ChevronRight,Pause,Play,Phone} from "lucide-react";
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Wheat,
  ShoppingBag,
  ArrowRight,
  Menu,
  X,
  Leaf,
  ShieldCheck,
  MountainSnow,
  Plus,
  Minus,
} from "lucide-react";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/fraunces/latin-600.css";
import "./style.css";
const range = [
  ["Chakki Fresh Aata", "Whole wheat flour for soft rotis and parathas", [5]],
  [
    "Chakki Fresh Besan",
    "Gram flour for crisp pakoras and laddoos",
    [1, 2, 5, 10],
  ],
  ["Chawal Atta", "Rice flour for dosas and delicate modaks", [1, 2, 5]],
];
const links = ["Home", "Our Products", "Our Story", "FAQs", "Contact Us"];
const id = (s) => s.toLowerCase().replace(" ", "-");
function MustardOil({add}) {
  return (
    <div id="mustard-oil" className="grid oil">
      <div className="oil-intro">
        <div className="label">Cold pressed</div>
        <h3>Kacchi Ghani<br/>Mustard Oil</h3>
        <p>Bring the bold flavour of sarso to homemade pickles, sabzi and tadka.</p>
        <a href="#contact-us">Ask about pack sizes <ArrowRight size={17}/></a>
      </div>
      {["Bottle","Tin"].map(pack => {
        const name = "Kacchi Ghani Mustard Oil · " + pack;
        return (
          <article key={pack} aria-label={name}>
            <div className={"pack oil-" + pack} role="img" aria-label={name}/>
            <h3>Mustard Oil · {pack}</h3>
            <button onClick={()=>add(name,1)} aria-label={"Add " + name + " to bag"}>
              Add to bag <Plus size={17}/>
            </button>
          </article>
        );
      })}
    </div>
  );
}
// A curved ear of wheat grows from the last word of the heading.
function WheatFlourish() {
  return <svg className="ear" viewBox="0 0 160 80" aria-hidden="true">
    <path className="stem" pathLength="1" d="M3 68 Q82 65 142 13" />
    {Array.from({length:8},(_,i)=>{
      const t=.29+i*.086;
      const x=3+158*t-19*t*t, y=68-6*t-49*t*t;
      return <g key={i} transform={`translate(${x} ${y}) rotate(${-9-i*4})`}>
        <g className="kernels" style={{"--delay":(620+i*65)+"ms"}}>
          <path d="M0 0 Q-1 -13 16 -18 Q14 -4 0 0" />
          <path d="M0 0 Q6 12 23 10 Q14 -2 0 0" fill="#c48621"/>
          <path d="M10 -11 L26 -29 M15 8 L39 9" strokeWidth=".85" stroke="currentColor"/>
        </g>
      </g>
    })}
  </svg>
}

function useReveals(contact) {
  React.useEffect(()=>{
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const watcher=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting) continue;
        entry.target.classList.add("arrive");
        watcher.unobserve(entry.target);
      }
    });
    document.querySelectorAll(".features > div, .grid article, #our-story > *, #faqs details, #contact-us > *")
      .forEach(el=>watcher.observe(el));
    return ()=>watcher.disconnect();
  },[contact]);
}

function Product({ item, i, add }) {
  const [name, description, sizes] = item;
  const [size, set] = useState(sizes[0]);
  return (
    <article>
      <div key={size} className={"pack p" + i} role="img" aria-label={name} />
      <h3>{name}</h3>
      <p>{description}</p>
      <div className="row">
        <select
          aria-label={name + " weight"}
          onChange={(e) => set(e.target.value)}
        >
          {sizes.map((s) => (
            <option key={s} value={s}>
              {s} kg
            </option>
          ))}
        </select>
        <button onClick={() => add(name + " · " + size + " kg", 1)}>
          Add to bag <Plus size={17} />
        </button>
      </div>
    </article>
  );
}
function Contact() {
  const [status,setStatus]=useState("");
  async function submit(event) {
    event.preventDefault();
    const form=event.currentTarget;
    const data=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]));
    if(Object.values(data).some(v=>!v)||!/^\+?\d{10,15}$/.test(data.phone.replace(/[ -]/g,"")))
      return setStatus("Complete every field and enter a phone number with 10 to 15 digits.");
    const message=["Himalaya enquiry",data.name,data.phone,data.email,data.message].join("\n");
    location.href="https://wa.me/919639283199?text="+encodeURIComponent(message);
  }
  return <section id="contact-us">
    <div>
      <div className="label"><Wheat/>Himalaya</div>
      <h1>Contact Us</h1>
      <p>Questions about pack sizes, delivery or bulk orders? Call Ashish or use the form.</p>
      <h3>Ashish Kumar Garg</h3>
      <a className="button" href="tel:+919639283199"><Phone size={18}/>+91 96392 83199</a>
      <p><a href="#our-products">← Browse our products</a></p>
    </div>
    <form onSubmit={submit}>
      <h3>How can we help?</h3>
      <label>Your name<input required name="name" autoComplete="name" maxLength={100}/></label>
      <label>Phone number<input required name="phone" type="tel" autoComplete="tel" maxLength={22}/></label>
      <label>Email address<input required name="email" type="email" autoComplete="email" maxLength={120}/></label>
      <label>Message<textarea required rows={4} name="message" maxLength={1500}/></label>
      <p>Review your details in WhatsApp and tap Send to finish.</p>
      <button disabled={status==="Saving…"}>Continue to WhatsApp <ArrowRight size={18}/></button>
      <div role="status">{status}</div>
    </form>
  </section>
}
const slides = ["Kacchi Ghani Sarso Oil", "Chakki Fresh Aata", "Chakki Fresh Besan", "Mustard Oil Bottle and Tin", "Chawal Atta"];
function Showcase({blocked}) {
  const [{index, previous, direction}, setSlide] = useState({index:0,previous:-1,direction:1});
  const [paused, pause] = useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);
  const start = React.useRef(null);
  function move(step) {
    setSlide(old => ({
      index:(old.index+step+slides.length)%slides.length,
      previous:old.index, direction:Math.sign(step)
    }));
  }
  React.useEffect(()=>{
    if(paused || blocked) return;
    const timer=setTimeout(()=>move(1),4500);
    return ()=>clearTimeout(timer);
  },[index,paused,blocked]);
  function swipe(e) {
    const first=start.current;
    start.current=null;
    if(!first)return;
    const dx=e.changedTouches[0].clientX-first.clientX;
    if(Math.abs(dx)>40 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-first.clientY)) move(dx<0?1:-1);
  }
  return <div className="showcase" role="region" aria-label="Featured products" aria-roledescription="carousel"
    onKeyDown={e=>{if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1)}}>
    <div className="frames" style={{"--from":direction*100+"%","--to":-direction*100+"%"}}
      onTouchStart={e=>start.current=e.touches[0]} onTouchEnd={swipe}>
      {slides.map((name,i)=>
        <div key={name} className={"frame "+(index===i?"current":previous===i?"leaving":"")}
          inert={index!==i} aria-label={name} role="group">
          {i===1 ? <WheatHero/> : i===0 || i===3 ?
            <a className={"poster poster"+i} href="#mustard-oil" aria-label={"Shop "+name}/> :
            <div className={"flour flour"+i}>
              <div>
                <div className="label">{i===2?"Gram flour":"Rice flour"}</div>
                <h2>{i===2?"Chakki Fresh":"Chawal"}<br/><em>{i===2?"Besan":"Atta"}</em></h2>
                <p>{range[i===2?1:2][1]}</p>
                <a className="button" href="#our-products">Shop Products <ArrowRight size={18}/></a>
              </div>
              <div className={"pack "+(i===2?"p1":"p2")}/>
            </div>}
        </div>)}
    </div>
    <div className="slide-controls">
      <button aria-label="Previous slide" onClick={()=>move(-1)}><ChevronLeft/></button>
      {slides.map((name,i)=><button className="dot" key={name} aria-label={"Show "+name} aria-current={i===index} onClick={()=>i!==index&&move(i-index)}/>)}
      <button aria-label="Next slide" onClick={()=>move(1)}><ChevronRight/></button>
      <button aria-label={paused?"Play carousel":"Pause carousel"} onClick={()=>pause(!paused)}>{paused?<Play size={16}/>:<Pause size={16}/>}</button>
    </div>
  </div>
}

function WheatHero(){return (<div className="hero">
          <div className="sunlight" aria-hidden="true">
            {Array.from({length:18},(_,i)=><i key={i} style={{left:(i*37%96)+"%",top:(i*53%80+15)+"%",animationDelay:(i%7)*.23+"s"}}/>)}
          </div>
          <div className="copy">
            <div className="label">
              <Wheat />
              100% Whole Wheat
            </div>
            <h1>
              Chakki Fresh
              <br />
              <em>Aata</em><WheatFlourish/>
            </h1>
            <p>
              Traditionally stone-ground whole wheat for soft, fluffy rotis and
              the taste of home.
            </p>
            <a className="button" href="#our-products">
              Shop Products <ArrowRight size={20} />
            </a>
          </div>
        </div>)}
function App() {
  const [contact,setContact]=useState(location.hash==="#contact-us");
  useReveals(contact);
  React.useEffect(()=>{
    function route(){
      setContact(location.hash==="#contact-us");
      requestAnimationFrame(()=> {
        if(location.hash==="#contact-us") window.scrollTo(0,0);
        else document.getElementById(location.hash.slice(1)||"home")?.scrollIntoView();
      });
    }
    window.addEventListener("hashchange",route);
    return ()=>window.removeEventListener("hashchange",route);
  },[]);

  const [menu, toggle] = useState(false),
    [panel, open] = useState(""),
    [bag, setBag] = useState(() => {
      try {return JSON.parse(localStorage.bag || "{}")} catch {return {}}
    });
  const count = Object.values(bag).reduce((a, b) => a + b, 0);
  function change(key, n) {
    const next = { ...bag, [key]: Math.min(99, (bag[key] || 0) + n) };
    try {localStorage.bag = JSON.stringify(next)} catch { /* Session only */ }
    if (!next[key]) delete next[key];
    setBag(next);
    open("My Bag");
    toggle(false);
  }
  function downloadQuote(e) {
    e.preventDefault();
    const details = new FormData(e.currentTarget);
    const text = [
      "Himalaya Chakki Fresh Aata",
      "Please confirm pricing and delivery for the following items.",
      ...Object.entries(bag).map(([product, qty]) => qty + " × " + product),
      "",
      ...Array.from(details, ([key, value]) => key + ": " + value.trim())
    ].join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([text], {type:"text/plain;charset=utf-8"}));
    link.download = "Himalaya-quote.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    open("Quote request ready");
  }
  return (
    <div
      id="home"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          open("");
          toggle(false);
        }
      }}
    >
      <header>
        <a className="brand" href="#home">
          <span className="logo" role="img" aria-label="Himalaya Chakki Fresh Aata" />{" "}
          <div>
            Himalaya<small>Chakki Fresh Aata</small>
          </div>
        </a>
        <nav className={menu ? "show" : ""}>
          {links.map((l) => (
            <a key={l} onClick={() => toggle(false)} href={"#" + id(l)}>
              {l}
            </a>
          ))}
        </nav>
        <button
          className="bag"
          onClick={() => {
            open("My Bag");
            toggle(false);
          }}
        >
          <ShoppingBag size={19} /> My Bag <b key={count}>{count}</b>
        </button>
        <button
          aria-label="Menu"
          className="plain mobile"
          onClick={() => toggle(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <main>{contact ? <Contact/> : <>
        <Showcase blocked={!!panel || menu}/>
        <div className="features">
          {[
            [Wheat, "Whole Wheat", "Bran and germ included"],
            [MountainSnow, "Stone Ground", "Traditional chakki method"],
            [Leaf, "Single Ingredient", "Just whole wheat"],
            [ShieldCheck, "Packed for Freshness", "Sealed for your kitchen"],
          ].map(([Icon, title, text]) => (
            <div key={title}>
              <Icon />
              <div>
                {title}
                <small>{text}</small>
              </div>
            </div>
          ))}
        </div>
        <section id="our-products">
          <div className="label">Flours &amp; mustard oil</div>
          <h2>Our Products</h2>
          <div className="grid">
            {range.map((r, i) => (
              <Product key={i} item={r} i={i} add={change} />
            ))}
          </div>
          <MustardOil add={change}/>
        </section>
        <section id="our-story">
          <span className="logo" role="img" aria-label="Himalaya Chakki Fresh Aata" />
          <div>
            <h2>Our Story</h2>
            <p>
              At Himalaya, we start with a familiar kitchen ritual. A handful of
              aata, a little water and a warm tawa bring the family together. We
              use a traditional stone chakki to grind the whole wheat grain,
              keeping the bran and germ in the flour.
            </p>
          </div>
        </section>
        <section id="faqs">
          <h2>FAQs</h2>
          {[
            [
              "How should I store my flour?",
              "Keep it in a clean, airtight container in a cool, dry place away from sunlight.",
            ],
            [
              "Which flour should I use for rotis?",
              "Choose Chakki Fresh Aata. Knead with water and let the dough rest for 20 minutes before rolling.",
            ],
            [
              "How do I order?",
              "Choose your pack sizes, add them to your bag and download a quote request to share with the seller. Price and delivery need confirmation before purchase.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      </>}</main>
      <footer style={{height: "auto", minHeight: 94, paddingBlock: 22, flexWrap: "wrap", gap: 18, lineHeight: 1.6}}>
        <div>
          <span>© 2027 Himalaya Chakki Fresh Aata. All Rights Reserved.</span>{" "}
          <span style={{display: "inline-block"}}>Designed &amp; Developed by Manvi Garg</span>
        </div>
        <div style={{display: "flex", gap: 20, flexWrap: "wrap"}}>
          <a href="#contact-us">Contact Us</a>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
      {panel && (
        <div
          className="shade"
          onClick={(e) => {
            if (e.target === e.currentTarget) open("");
          }}
        >
          <aside role="dialog" aria-modal="true" aria-label={panel}>
            <button
              className="plain close"
              autoFocus
              aria-label="Close"
              onClick={() => open("")}
            >
              <X />
            </button>
            <h2>{panel}</h2>
            {panel === "Quote request ready" ? (
              <p>
                Share the downloaded text file with the seller for pricing and delivery. Nothing was sent automatically.
              </p>
            ) : !count ? (
              <>
                <p>Your bag is empty.</p>
                <a
                  className="button"
                  href="#our-products"
                  onClick={() => open("")}
                >
                  Explore products
                </a>
              </>
            ) : (
              <>
                {Object.entries(bag).map(([k, v]) => (
                  <div className="line" key={k}>
                    {k}
                    <div className="row">
                      <button
                        aria-label="Decrease"
                        onClick={() => change(k, -1)}
                      >
                        <Minus size={14} />
                      </button>
                      {v}
                      <button
                        disabled={v >= 99}
                        aria-label="Increase"
                        onClick={() => change(k, 1)}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                ))}
                {panel === "My Bag" ? (
                  <button
                    onClick={() => {
                      open("Request a quote");
                    }}
                  >
                    Request a quote <ArrowRight />
                  </button>
                ) : (
                  <form onSubmit={downloadQuote}>
                    <p>Download your details and bag as a text file to share with the seller.</p>
                    {["Name", "Phone", "Email", "Delivery address"].map(
                      (n, i) => (
                        <label key={n}>
                          {n}
                          <input
                            required
                            maxLength={100}
                            name={["name", "phone", "email", "address"][i]}
                            type={["text", "tel", "email", "text"][i]}
                            pattern={i === 1 ? "[0-9 +]{10,15}" : undefined}
                          />
                        </label>
                      ),
                    )}
                    <button>Download request</button>
                  </form>
                )}
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);