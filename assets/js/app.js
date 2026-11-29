document.addEventListener("DOMContentLoaded",()=>{
  const toggle=document.querySelector(".menu-toggle");
  const nav=document.querySelector(".main-nav");
  const header=document.querySelector(".site-header");
  if(toggle&&nav){
    toggle.addEventListener("click",()=>{
      const open=nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded",String(open));
      toggle.setAttribute("aria-label",open?"Închide meniul":"Deschide meniul");
    });
    nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded","false");
      toggle.setAttribute("aria-label","Deschide meniul");
    }));
  }
  const year=document.getElementById("year");
  if(year)year.textContent=new Date().getFullYear();

  const updateHeader=()=>{
    if(header)header.classList.toggle("is-scrolled",window.scrollY>32);
    document.documentElement.style.setProperty("--scroll-progress",
      Math.min(1,window.scrollY/(document.documentElement.scrollHeight-window.innerHeight||1)));
  };
  updateHeader();
  window.addEventListener("scroll",updateHeader,{passive:true});

  const revealItems=document.querySelectorAll(".intro-grid,.feature-card,.gorj-content,.section-heading,.experience-list>a,.quote-band blockquote,.newsletter>div");
  if("IntersectionObserver" in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    document.body.classList.add("reveal-ready");
    revealItems.forEach((el,index)=>{
      el.classList.add("reveal");
      el.style.transitionDelay=(index%3)*75+"ms";
    });
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.12,rootMargin:"0px 0px -35px 0px"});
    revealItems.forEach(el=>observer.observe(el));
  }
});