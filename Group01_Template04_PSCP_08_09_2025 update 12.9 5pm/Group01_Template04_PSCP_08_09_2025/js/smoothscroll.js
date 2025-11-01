$(document).ready(function () {
  
  $('.scrol-ttl a').on('click', function (e) {

    const target = $($(this).attr('href'));
    const headerHeight = $('header').outerHeight();

    if (target.length) {
      $('html, body').animate({
        scrollTop: target.offset().top - headerHeight
      }, '500');
    }

    e.preventDefault();
  })

})