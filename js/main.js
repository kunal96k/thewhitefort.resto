if (typeof AOS !== 'undefined') {
	AOS.init({
		duration: 800,
		easing: 'slide'
	});
}

(function ($) {

	"use strict";

	$(window).stellar({
		responsive: true,
		parallaxBackgrounds: true,
		parallaxElements: true,
		horizontalScrolling: false,
		hideDistantElements: false,
		scrollProperty: 'scroll',
		horizontalOffset: 0,
		verticalOffset: 0
	});

	// Scrollax
	$.Scrollax();


	var fullHeight = function () {

		$('.js-fullheight').css('height', $(window).height());
		$(window).resize(function () {
			$('.js-fullheight').css('height', $(window).height());
		});

	};
	fullHeight();

	// loader
	var loader = function () {
		setTimeout(function () {
			if ($('#ftco-loader').length > 0) {
				$('#ftco-loader').removeClass('show');
			}
		}, 1);
	};
	loader();

	// ============================================================
	// MOBILE SLIDER VISIBILITY - Simplified and Robust
	// ============================================================
	function fixMobileSlider() {
		if ($(window).width() > 768) return;

		$('.home-slider .ftco-animate').each(function () {
			var el = $(this);
			el.addClass('ftco-animated fadeInUp');
			el.css({ 'opacity': '1', 'visibility': 'visible', 'transform': 'none' });
		});

		// Parallax reset for mobile
		$('.home-slider [data-scrollax], .home-slider [data-scrollax-parent]').css('transform', 'none');
	}

	var carousel = function () {
		$('.home-slider').owlCarousel({
			loop: true,
			autoplay: true,
			margin: 0,
			animateOut: 'fadeOut',
			animateIn: 'fadeIn',
			nav: false,
			autoplayHoverPause: false,
			items: 1,
			navText: ["<span class='ion-md-arrow-back'></span>", "<span class='ion-chevron-right'></span>"],
			responsive: {
				0: { items: 1, nav: false },
				600: { items: 1, nav: false },
				1000: { items: 1, nav: false }
			},
			onInitialized: fixMobileSlider,
			onTranslated: fixMobileSlider
		});
		$('.carousel-work').owlCarousel({
			autoplay: true,
			center: true,
			loop: true,
			items: 1,
			margin: 30,
			stagePadding: 0,
			nav: true,
			navText: ['<span class="ion-ios-arrow-back">', '<span class="ion-ios-arrow-forward">'],
			responsive: {
				0: {
					items: 1,
					stagePadding: 0
				},
				600: {
					items: 2,
					stagePadding: 50
				},
				1000: {
					items: 3,
					stagePadding: 100
				}
			}
		});

	};
	carousel();



	// Run immediately
	if ($(window).width() <= 768) {
		fixMobileSlider();
	}

	// Run again after owl carousel initializes and window loads
	$(window).on('load', function () {
		if ($(window).width() <= 768) {
			fixMobileSlider();
			setTimeout(fixMobileSlider, 500);
			setTimeout(fixMobileSlider, 1500);
		}
	});

	// Trigger on resize just in case
	$(window).resize(function () {
		if ($(window).width() <= 768) {
			fixMobileSlider();
		}
	});

	var scrollWindow = function () {
		var ticking = false;
		$(window).scroll(function () {
			if (!ticking) {
				window.requestAnimationFrame(function () {
					var st = $(window).scrollTop(),
						navbar = $('.ftco_navbar');

					if (st > 150) {
						if (!navbar.hasClass('scrolled')) {
							navbar.addClass('scrolled');
						}
					}
					if (st < 150) {
						if (navbar.hasClass('scrolled')) {
							navbar.removeClass('scrolled sleep');
						}
					}
					if (st > 350) {
						if (!navbar.hasClass('awake')) navbar.addClass('awake');
					}
					if (st < 350) {
						if (navbar.hasClass('awake')) {
							navbar.removeClass('awake');
							navbar.addClass('sleep');
						}
					}
					ticking = false;
				});
				ticking = true;
			}
		});
	};
	scrollWindow();


	var counter = function () {

		$('#section-counter').waypoint(function (direction) {

			if (direction === 'down' && !$(this.element).hasClass('ftco-animated')) {

				var comma_separator_number_step = $.animateNumber.numberStepFactories.separator(',')
				$('.number').each(function () {
					var $this = $(this),
						num = $this.data('number');
					console.log(num);
					$this.animateNumber(
						{
							number: num,
							numberStep: comma_separator_number_step
						}, 7000
					);
				});

			}

		}, { offset: '95%' });

	}
	counter();

	var contentWayPoint = function () {
		var i = 0;
		$('.ftco-animate').waypoint(function (direction) {

			if (direction === 'down' && !$(this.element).hasClass('ftco-animated')) {

				i++;

				$(this.element).addClass('item-animate');
				setTimeout(function () {

					$('body .ftco-animate.item-animate').each(function (k) {
						var el = $(this);
						setTimeout(function () {
							var effect = el.data('animate-effect');
							if (effect === 'fadeIn') {
								el.addClass('fadeIn ftco-animated');
							} else if (effect === 'fadeInLeft') {
								el.addClass('fadeInLeft ftco-animated');
							} else if (effect === 'fadeInRight') {
								el.addClass('fadeInRight ftco-animated');
							} else {
								el.addClass('fadeInUp ftco-animated');
							}
							el.removeClass('item-animate');
						}, k * 50, 'easeInOutExpo');
					});

				}, 100);

			}

		}, { offset: '95%' });
	};
	contentWayPoint();

	// navigation
	var OnePageNav = function () {
		$(".smoothscroll[href^='#'], #ftco-nav ul li a[href^='#']").on('click', function (e) {
			e.preventDefault();

			var hash = this.hash,
				navToggler = $('.navbar-toggler');
			$('html, body').animate({
				scrollTop: $(hash).offset().top
			}, 700, 'easeInOutExpo', function () {
				window.location.hash = hash;
			});


			if (navToggler.is(':visible')) {
				navToggler.click();
			}
		});
		$('body').on('activate.bs.scrollspy', function () {
			console.log('nice');
		})
	};
	OnePageNav();


	// magnific popup
	var isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || $(window).width() <= 768;
	$('.image-popup').magnificPopup({
		type: 'image',
		closeOnContentClick: true,
		closeBtnInside: true,
		fixedContentPos: !isMobile,  // Fix scroll-lock bug on mobile
		mainClass: 'mfp-no-margins mfp-with-zoom',
		gallery: {
			enabled: true,
			navigateByImgClick: true,
			preload: [0, 1]
		},
		image: {
			verticalFit: true,
			titleSrc: ''
		},
		zoom: {
			enabled: !isMobile,
			duration: 300
		},
		callbacks: {
			close: function () {
				// Ensure page scroll is restored on mobile after popup closes
				$('html, body').css({ overflow: '', height: '', position: '', width: '', top: '' });
			}
		}
	});

	$('.popup-youtube, .popup-vimeo, .popup-gmaps').magnificPopup({
		disableOn: 700,
		type: 'iframe',
		mainClass: 'mfp-fade',
		removalDelay: 160,
		preloader: false,

		fixedContentPos: false
	});


	$('.appointment_date').datepicker({
		'format': 'm/d/yyyy',
		'autoclose': true
	});

	$('.appointment_time').timepicker();




})(jQuery);

