
 function sayHello() {
      alert("Thank you for visiting my portfolio!");
    }

let lastScroll = 0;
const header = document.querySelector("header");

// detect scroll
window.addEventListener("scroll", () => {
  let currentScroll = window.pageYOffset;

  if (currentScroll > lastScroll && currentScroll > 100) {
    
    header.style.top = "-150px"; 
  } else {
    
    header.style.top = "0";
  }

  lastScroll = currentScroll;
});
