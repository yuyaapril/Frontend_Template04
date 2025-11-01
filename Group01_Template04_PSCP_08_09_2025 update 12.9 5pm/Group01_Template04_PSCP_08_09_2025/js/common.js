$(document).ready(function () {
  
  //sidebar
  $('.burger-menu').click(function () {
    $(this).toggleClass('active-nav');
    $('.gnav').slideToggle()
  })
})