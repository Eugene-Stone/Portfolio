$(document).ready(function() {

	// Scroll to the block .div by clicking on .scroll
	$(".mouse-icon, .head-descr .btn-basic").click(function() {
		$.scrollTo($(".main-mnu"), 700, {
			offset: 0
		});
	});


	// Animation
	$(".head-descr, h2").animated("zoomIn");
	$(".title-box p").animated("zoomIn");
	$(".sect-1 p").animated("fadeInUpBig");
	$(".main-head .logo-wrap").animated("fadeInDown");
	$(".featback-item").animated("fadeInRightBig");
	$(".adv-item").animated("fadeInRightBig");
	$(".pers-descr p").animated("fadeInLeftBig");
	$(".soc-wrap i").animated("rollIn");
	$(".cont-descr").animated("fadeInRightBig");
	$(".contact-form").animated("fadeInLeftBig");
	$(".f-item").animated("zoomIn");
	$("section .button-wrap").animated("fadeInUp");

	// Animation (Tour Page)
	$(".h-tour-info").animated("zoomIn");
	$(".tour-info, .route, .highlight-descr").animated("fadeInRightBig");
	$(".highlight-item img").animated("fadeInRightBig");

	// The Animation When Viewing The Section
	$(".sect-2").waypoint(function() {

		$(".sect-2 .tour-item").each(function(index) {
			var ths = $(this);
			setInterval(function() {
				ths.addClass("on");
			}, 400*index);
		});

	}, {
		offset : "20%"
	});
	// The Animation When Viewing The Section
	$(".sect-3").waypoint(function() {

		$(".sect-3 .guide-item").each(function(index) {
			var ths = $(this);
			setInterval(function() {
				ths.addClass("on");
			}, 250*index);
		});

	}, {
		offset : "20%"
	});

	// The Animation When Viewing The Section
	$(".facts-count").waypoint(function() {
		
		$({blurRadius: 5}).animate({blurRadius: 0}, {
			duration: 1200,
			easing: 'swing',
			step: function() {
				$(".count-item .count-f").css({
					"-webkit-filter": "blur("+this.blurRadius+"px)",
					"filter": "blur("+this.blurRadius+"px)"
				});
			}
		});
		var comma_separator_number_step = $.animateNumber.numberStepFactories.separator(' ');
		$(".count-item .count-f").each(function() {
			var tcount = $(this).data("count");
			$(this).animateNumber({ number: tcount,
				easing: 'easeInQuad',
				"font-size": "1.8125em",
				numberStep: comma_separator_number_step},
				1200);
		});
		this.destroy();

	}, {
		offset: '70%'
	});


	// Stellar - Parallax Plugin
	$.stellar({
		horizontalScrolling: false,
		verticalOffset: 40
	});


});