 // Slider Animation
 const slider = document.querySelector('.review-slider');
 let index = 0;

 setInterval(() => {
   index = (index + 1) % slider.children.length;
   slider.style.transform = `translateX(-${index * 100}%)`;
 }, 3000);

 // Counter Animation
 const counters = document.querySelectorAll('.number');
 counters.forEach(counter => {
   const updateCounter = () => {
     const target = +counter.getAttribute('data-target');
     const count = +counter.innerText;
     const increment = target / 200;

     if (count < target) {
       counter.innerText = Math.ceil(count + increment);
       setTimeout(updateCounter, 10);
     } else {
       counter.innerText = target;
     }
   };
   updateCounter();
 });