window.addEventListener("load",()=>{
  document.getElementById("loader").style.display="none";
});

function orderProduct(product,btn){
  let qty=btn.parentElement.querySelector(".qty").value;
  let phone="2347030947776"; // Replace
  let message=`Hello IFEOMA PASTRIES, I would like to order ${qty} ${product}(s).`;
  let url=`https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url,"_blank");
}

window.addEventListener("scroll",()=>{
  document.querySelectorAll(".reveal").forEach(el=>{
    if(el.getBoundingClientRect().top<window.innerHeight-100){
      el.classList.add("active");
    }
  });
});