const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);

window.addEventListener('load',()=>document.body.classList.add('loaded'));

if(window.Lenis){
 const lenis=new Lenis({duration:1.05,smoothWheel:true,lerp:.09});
 function raf(t){lenis.raf(t);requestAnimationFrame(raf)} requestAnimationFrame(raf);
}

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach(e=>{e.style.opacity='0';e.style.transform='translateY(45px)';e.style.transition='opacity .9s cubic-bezier(.2,.8,.2,1),transform .9s cubic-bezier(.2,.8,.2,1)';io.observe(e)});
const revealStyle=document.createElement('style');revealStyle.textContent='.reveal.in{opacity:1!important;transform:none!important}';document.head.appendChild(revealStyle);

document.addEventListener('mousemove',e=>{
 const c=$('.cursor'),r=$('.cursor-ring'); if(c){c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';c.style.opacity=1;r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';r.style.opacity=1}
});
$$('a,button,.product-card').forEach(el=>el.addEventListener('mouseenter',()=>{const r=$('.cursor-ring');if(r){r.style.width='55px';r.style.height='55px'}}));
$$('a,button,.product-card').forEach(el=>el.addEventListener('mouseleave',()=>{const r=$('.cursor-ring');if(r){r.style.width='34px';r.style.height='34px'}}));

$$('[data-tilt]').forEach(el=>{
 el.addEventListener('mousemove',e=>{const b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;el.style.transform=`perspective(900px) rotateX(${y*-8}deg) rotateY(${x*12}deg) rotateZ(${x*2}deg)`});
 el.addEventListener('mouseleave',()=>el.style.transform='');
});

const form=$('#quoteForm');
form?.addEventListener('submit',e=>{
 e.preventDefault(); const d=new FormData(form);
 const subject=encodeURIComponent('Export enquiry — '+d.get('product'));
 const body=encodeURIComponent(`Name: ${d.get('name')}\nCompany: ${d.get('company')}\nProduct: ${d.get('product')}\nDestination: ${d.get('destination')}\n\nRequirement:\n${d.get('message')}`);
 location.href=`mailto:exports@chennaiharvest.in?subject=${subject}&body=${body}`;
});
