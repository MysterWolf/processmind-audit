import { useState, useEffect, useRef } from "react";

const STEPS = [
  { id: "map", number: "01", name: "Map", question: "What are the actual rules?", prompt: "Walk me through how this business operates today. How do customers find them, how are orders taken, how does work get done? Even if it's entirely informal — describe what actually happens.", hint: "Focus on what IS, not what should be. Gaps and informal systems are findings." },
  { id: "fail", number: "02", name: "Fail", question: "Where does it break?", prompt: "Where does the process fall apart? Have they lost customers because of it? What breaks most often? What happens when the key person is unavailable?", hint: "The root cause, not just the symptom. Single points of failure are critical findings." },
  { id: "fit", number: "03", name: "Fit", question: "What do they already use?", prompt: "What apps, tools, or platforms are they using today? Payment methods, communication channels, scheduling, tracking — even informal ones. Who's comfortable with technology and who isn't?", hint: "Build around what works. Don't replace tools that people actually use." },
  { id: "separate", number: "04", name: "Separate", question: "What's intake vs output?", prompt: "How does interest become an order? Is there anything in writing — price, timeline, scope? How does the person doing the work know what to do next? Has an order ever been lost or forgotten?", hint: "If inquiry, order, record, and communication are all one conversation — that's a critical finding." },
  { id: "backend", number: "05", name: "Backend", question: "Where does knowledge live?", prompt: "Who knows the pricing — is it written anywhere? Where is customer history kept? If the key person disappeared tomorrow, what would be lost? Does one person know what the other has committed to without asking?", hint: "If the answer is 'someone's head' — document that. It's the finding." },
  { id: "own", number: "06", name: "Own", question: "Who needs to feel invested?", prompt: "Who makes the final call? Who will actually use any system you build? Who could kill adoption if they don't buy in? Are there distinct roles — who finds customers, who does the work, who manages the relationship?", hint: "A solution nobody owns is a solution that won't last." },
  { id: "extend", number: "07", name: "Extend", question: "What becomes possible?", prompt: "What does this business look like in two years if the problem is solved? What's currently impossible that should be possible? What other problems does solving this one unlock?", hint: "Look for the second-order opportunity. What does the fix make possible that wasn't before?" },
];

function StepDot({ step, active, done, onClick }) {
  return (
    <button onClick={onClick} title={step.name} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4, background:"none", border:"none", cursor: done||active?"pointer":"default", opacity: done||active?1:0.3, transition:"opacity 0.2s", padding:"4px 0" }}>
      <div style={{ width:32, height:32, borderRadius:"50%", background: done?"#C4A962": active?"#1A1714":"transparent", border:`1.5px solid ${done?"#C4A962":active?"#1A1714":"#8A8278"}`, display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.25s" }}>
        {done
          ? <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7l3 3 6-6" stroke="#1A1714" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          : <span style={{ fontSize:10, fontFamily:"monospace", color: active?"#F4F0E8":"#8A8278", fontWeight:500 }}>{step.number}</span>
        }
      </div>
      <span style={{ fontSize:8, fontFamily:"monospace", letterSpacing:"0.1em", textTransform:"uppercase", color: active?"#1A1714":"#8A8278" }}>{step.name}</span>
    </button>
  );
}

function ReportView({ data, onReset }) {
  const bullets = (text, max=4) => text ? text.split(/[.\n]/).map(s=>s.trim()).filter(s=>s.length>20).slice(0,max) : [];
  const fails = bullets(data.steps.fail);
  const extends_ = bullets(data.steps.extend);

  return (
    <div style={{ maxWidth:740, margin:"0 auto", padding:"40px 32px" }}>
      <style>{`@keyframes fI{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}`}</style>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:28, animation:"fI 0.6s ease forwards" }}>
        <div>
          <div style={{ fontSize:10, fontFamily:"monospace", letterSpacing:"0.14em", color:"#8A8278", textTransform:"uppercase", marginBottom:6 }}>ProcessMind LLC · Audit Report · {new Date().toLocaleDateString("en-US",{month:"long",year:"numeric"})}</div>
          <h1 style={{ fontFamily:"'Cormorant Garamond',Georgia,serif", fontWeight:300, fontStyle:"italic", fontSize:34, color:"#1A1714", margin:"0 0 4px", lineHeight:1 }}>{data.client||"Client Engagement"}</h1>
          <div style={{ fontSize:13, color:"#8A8278" }}>{data.industry}{data.industry&&data.problem?" · ":""}{data.problem}</div>
        </div>
        <button onClick={onReset} style={{ fontSize:11, fontFamily:"monospace", letterSpacing:"0.08em", color:"#8A8278", background:"none", border:"0.5px solid #D4CEC4", padding:"8px 14px", cursor:"pointer", borderRadius:4 }}>New session</button>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:28, animation:"fI 0.6s ease 0.08s both" }}>
        {[["Critical failures",fails.length||"–"],["Steps captured",Object.values(data.steps).filter(Boolean).length],["Production",data.steps.fail?.toLowerCase().includes("stop")||data.steps.fail?.toLowerCase().includes("pause")?"at risk":"active"],["Status","Complete"]].map(([l,v])=>(
          <div key={l} style={{ background:"#EDE8DC", borderRadius:8, padding:"12px 14px" }}>
            <div style={{ fontSize:11, color:"#8A8278", marginBottom:4 }}>{l}</div>
            <div style={{ fontSize:20, fontWeight:500, color:"#1A1714", textTransform:"capitalize" }}>{v}</div>
          </div>
        ))}
      </div>

      {STEPS.map((step,i) => data.steps[step.id] ? (
        <div key={step.id} style={{ borderTop:"0.5px solid #D4CEC4", padding:"20px 0", animation:`fI 0.55s ease ${0.12+i*0.04}s both` }}>
          <div style={{ display:"flex", gap:20, alignItems:"flex-start" }}>
            <div style={{ flexShrink:0, width:72 }}>
              <div style={{ fontSize:9, fontFamily:"monospace", letterSpacing:"0.12em", color:"#C4A962", textTransform:"uppercase" }}>Step {step.number}</div>
              <div style={{ fontSize:14, fontWeight:500, color:"#1A1714", marginTop:2 }}>{step.name}</div>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:11, color:"#8A8278", fontFamily:"monospace", letterSpacing:"0.06em", marginBottom:6, textTransform:"uppercase" }}>{step.question}</div>
              <p style={{ fontSize:14, color:"#4A4440", lineHeight:1.75, margin:0, whiteSpace:"pre-wrap" }}>{data.steps[step.id]}</p>
            </div>
          </div>
        </div>
      ):null)}

      {(fails.length>0||extends_.length>0) && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginTop:8, animation:`fI 0.55s ease 0.5s both` }}>
          {fails.length>0&&(
            <div style={{ background:"#FEF5F5", border:"0.5px solid #F5BFBF", borderRadius:8, padding:"16px 18px" }}>
              <div style={{ fontSize:9, fontFamily:"monospace", letterSpacing:"0.12em", color:"#C0392B", textTransform:"uppercase", marginBottom:10 }}>Critical findings</div>
              {fails.map((f,i)=><div key={i} style={{ display:"flex", gap:8, marginBottom:7, alignItems:"flex-start" }}><div style={{ width:5,height:5,borderRadius:"50%",background:"#E24B4A",marginTop:7,flexShrink:0 }}/><span style={{ fontSize:13,color:"#4A4440",lineHeight:1.6 }}>{f}</span></div>)}
            </div>
          )}
          {extends_.length>0&&(
            <div style={{ background:"#F0FAF6", border:"0.5px solid #9FE1CB", borderRadius:8, padding:"16px 18px" }}>
              <div style={{ fontSize:9, fontFamily:"monospace", letterSpacing:"0.12em", color:"#0F6E56", textTransform:"uppercase", marginBottom:10 }}>What becomes possible</div>
              {extends_.map((e,i)=><div key={i} style={{ display:"flex", gap:8, marginBottom:7, alignItems:"flex-start" }}><div style={{ width:5,height:5,borderRadius:"50%",background:"#1D9E75",marginTop:7,flexShrink:0 }}/><span style={{ fontSize:13,color:"#4A4440",lineHeight:1.6 }}>{e}</span></div>)}
            </div>
          )}
        </div>
      )}

      <div style={{ marginTop:28, background:"#1A1714", borderRadius:8, padding:"18px 22px", display:"flex", alignItems:"center", justifyContent:"space-between", animation:`fI 0.55s ease 0.58s both` }}>
        <div>
          <div style={{ fontSize:9, fontFamily:"monospace", letterSpacing:"0.12em", color:"#C4A962", textTransform:"uppercase", marginBottom:5 }}>Recommended next step</div>
          <div style={{ fontSize:14, color:"#EDE8DC", lineHeight:1.6 }}>Discovery complete. Present this report to the client and scope the build engagement.</div>
        </div>
        <div style={{ textAlign:"right", flexShrink:0, marginLeft:20 }}>
          <div style={{ fontSize:11, color:"#8A8278", fontFamily:"monospace" }}>Phil Fenton</div>
          <div style={{ fontSize:11, color:"#C4A962", fontFamily:"monospace" }}>ProcessMind LLC</div>
        </div>
      </div>

      <div style={{ marginTop:20, textAlign:"center", animation:`fI 0.55s ease 0.65s both` }}>
        <span style={{ fontSize:11, color:"#8A8278", fontFamily:"monospace", fontStyle:"italic" }}>Every broken process has a solution. We find both.</span>
      </div>
    </div>
  );
}

export default function ProcessMindAudit() {
  const [phase, setPhase] = useState("opening");
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState({ client:"", industry:"", problem:"", steps:{} });
  const [draft, setDraft] = useState("");
  const taRef = useRef(null);

  useEffect(() => { if(taRef.current) taRef.current.focus(); }, [phase, currentStep]);

  const activeStep = STEPS[currentStep];

  const handleOpeningNext = () => {
    if(!data.client.trim()&&!data.industry.trim()) return;
    setPhase("steps"); setDraft("");
  };

  const handleStepNext = () => {
    setData(d=>({...d, steps:{...d.steps, [activeStep.id]: draft.trim()||null}}));
    setDraft("");
    if(currentStep<STEPS.length-1) setCurrentStep(s=>s+1);
    else setPhase("report");
  };

  const handleStepBack = () => {
    if(currentStep>0) { setCurrentStep(s=>s-1); setDraft(data.steps[STEPS[currentStep-1].id]||""); }
    else setPhase("opening");
  };

  const jumpToStep = (i) => {
    if(i<=currentStep) { setDraft(data.steps[STEPS[i].id]||""); setCurrentStep(i); }
  };

  const handleReset = () => { setPhase("opening"); setCurrentStep(0); setData({client:"",industry:"",problem:"",steps:{}}); setDraft(""); };

  const handleKeyDown = (e) => {
    if(e.key==="Enter"&&(e.metaKey||e.ctrlKey)) { e.preventDefault(); if(phase==="opening") handleOpeningNext(); else handleStepNext(); }
  };

  if(phase==="report") return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;1,300&family=DM+Mono&family=DM+Sans:wght@300;400;500&display=swap');*{box-sizing:border-box;margin:0;padding:0;}`}</style>
      <div style={{ minHeight:"100vh", background:"#F4F0E8" }}><ReportView data={data} onReset={handleReset}/></div>
    </>
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300&family=DM+Mono&family=DM+Sans:wght@300;400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        textarea{resize:none;outline:none;font-family:'DM Sans',sans-serif;font-size:15px;line-height:1.7;color:#1A1714;background:transparent;border:none;width:100%;}
        textarea::placeholder{color:#C4BEB4;}
        input{outline:none;font-family:'DM Sans',sans-serif;font-size:15px;color:#1A1714;background:transparent;border:none;width:100%;}
        input::placeholder{color:#C4BEB4;}
        @keyframes fI{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
      `}</style>
      <div style={{ minHeight:"100vh", background:"#F4F0E8", display:"flex", flexDirection:"column" }}>

        {/* Nav */}
        <div style={{ borderBottom:"0.5px solid #D4CEC4", padding:"14px 28px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:26, height:26, borderRadius:"50%", border:"1.5px solid #C4A962", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span style={{ fontFamily:"Georgia,serif", fontSize:8, fontWeight:700, color:"#1A1714" }}>pm</span>
            </div>
            <div>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:600, fontSize:14, color:"#1A1714", lineHeight:1 }}>ProcessMind</div>
              <div style={{ fontSize:8, fontFamily:"monospace", letterSpacing:"0.18em", color:"#C4A962", textTransform:"uppercase", marginTop:2 }}>Discovery Session</div>
            </div>
          </div>
          {phase==="steps"&&<div style={{ fontSize:10, fontFamily:"monospace", color:"#8A8278", letterSpacing:"0.06em" }}>Step {currentStep+1} of {STEPS.length} · Cmd+Enter to continue</div>}
        </div>

        {/* Opening */}
        {phase==="opening"&&(
          <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", padding:"40px 28px" }}>
            <div style={{ maxWidth:520, width:"100%", animation:"fI 0.65s ease forwards" }}>
              <div style={{ fontSize:9, fontFamily:"monospace", letterSpacing:"0.16em", color:"#C4A962", textTransform:"uppercase", marginBottom:14 }}>New engagement</div>
              <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontStyle:"italic", fontSize:40, color:"#1A1714", lineHeight:1.1, marginBottom:28 }}>Tell me about<br/>the engagement.</h1>
              <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
                {[{label:"Client or business",key:"client",ph:"e.g. Art and T-shirt business"},{label:"Industry",key:"industry",ph:"e.g. Creative services, retail"},{label:"Presenting problem",key:"problem",ph:"What did they say was broken?"}].map(f=>(
                  <div key={f.key}>
                    <label style={{ display:"block", fontSize:9, fontFamily:"monospace", letterSpacing:"0.1em", textTransform:"uppercase", color:"#8A8278", marginBottom:5 }}>{f.label}</label>
                    <div style={{ borderBottom:"1px solid #D4CEC4", paddingBottom:7 }}>
                      <input type="text" placeholder={f.ph} value={data[f.key]} onChange={e=>setData(d=>({...d,[f.key]:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&handleOpeningNext()}/>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={handleOpeningNext} style={{ marginTop:28, background:"#1A1714", color:"#F4F0E8", border:"none", padding:"12px 24px", fontSize:11, fontFamily:"monospace", letterSpacing:"0.1em", textTransform:"uppercase", cursor:"pointer", display:"flex", alignItems:"center", gap:8, borderRadius:4 }}>
                Begin session <span style={{ opacity:0.6 }}>→</span>
              </button>
            </div>
          </div>
        )}

        {/* Steps */}
        {phase==="steps"&&(
          <div style={{ flex:1, display:"flex" }}>
            <div style={{ width:76, borderRight:"0.5px solid #D4CEC4", padding:"28px 0", display:"flex", flexDirection:"column", alignItems:"center", gap:20 }}>
              {STEPS.map((step,i)=><StepDot key={step.id} step={step} active={i===currentStep} done={data.steps[step.id]!==undefined&&i<currentStep} onClick={()=>jumpToStep(i)}/>)}
            </div>
            <div style={{ flex:1, padding:"36px 44px", maxWidth:660 }}>
              <div key={activeStep.id} style={{ animation:"fI 0.45s ease forwards" }}>
                <div style={{ display:"flex", alignItems:"baseline", gap:14, marginBottom:6 }}>
                  <span style={{ fontFamily:"monospace", fontSize:10, color:"#C4A962", letterSpacing:"0.12em" }}>STEP {activeStep.number}</span>
                  <span style={{ fontFamily:"monospace", fontSize:10, color:"#8A8278", letterSpacing:"0.1em", textTransform:"uppercase" }}>{activeStep.name}</span>
                </div>
                <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:300, fontStyle:"italic", fontSize:34, color:"#1A1714", lineHeight:1.1, marginBottom:16 }}>{activeStep.question}</h2>
                <p style={{ fontSize:14, color:"#4A4440", lineHeight:1.8, marginBottom:28, maxWidth:500 }}>{activeStep.prompt}</p>
                <div style={{ borderLeft:"2px solid #D4CEC4", paddingLeft:18, marginBottom:24, minHeight:110 }}>
                  <textarea ref={taRef} rows={5} placeholder="Type or speak your observations..." value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={handleKeyDown}/>
                </div>
                {activeStep.hint&&(
                  <div style={{ fontSize:12, color:"#8A8278", fontStyle:"italic", marginBottom:24, display:"flex", gap:8 }}>
                    <span style={{ color:"#C4A962", flexShrink:0 }}>→</span>{activeStep.hint}
                  </div>
                )}
                <div style={{ display:"flex", gap:10, alignItems:"center", flexWrap:"wrap" }}>
                  <button onClick={handleStepNext} style={{ background:"#1A1714", color:"#F4F0E8", border:"none", padding:"11px 22px", fontSize:11, fontFamily:"monospace", letterSpacing:"0.1em", textTransform:"uppercase", cursor:"pointer", display:"flex", alignItems:"center", gap:8, borderRadius:4 }}>
                    {currentStep<STEPS.length-1?"Next step":"Generate report"} <span style={{ opacity:0.6 }}>→</span>
                  </button>
                  <button onClick={handleStepBack} style={{ background:"transparent", color:"#8A8278", border:"0.5px solid #D4CEC4", padding:"11px 16px", fontSize:11, fontFamily:"monospace", letterSpacing:"0.08em", textTransform:"uppercase", cursor:"pointer", borderRadius:4 }}>← Back</button>
                  {draft.trim()===""&&currentStep<STEPS.length-1&&(
                    <button onClick={handleStepNext} style={{ background:"transparent", color:"#8A8278", border:"none", fontSize:11, fontFamily:"monospace", letterSpacing:"0.06em", cursor:"pointer", padding:"11px 0" }}>Skip</button>
                  )}
                </div>
                <div style={{ marginTop:20, fontSize:11, color:"#C4BEB4", fontFamily:"monospace" }}>
                  {data.client&&<span style={{ color:"#8A8278" }}>{data.client}</span>}
                  {data.client&&data.industry&&<span> · </span>}
                  {data.industry&&<span style={{ color:"#8A8278" }}>{data.industry}</span>}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
