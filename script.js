$(document).ready(function() {
  // Change nav link color on hover
  $("nav a").hover(
    function() { $(this).css("color", "yellow"); },
    function() { $(this).css("color", "white"); }
  );

  // Animate profile picture on click (only in Bio-data page)
  $(".profile-pic").click(function() {
    $(this).animate({
      width: "200px",
      opacity: 0.8
    }, 1000).animate({
      width: "150px",
      opacity: 1
    }, 1000);
  });
});
