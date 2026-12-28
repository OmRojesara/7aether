import "./press.css";
import "./studio.css";
import type { Metadata } from "next";
import { heroHtml } from "@/lib/content";
import { faqJsonLd, faqs, services, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Web Design & Software Development in Ahmedabad — 7aether",
  description:
    "Work with 7aether in Ahmedabad, India for web design, mobile apps, custom software and AI automation. Explore our seven services and start a project.",
  path: "/",
});

const projects = [
  ["PulsePay", "Personal finance", "Where did the money go? A monthly statement turns into a daily view of purchases, categories and recurring bills.", "Mobile app", 2],
  ["SunPac", "Solar commerce", "Compare panels by output, check what fits on a roof and put together a solar order without juggling spec sheets.", "Online store", 0],
  ["7Vachan", "Destination weddings", "A shared itinerary for the whole wedding party, from the first airport pickup to the last morning together.", "Web platform", 1],
] as const;

const steps = [
  ["Listen", "Bring a rough idea, a spreadsheet or a screen that frustrates you. We’ll trace the task together and agree on what to fix first.", "A one-page brief"],
  ["Design", "Try the important parts on your own phone. We’ll work through the awkward moments, including what happens when something goes wrong.", "A clickable prototype"],
  ["Build", "Follow the build on a private link. We connect the screens to your data and test the journey with real devices and slow connections.", "A working preview"],
  ["Launch", "We check the redirects, forms and tracking, then put the site live. Your team gets the files and a walkthrough of everyday updates.", "Source files and handover"],
];

function Artwork({ index }: { index: number }) {
  return <div className={"artwork print" + index} aria-hidden="true">
    {index === 0 ? <>
      <div className="receipt"><b>PulsePay</b><small>MONTHLY STATEMENT</small>
        <strong>₹12,480</strong>
        <div className="pulseBars">{[42,24,70,35,54,92,64,83,28,59,47,81,35,68,94,46,36].map((v,i)=><i key={i} style={{height:v+'%'}}/>)}</div>
        <span>Groceries <b>₹6,300</b></span><span>Travel <b>₹3,600</b></span><span>Dining <b>₹2,580</b></span>
        <div className="barcode"/>
      </div><div className="coin">₹</div>
    </> : index === 1 ? <>
      <div className="sunDisc"/><div className="solar"/><strong>SunPac</strong>
    </> : <>
      <div className="petals">{Array.from({length:18},(_,i)=><i key={i} style={{rotate:i*20+'deg'}}/>)}</div>
      <strong>7Vachan</strong><small>THE WEDDING ITINERARY</small>
    </>}
  </div>
}

export default function HomePage() {
  return <>
    <main id="main" className="studio">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(faqJsonLd)}}/>
      <div dangerouslySetInnerHTML={{__html:heroHtml}}/>
      <section id="why" className="statement">
        <p className="folio">Why 7aether</p>
        <h2>{'The people who design your product are the people who build it.'.split(' ').map((word,i)=><span key={i}>{word} </span>)}<em>Every detail.</em></h2>
        <p>From the first pencil sketch to the way a button feels under your thumb, you work with the same team.</p>
      </section>
      <section id="work" className="editions">
        <p className="folio">From the studio</p>
        <h2>Product <em>studies.</em></h2>
        <div className="book">
          <div className="prints">{projects.map(([name],i)=><Artwork key={name} index={i}/>)}</div>
          <div className="indexList">
            {projects.map(([name,category,body,format,service],i)=><div key={name} className="entry">
              <button type="button" aria-expanded={i===0} aria-controls={"study"+i}><small>0{i+1}</small>{name}<span>↗</span></button>
              <div id={"study"+i} hidden={i!==0}>
                <small>{category} · {format}</small><p>{body}</p>
                <a href={"/contact/?service="+service}>Start a similar project ↗</a>
              </div>
            </div>)}
          </div>
        </div>
      </section>
      <section id="services" className="capabilities">
        <p className="folio">Services</p>
        <h2>Seven ways <em>in.</em></h2>
        {services.map((s,i)=><a key={s.slug} href={"/services/"+s.slug+"/"}>
          <small>0{i+1}</small><span>{s.name}</span>
          <svg aria-hidden="true" viewBox="-55 -55 110 110">{Array.from({length:11},(_,j)=><rect key={j} x="-34" y="-34" width="68" height="68" rx={i*4} transform={"rotate("+j*(i+2)+") scale("+(1-j*.066)+")"}/>)}</svg>
          <small>{s.points[0]}</small><b>↗</b>
        </a>)}
      </section>
      <section id="process" className="method">
        <div><p className="folio">Our process</p><h2>From a call<br/>to <em>launch.</em></h2></div>
        <div className="sheets">{steps.map(([title,body,result],i)=><article key={title}>
          <small>7aether &nbsp; / &nbsp; 0{i+1} — 04</small>
          <h3>{title}</h3><p>{body}</p><strong>↳ {result}</strong>
        </article>)}</div>
      </section>
      <section className="answers"><div><p className="folio">Before we start</p><h2>Good to<br/><em>know.</em></h2></div>
        <div>{faqs.map(({q,a})=><details key={q} name="studio-questions"><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
    </main>
    <footer className="signoff">
      <div><span>Ahmedabad, India &nbsp; <time/></span><a href="#top">Back to top ↑</a></div>
      <a className="lastCall" href="/contact/">Let’s <em>talk.</em><span>↗</span></a>
      <div><a href="mailto:hello@7aether.com">hello@7aether.com</a><a href="/careers/">Careers</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a><span>© 7aether 2026</span></div>
    </footer>
  </>
}
