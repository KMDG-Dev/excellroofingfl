import Utils from './utils.class';
const siteTop = 1; // Trigger on any scrolling

(function ($) {
  const scrollOffset = $("header").height();
  const scrollSpeed = 750;

  $(document).on("scroll",  Utils.debounce(100, true, function () {
    const scrollPos = $(document).scrollTop();
    if (siteTop && scrollPos >= siteTop) {
      $('.site_header').addClass('scrolled');
    } else if (siteTop && scrollPos < siteTop) {
      $('.site_header').removeClass('scrolled');
    }
  }));

  if (location.hash) {
    setTimeout(function () {
      Utils.scrollToHash(location.hash, null, scrollOffset, scrollSpeed);
    }, 300);
  }

  $(window).on('hashchange', function (e) {
    Utils.log("Scroll to Section Ready");

    if (location.hash) {
      if (Utils.scrollToHash(location.hash, null, scrollOffset, scrollSpeed)) {
        e.preventDefault();
      }
    }
  });

  $('a').on('click', function (e) {
    let $el = $(this);

    if ($el.attr('href') && $el.attr('href').search('#') === 0) {
      let hash = $el[0].hash;

      if (Utils.scrollToHash(hash, null, scrollOffset, scrollSpeed)) {
        e.preventDefault();
      }
    }
  });

})(jQuery);
