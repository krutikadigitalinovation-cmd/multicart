function nextStep(current) {
  // Complete the current step
  document.querySelector(`#step-${current}`).classList.remove("active");
  document.querySelector(`#step-${current}`).classList.add("completed");
  document.querySelector(`#step-content-${current}`).classList.remove("active");

  // Activate next step
  document.querySelector(`#step-${current + 1}`).classList.add("active");
  document.querySelector(`#step-content-${current + 1}`).classList.add("active");
}

function prevStep(current) {
  // Remove active/completed from current step
  document.querySelector(`#step-${current + 1}`).classList.remove("active");
  document.querySelector(`#step-content-${current + 1}`).classList.remove("active");

  // Re-activate previous step
  document.querySelector(`#step-${current}`).classList.remove("completed");
  document.querySelector(`#step-${current}`).classList.add("active");
  document.querySelector(`#step-content-${current}`).classList.add("active");
}

var scrollTop = $(".scrollTop");
 
$(window).scroll(function () {
  var topPos = $(this).scrollTop();
 
  if (topPos > 100) {
    $(scrollTop).css("opacity", "1");
 
  } else {
    $(scrollTop).css("opacity", "0");
  }
 
});
 
$(scrollTop).click(function () {
  $('html, body').animate({
    scrollTop: 0
  }, 800);
  return false;
 
});

$(window).on("scroll", function () {
    if ($("header").length) {
      var headerScrollPos = 130;
      var sticky = $("header");
      if ($(window).scrollTop() > headerScrollPos) {
        sticky.addClass("sticky-fixed");
      } else if ($(this).scrollTop() <= headerScrollPos) {
        sticky.removeClass("sticky-fixed");
      }
    }
});

$('.hero-slider').slick({
    slidesToShow:1,
    slidesToScroll: 1,
    arrows:false,
    dots: true,
    infinite: true,
    autoplaySpeed: 3000,
    autoplay: false,
    pauseOnHover: false,
});

$('.testimonial-slider').slick({
    slidesToShow:1,
    slidesToScroll: 1,
    arrows:false,
    dots: true,
    infinite: true,
    centerMode: true,
    centerPadding: '550px',

    responsive: [
        {
            breakpoint: 1700,
            settings: {
                centerPadding: '400px',
            }
        },
        {
            breakpoint: 1365,
            settings: {
                centerPadding: '300px',
            }
        },
        {
            breakpoint: 1200,
            settings: {
                centerPadding: '200px',
            }
        },
        {
            breakpoint: 992,
            settings: {
                centerPadding: '100px',
            }
        },
        {
            breakpoint: 768,
            settings: {
                centerPadding: '50px',
            }
        },
        {
            breakpoint: 576,
            settings: {
                centerPadding: '10px',
            }
        },
    ]

});

$('.trending-slider').slick({
    slidesToShow:4,
    slidesToScroll: 1,
    arrows:true,
    dots: false,
    infinite: true,
    prevArrow: '<div class="slider-arrow prev-arrow"><i class="fa-solid fa-chevron-left"></i></div>',
    nextArrow: '<div class="slider-arrow next-arrow"><i class="fa-solid fa-chevron-right"></i></div>',

    responsive: [
        {
            breakpoint: 1200,
            settings: {
                slidesToShow:3,
            }
        },
        {
            breakpoint: 992,
            settings: {
                slidesToShow:2,
            }
        },
        {
            breakpoint: 576,
            settings: {
                slidesToShow:1,
            }
        },
    ]

});


$('.about-slider').slick({
    slidesToShow:3,
    slidesToScroll: 1,
    arrows:true,
    dots: false,
    infinite: true,
    prevArrow: '<div class="slider-arrow prev-arrow"><i class="fa-solid fa-chevron-left"></i></div>',
    nextArrow: '<div class="slider-arrow next-arrow"><i class="fa-solid fa-chevron-right"></i></div>',
    responsive: [
       
        {
            breakpoint: 576,
            settings: {
                slidesToShow:1,
            }
        },
    ]
});

$('.blogs-slider').slick({
    slidesToShow:3,
    slidesToScroll: 1,
    arrows:true,
    dots: false,
    infinite: true,
    prevArrow: '<div class="slider-arrow prev-arrow"><i class="fa-solid fa-chevron-left"></i></div>',
    nextArrow: '<div class="slider-arrow next-arrow"><i class="fa-solid fa-chevron-right"></i></div>',
    responsive: [
        {
            breakpoint: 1200,
            settings: {
                slidesToShow:2,
            }
        },
        {
            breakpoint: 576,
            settings: {
                slidesToShow:1,
            }
        },
    ]
});





