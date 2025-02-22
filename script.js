function showSidebar(){
    const sidebar = document.querySelector('.sidebar')
    sidebar.style.display = 'flex'
   }
   function hideSidebar(){
   const sidebar = document.querySelector('.sidebar')
   sidebar.style.display = 'none'
   }
   document.querySelectorAll('.sidebar a').forEach(link => {
 link.addEventListener('click', function () {
     hideSidebar(); // Call hideSidebar when a link is clicked
 });
   });

   var typed = new Typed("#typed-text", {
         strings: ["Frontend Dev", "Backend Dev", "Enjoy Learning!"], // Changeable Text
         typeSpeed: 100,  // Typing speed
         backSpeed: 50,   // Backspacing speed
         backDelay: 1000, // Delay before deleting
         startDelay: 500, // Delay before typing starts
         loop: true       // Repeat the animation infinitely
     });
     new Swiper('.card-wrapper', {
      loop: true,
      spaceBetween: 20,
      pagination: {
          el: '.swiper-pagination',
          clickable: true, // Allows clicking pagination dots
      },
      navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
      },
      breakpoints: {
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 }
      }
  });
//   AOS.init({
//     offset: 150, // Start animation when 150px inside viewport
//     duration: 800, // Smooth animation speed
//     easing: 'ease-in-out',
//     once: true // Animates only once
//   });
//   function updateAOS() {
//     AOS.init({
//         offset: window.innerWidth > 768 ? 1000 : 200,
//         duration: window.innerWidth > 768 ? 600 : 400,
//         easing: 'ease-out',
//     });
// }

// window.addEventListener("resize", updateAOS);
// updateAOS(); // Run once on page load
//   AOS.init({
//     duration: 1000, // Animation duration in milliseconds
//     easing: 'ease-out', // Easing style
//     offset: window.innerWidth < 768 ? 1000 : 200,
//     once: true, // Animation happens only once
//     mirror: false // Whether elements animate while scrolling back up
//   });

   