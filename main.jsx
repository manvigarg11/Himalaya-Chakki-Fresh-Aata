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
import hindi from "./hi.json";
const Language = React.createContext(false);
function translate(text) {
  if (Object.hasOwn(hindi,text)) return hindi[text];
  return text.split(" · ").map(part => hindi[part] ?? part.replace(/ kg$/, " किलो")).join(" · ");
}
const english = text => text;
const range = [
  ["Chakki Fresh Aata", "Whole wheat flour for soft rotis and parathas", [1, 5, 10]],
  [
    "Chakki Fresh Besan",
    "Gram flour for crisp pakoras and laddoos",
    [1, 2, 5, 10],
  ],
  ["Chawal Atta", "Rice flour for dosas and delicate modaks", [1, 2, 5]],
];
const links = ["Home", "Our Products", "Our Story", "FAQs", "FSSAI", "Contact Us"];
const id = (s) => s.toLowerCase().replace(" ", "-");
function MustardOil({add}) {
  const hi=React.useContext(Language);
  const t=hi?translate:english;

  const [tin,setTin]=useState("5");
  return (
    <div id="mustard-oil" className="grid oil">
      <div className="oil-intro">
        <div className="label">{t("Cold pressed")}</div>
        <h3>{t("Kacchi Ghani")}<br/>{t("Mustard Oil")}</h3>
        <p>{t("Bring the bold flavour of sarso to homemade pickles, sabzi and tadka.")}</p>
        <a href="#contact-us">{t("Enquire about delivery")} <ArrowRight size={17}/></a>
      </div>
      {["Bottle","Tin"].map(pack => {
        const weight = pack==="Tin" ? tin : "1";
        const name = "Kacchi Ghani Mustard Oil · " + pack + " · " + weight + " kg";
        return (
          <article key={pack} aria-label={t(name)}>
            <div className={"pack oil-" + pack} role="img" aria-label={t(name)}/>
            <h3>{t("Mustard Oil")} · {t(pack)}</h3>
            <div className="row">
            {pack==="Tin" ? <select aria-label={t("Mustard oil tin weight")} value={tin} onChange={e=>setTin(e.target.value)}>
              <option value="5">5 {t("kg")}</option><option value="10">10 {t("kg")}</option>
            </select> : <strong>1 {t("kg")}</strong>}
            <button onClick={()=>add(name,1)} aria-label={hi?t(name)+" बैग में डालें":"Add " + name + " to bag"}>
              {t("Add to bag")} <Plus size={17}/>
            </button></div>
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
  const hi=React.useContext(Language);
  const t=hi?translate:english;

  const [name, description, sizes] = item;
  const [size, set] = useState(i===0 ? 5 : sizes[0]);
  return (
    <article>
      <div key={size} className={"pack p" + i} role="img" aria-label={t(name)} />
      <h3>{t(name)}</h3>
      <p>{t(description)}</p>
      <div className="row">
        <select
          value={size} aria-label={hi?t(name)+" का वजन":name+" weight"}
          onChange={(e) => set(e.target.value)}
        >
          {sizes.map((s) => (
            <option key={s} value={s}>
              {s} {t("kg")}
            </option>
          ))}
        </select>
        <button onClick={() => add(name + " · " + size + " kg", 1)}>
          {t("Add to bag")} <Plus size={17} />
        </button>
      </div>
    </article>
  );
}
function Contact() {
  const hi=React.useContext(Language);
  const t=hi?translate:english;

  const [status,setStatus]=useState("");
  async function submit(event) {
    event.preventDefault();
    const form=event.currentTarget;
    const data=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]));
    if(Object.values(data).some(v=>!v)||!/^\+?\d{10,15}$/.test(data.phone.replace(/[ -]/g,"")))
      return setStatus("Complete every field and enter a phone number with 10 to 15 digits.");
    const message=[t("Himalaya enquiry"),data.name,data.phone,data.email,data.message].join("\n");
    location.href="https://wa.me/919639283199?text="+encodeURIComponent(message);
  }
  return <section id="contact-us">
    <div>
      <div className="label"><Wheat/>{t("Himalaya")}</div>
      <h1>{t("Contact Us")}</h1>
      <p>{t("Questions about pack sizes, delivery or bulk orders? Call Ashish or use the form.")}</p>
      <h3>{t("Ashish Kumar Garg")}</h3>
      <address>{t("Halduchaur, Haldwani (Uttarakhand)")}</address>
      <a className="button" href="tel:+919639283199"><Phone size={18}/>+91 96392 83199</a>
      <p><a href="#our-products">{t("← Browse our products")}</a></p>
    </div>
    <form onSubmit={submit}>
      <h3>{t("How can we help?")}</h3>
      <label>{t("Your name")}<input required name="name" autoComplete="name" maxLength={100}/></label>
      <label>{t("Phone number")}<input required name="phone" type="tel" autoComplete="tel" maxLength={22}/></label>
      <label>{t("Email address")}<input required name="email" type="email" autoComplete="email" maxLength={120}/></label>
      <label>{t("Message")}<textarea required rows={4} name="message" maxLength={1500}/></label>
      <p>{t("Review your details in WhatsApp and tap Send to finish.")}</p>
      <button disabled={status==="Saving…"}>{t("Continue to WhatsApp")} <ArrowRight size={18}/></button>
      <div role="status">{t(status)}</div>
    </form>
  </section>
}
function Registration(){
  const hi=React.useContext(Language);
  const t=hi?translate:english;

  return <section id="fssai">
    <div className="reg-intro">
      <div className="label"><ShieldCheck/>{t("Food business records")}</div>
      <h1>FSSAI<br/><em>{t("Registration")}</em></h1>
      <p>{t("From the pack to the public record. Look up our Halduchaur food business on the Food Safety and Standards Authority of India’s FoSCoS portal.")}</p>
      <a className="button" href="./public/FSSAI-Registration.pdf" target="_blank" rel="noopener noreferrer">{t("View original PDF")} <ArrowRight size={18}/></a>
      <p className="pdf-info">{t("5 pages · Opens in a new tab")}</p>
      <a className="verify-link" href="https://foscos.fssai.gov.in/" target="_blank" rel="noopener noreferrer">{t("Open FoSCoS")} <ArrowRight size={18}/></a>
    </div>
    <div className="record">
      <div className="label">{t("Registration number")}</div>
      <strong>22626238000204</strong>
      <dl>
        {[
          ["Registered name","HIMALAYA CHAKI FRESH AATA"],
          ["Business type","General Manufacturing"],
          ["Issued by","Department of Food Safety, Government of Uttarakhand"],
          ["Place of issue","Nainital"],
          ["Issued on","11 June 2026"],
          ["Fee paid through","10 June 2031"],
          ["Product annexure","Wheat and maize (06.1)"]
        ].map(([key,value])=><div key={key}><dt>{t(key)}</dt><dd>{t(value)}</dd></div>)}
      </dl>
      <p>{t("The certificate records the business registration under the Food Safety and Standards Act, 2006. It does not certify individual products. Use the number above to check current status on FoSCoS.")}</p>
    </div>
  </section>
}

const fieldCopy = {
  0:["1 kg bottle","Kacchi Ghani","Sarso Oil","A bold mustard finish for a sizzling dal tadka."],
  2:["Gram flour","Chakki Fresh","Besan","For crisp pakoras and slow-roasted besan laddoos."],
  3:["5 kg & 10 kg tins","Mustard","Oil","For big batches of homemade achar and family feasts."],
  4:["Rice flour","Chawal","Atta","For delicate modaks and crisp, lacy dosas."]
};
function FieldHero({index}){
  const hi=React.useContext(Language);
  const t=hi?translate:english;

  const [label,title,accent,text]=fieldCopy[index];
  const oil=index===0||index===3;
  return <div className={"field field"+index}>
    <div className="copy">
      <div className="label">{t(label)}</div>
      <h2>{t(title)}<br/><em>{t(accent)}</em></h2>
      <p>{t(text)}</p>
      <a className="button" href={oil?"#mustard-oil":"#our-products"}>{t(oil?"Shop Oil":"Shop Flour")} <ArrowRight size={18}/></a>
    </div>
  </div>
}

const slides = ["Kacchi Ghani Sarso Oil", "Chakki Fresh Aata", "Chakki Fresh Besan", "Mustard Oil Tin", "Chawal Atta"];
function Showcase({blocked}) {
  const hi=React.useContext(Language);
  const t=hi?translate:english;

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
  return <div className="showcase" role="region" aria-label={t("Featured products")} aria-roledescription="carousel"
    onKeyDown={e=>{if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1)}}>
    <div className="frames" style={{"--from":direction*100+"%","--to":-direction*100+"%"}}
      onTouchStart={e=>start.current=e.touches[0]} onTouchEnd={swipe}>
      {slides.map((name,i)=>
        <div key={name} className={"frame "+(index===i?"current":previous===i?"leaving":"")}
          inert={index!==i} aria-label={t(name)} role="group">
          {i===1 ? <WheatHero/> : <FieldHero index={i}/>}
        </div>)}
    </div>
    <div className="slide-controls">
      <button aria-label={t("Previous slide")} onClick={()=>move(-1)}><ChevronLeft/></button>
      {slides.map((name,i)=><button className="dot" key={name} aria-label={hi?t(name)+" देखें":"Show "+name} aria-current={i===index} onClick={()=>i!==index&&move(i-index)}/>)}
      <button aria-label={t("Next slide")} onClick={()=>move(1)}><ChevronRight/></button>
      <button aria-label={t(paused?"Play carousel":"Pause carousel")} onClick={()=>pause(!paused)}>{paused?<Play size={16}/>:<Pause size={16}/>}</button>
    </div>
  </div>
}

function WheatHero(){
  const hi=React.useContext(Language);
  const t=hi?translate:english;
return (<div className="hero">
          <div className="sunlight" aria-hidden="true">
            {Array.from({length:18},(_,i)=><i key={i} style={{left:(i*37%96)+"%",top:(i*53%80+15)+"%",animationDelay:(i%7)*.23+"s"}}/>)}
          </div>
          <div className="copy">
            <div className="label">
              <Wheat />
              {t("100% Whole Wheat")}
            </div>
            <h1>
              {t("Chakki Fresh")}
              <br />
              <em>{t("Aata")}</em><WheatFlourish/>
            </h1>
            <p>
              {t("Traditionally stone-ground whole wheat for soft, fluffy rotis and the taste of home.")}
            </p>
            <a className="button" href="#our-products">
              {t("Shop Products")} <ArrowRight size={20} />
            </a>
          </div>
        </div>)}
function App() {
  const [hi,setHindi]=useState(()=>{
    try{return localStorage.language==="hi"}catch{return false}
  });
  const t=hi?translate:english;
  React.useLayoutEffect(()=>{
    const lang=hi?"hi":"en";
    document.documentElement.lang=lang;
    document.title=t("Himalaya Chakki Fresh Aata");
    try{localStorage.language=lang}catch{}
  },[hi]);
  const [page,setPage]=useState(location.hash);
  useReveals(page);
  React.useEffect(()=>{
    function route(){
      setPage(location.hash);
      requestAnimationFrame(()=> {
        if(["#contact-us","#fssai"].includes(location.hash)) window.scrollTo(0,0);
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
    if (!next[key]) delete next[key];
    try {localStorage.bag = JSON.stringify(next)} catch { /* Session only */ }
    setBag(next);
    open("My Bag");
    toggle(false);
  }
  function downloadQuote(e) {
    e.preventDefault();
    const details = new FormData(e.currentTarget);
    const text = [
      t("Himalaya Chakki Fresh Aata"),
      t("Please confirm pricing and delivery for the following items."),
      ...Object.entries(bag).map(([product, qty]) => qty + " × " + t(product)),
      "",
      ...Array.from(details, ([key, value]) => (hi?t({name:"Name",phone:"Phone",email:"Email",address:"Delivery address"}[key]):key) + ": " + value.trim())
    ].join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([text], {type:"text/plain;charset=utf-8"}));
    link.download = "Himalaya-quote.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    open("Quote request ready");
  }
  return (
    <Language.Provider value={hi}><div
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
          <span className="logo" role="img" aria-label={t("Himalaya Chakki Fresh Aata")} />{" "}
          <div>
            {t("Himalaya")}<small>{t("Chakki Fresh Aata")}</small>
          </div>
        </a>
        <nav className={menu ? "show" : ""}>
          {links.map((l) => (
            <a key={l} onClick={() => toggle(false)} href={"#" + id(l)}>
              {t(l)}
            </a>
          ))}
        </nav>
        <button className="language" lang={hi?"en":"hi"} onClick={()=>setHindi(!hi)}>
          {hi?"English":"हिन्दी"}
        </button>
        <button
          className="bag"
          onClick={() => {
            open("My Bag");
            toggle(false);
          }}
        >
          <ShoppingBag size={19} /> {t("My Bag")} <b key={count}>{count}</b>
        </button>
        <button
          aria-label={t("Menu")}
          className="plain mobile"
          onClick={() => toggle(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <main>{page==="#fssai" ? <Registration/> : page==="#contact-us" ? <Contact/> : <>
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
                {t(title)}
                <small>{t(text)}</small>
              </div>
            </div>
          ))}
        </div>
        <section id="our-products">
          <div className="label">{t("Flours & mustard oil")}</div>
          <h2>{t("Our Products")}</h2>
          <div className="grid">
            {range.map((r, i) => (
              <Product key={i} item={r} i={i} add={change} />
            ))}
          </div>
          <MustardOil add={change}/>
        </section>
        <section id="our-story">
          <span className="logo" role="img" aria-label={t("Himalaya Chakki Fresh Aata")} />
          <div>
            <h2>{t("Our Story")}</h2>
            <p>
              {t("At Himalaya, we start with a familiar kitchen ritual. A handful of aata, a little water and a warm tawa bring the family together. We use a traditional stone chakki to grind the whole wheat grain, keeping the bran and germ in the flour.")}
            </p>
          </div>
        </section>
        <section id="faqs">
          <h2>{t("FAQs")}</h2>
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
              <summary>{t(q)}</summary>
              <p>{t(a)}</p>
            </details>
          ))}
        </section>
      </>}</main>
      <footer style={{height: "auto", minHeight: 94, paddingBlock: 22, flexWrap: "wrap", gap: 18, lineHeight: 1.6}}>
        <div>
          <span>{t("© 2027 Himalaya Chakki Fresh Aata. All Rights Reserved.")}</span>{" "}
          <span style={{display: "inline-block"}}>{t("Designed & Developed by Manvi Garg")}</span>
        </div>
        <div style={{display: "flex", gap: 20, flexWrap: "wrap"}}>
          <a href="#fssai">FSSAI</a> <a href="#contact-us">{t("Contact Us")}</a>
          <a href="#home">{t("Back to top ↑")}</a>
        </div>
      </footer>
      {panel && (
        <div
          className="shade"
          onClick={(e) => {
            if (e.target === e.currentTarget) open("");
          }}
        >
          <aside role="dialog" aria-modal="true" aria-label={t(panel)}>
            <button
              className="plain close"
              autoFocus
              aria-label={t("Close")}
              onClick={() => open("")}
            >
              <X />
            </button>
            <h2>{t(panel)}</h2>
            {panel === "Quote request ready" ? (
              <p>
                {t("Share the downloaded text file with the seller for pricing and delivery. Nothing was sent automatically.")}
              </p>
            ) : !count ? (
              <>
                <p>{t("Your bag is empty.")}</p>
                <a
                  className="button"
                  href="#our-products"
                  onClick={() => open("")}
                >
                  {t("Explore products")}
                </a>
              </>
            ) : (
              <>
                {Object.entries(bag).map(([k, v]) => (
                  <div className="line" key={k}>
                    {t(k)}
                    <div className="row">
                      <button
                        aria-label={t("Decrease")}
                        onClick={() => change(k, -1)}
                      >
                        <Minus size={14} />
                      </button>
                      {v}
                      <button
                        disabled={v >= 99}
                        aria-label={t("Increase")}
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
                    {t("Request a quote")} <ArrowRight />
                  </button>
                ) : (
                  <form onSubmit={downloadQuote}>
                    <p>{t("Download your details and bag as a text file to share with the seller.")}</p>
                    {["Name", "Phone", "Email", "Delivery address"].map(
                      (n, i) => (
                        <label key={n}>
                          {t(n)}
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
                    <button>{t("Download request")}</button>
                  </form>
                )}
              </>
            )}
          </aside>
        </div>
      )}
    </div></Language.Provider>
  );
}
createRoot(document.getElementById("root")).render(<App />);