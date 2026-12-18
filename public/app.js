const $ = (s) => document.querySelector(s);
const modal = $("#modalBackdrop"), modalTitle=$("#modalTitle"), modalText=$("#modalText"), modalBody=$("#modalBody");
$("#year").textContent = new Date().getFullYear();
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$("#mainNav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("open")));

function openModal(title, text, body="") {
  modalTitle.textContent=title; modalText.textContent=text; modalBody.innerHTML=body; modal.hidden=false;
}
function closeModal(){modal.hidden=true}
$("#modalClose").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});

document.querySelectorAll("[data-open]").forEach(btn=>btn.addEventListener("click",()=>{
  const signup=btn.dataset.open==="signup";
  openModal(signup?"Create your NEXORA workspace":"Welcome back","Account registration and secure login are not connected yet.",
    `<label class="form-label">Email address</label><input class="demo-field" type="email" placeholder="you@example.com" disabled><label class="form-label">Password</label><input class="demo-field" type="password" placeholder="Available after authentication setup" disabled><button class="btn btn-primary full" disabled>${signup?"Create account":"Log in"}</button><div class="demo-output">This is a visual preview. No credentials are collected or stored.</div>`);
}));
const toolInfo={
 chat:["AI Super Chat","Ask questions, brainstorm and organize your thoughts."],
 writing:["AI Writer","Prepare a draft, caption, outline or email."],
 image:["Image Studio","Describe a visual concept and plan an image-generation workflow."],
 video:["Video Creator","Turn a concept into a video outline and shot list."],
 voice:["Voice Studio","Prepare narration text and a voice-production brief."],
 code:["Code Assistant","Describe a coding task and plan a solution."],
 study:["Study Companion","Explore a topic and create a revision outline."],
 translate:["Translator","Prepare text for translation and language refinement."]
};
document.querySelectorAll("[data-tool-open]").forEach(btn=>btn.addEventListener("click",()=>{
 const key=btn.dataset.toolOpen, info=toolInfo[key];
 openModal(info[0],info[1],`<textarea class="demo-field" rows="4" placeholder="Write your idea here..." id="toolPrompt"></textarea><button class="btn btn-primary full" id="demoAction">Prepare request</button><div id="toolResult" class="demo-output" hidden></div><div class="demo-output">Provider status: <b>Not connected</b>. This preview does not generate AI content or send your text to an external service.</div>`);
 $("#demoAction").addEventListener("click",()=>{
   const val=$("#toolPrompt").value.trim(), out=$("#toolResult");
   out.hidden=false;
   out.textContent=val ? `Your ${info[0]} request is ready to connect. Add a supported provider on the secure server to process it.` : "Please enter an idea first.";
 });
}));
document.querySelectorAll("[data-plan]").forEach(btn=>btn.addEventListener("click",()=>openModal(`${btn.dataset.plan} plan`,`The ${btn.dataset.plan} plan is a pricing preview only. Checkout and subscription management have not been connected.`,`<div class="demo-output">No payment will be taken. Before launch, connect an eligible payment provider, hosted checkout and verified webhooks.</div>`)));
$("#adminLink").addEventListener("click",e=>{e.preventDefault();openModal("Admin dashboard preview","Illustrative dashboard only. Secure admin authentication and live database data are not connected.",`<div class="admin-stats"><div>Registered users<b>—</b></div><div>Active plans<b>—</b></div><div>Monthly revenue<b>—</b></div><div>AI requests<b>—</b></div></div><div class="demo-output">Live analytics will appear after database, authentication, billing and authorization are implemented.</div>`)});
