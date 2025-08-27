const siteTop = 1; // Trigger on any scrolling
$(document).scroll(function () {
  const scrollPos = $(document).scrollTop();
  if (siteTop && scrollPos >= siteTop) {
    $('.site_header').addClass('scrolled');
  } else if (siteTop && scrollPos < siteTop) {
    $('.site_header').removeClass('scrolled');
  }
});
