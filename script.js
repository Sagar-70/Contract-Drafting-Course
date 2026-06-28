/*==============================
    Sticky Navbar
==============================*/

window.addEventListener("scroll",()=>{

    const navbar=document.querySelector(".custom-navbar");

    navbar.classList.toggle("scrolled",window.scrollY>40);

});


const testimonialSwiper = new Swiper(".testimonialSwiper",{

    loop:true,

    speed:800,

    autoplay:{

        delay:3000,

        disableOnInteraction:false,

        pauseOnMouseEnter:true,

    },

    grabCursor:true,

    pagination:{

        el:".swiper-pagination",

        clickable:true,

    },

    breakpoints:{

        0:{

            slidesPerView:1,
            spaceBetween:15,

        },

        576:{

            slidesPerView:1.2,
            spaceBetween:18,

        },

        768:{

            slidesPerView:2,
            spaceBetween:20,

        },

        992:{

            slidesPerView:2.3,
            spaceBetween:22,

        },

        1200:{

            slidesPerView:2.8,
            spaceBetween:24,

        }

    }

});