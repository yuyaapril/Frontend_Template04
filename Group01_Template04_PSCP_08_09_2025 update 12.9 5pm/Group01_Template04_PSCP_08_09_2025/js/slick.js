$(document).ready(function () {

  $('.sc-mv.cate .slick-container').slick({
    dots: true
  });

  var $slider = $('.slider');

  // Init slick
  $slider.slick({

    arrows: false, // hide default arrows
    autoplay: true,
    autoplaySpeed: 2000
  });

  // Custom arrows
  $('.arrow.left').on('click', function () {
    $slider.slick('slickPrev');
  });

  $('.arrow.right').on('click', function () {
    $slider.slick('slickNext');
  });

});