const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav-links");
menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.textContent=open?"×":"☰";});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.textContent="☰";}));
document.getElementById("year").textContent=new Date().getFullYear();
const projectData={
 library:{kicker:"WEB APPLICATION · PHP / MYSQL",title:"Library Management System",description:"A library platform with admin and student modules for managing books, student records, reservations, returns and borrowing history.",tech:["PHP","MySQL","Admin & Student Modules"]},
 vending:{kicker:"DIGITAL LOGIC DESIGN · FSM",title:"Automata Vending Machine",description:"A vending-machine simulation that applies Finite State Machine concepts to model user inputs, state transitions and outputs in Proteus.",tech:["FSM","Proteus","Digital Logic"]},
 agency:{kicker:"CREATIVE DIGITAL AGENCY · WEBSITE",title:"Creative Digital Agency Website",description:"A responsive agency website presenting services, portfolio projects, team profiles and contact information, built with a Bootstrap-based frontend and a PHP contact component.",tech:["HTML","CSS","Bootstrap","JavaScript","PHP"]},
 hotel:{kicker:"AICT · DESKTOP APPLICATION",title:"Hotel Management System",description:"A Windows desktop application supporting room reservations, guest records, check-in/check-out, room services and billing workflows.",tech:["C#","Windows Forms",".NET Framework 4.5","SQL Server LocalDB"]},
 allocation:{kicker:"DATABASE MANAGEMENT SYSTEM",title:"Student Project Allocation System",description:"A database-driven allocation system using SQL Server, including queries, joins, stored procedures, functions, triggers and an ERD.",tech:["SQL Server","Stored Procedures","Functions","Triggers","ERD"]}
};
const projectModal=document.getElementById("projectModal");
document.querySelectorAll(".project-open").forEach(btn=>btn.addEventListener("click",()=>{const p=projectData[btn.dataset.project];document.getElementById("modalKicker").textContent=p.kicker;document.getElementById("modalTitle").textContent=p.title;document.getElementById("modalDescription").textContent=p.description;document.getElementById("modalTech").innerHTML=p.tech.map(t=>`<span>${t}</span>`).join("");projectModal.classList.add("open");projectModal.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");}));
const certModal=document.getElementById("certModal");
document.querySelectorAll(".cert-card").forEach(btn=>btn.addEventListener("click",()=>{document.getElementById("certLarge").src=btn.dataset.cert;certModal.classList.add("open");certModal.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");}));
document.getElementById("certLarge").addEventListener("click",()=>{const src=document.getElementById("certLarge").getAttribute("src");if(src)window.open(src,"_blank","noopener");});
function closeModals(){document.querySelectorAll(".modal.open").forEach(m=>{m.classList.remove("open");m.setAttribute("aria-hidden","true");});document.body.classList.remove("modal-open");}
document.querySelectorAll("[data-close]").forEach(el=>el.addEventListener("click",closeModals));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModals();});
