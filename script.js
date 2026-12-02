$(document).ready(function () {
  // Update the copyright year automatically.
  $('#year').text(new Date().getFullYear());

  // Mobile navigation menu.
  $('.menu-toggle').on('click', function () {
    $('.nav-links').toggleClass('open');
  });

  // Print the resume or save it as a PDF using the browser print dialog.
  $('#print-page').on('click', function () {
    window.print();
  });
});
