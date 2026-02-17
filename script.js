// CURSOR GLOW
const cursor = document.createElement("div");
cursor.classList.add("cursor");
document.body.appendChild(cursor);

document.addEventListener("mousemove", e=>{
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});


// SCROLL REVEAL
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll(){
  reveals.forEach(el=>{
    const top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// PAGE FADE TRANSITION
document.querySelectorAll("a").forEach(link=>{
  link.addEventListener("click", e=>{
    const href = link.getAttribute("href");
    if(href && !href.startsWith("#")){
      e.preventDefault();
      document.body.style.opacity = 0;
      setTimeout(()=> window.location = href, 300);
    }
  });
});