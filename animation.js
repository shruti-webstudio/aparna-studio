const style=document.createElement("style");
style.innerHTML=`.reveal{opacity:0;transform:translateY(35px);transition:opacity .8s ease,transform .8s ease}
.reveal.show{opacity:1;transform:translateY(0)}
img.reveal{transform:translateY(35px) scale(.98)}img.reveal.show{transform:translateY(0) scale(1)}`;
document.head.appendChild(style);
const items=document.querySelectorAll("h1,h2,h3,p,.card,.review,.box,img,.btn,details,.client,.info-card");
items.forEach((el,i)=>{el.classList.add("reveal");el.style.transitionDelay=(i%3)*0.08+"s";});
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{
if(entry.isIntersecting){entry.target.classList.add("show");observer.unobserve(entry.target);}
});},{threshold:0.12});
items.forEach(el=>observer.observe(el));
