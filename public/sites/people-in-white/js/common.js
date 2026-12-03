$(document).ready(function() {

	// Slider OWL-2
	$(".main-slider").owlCarousel({
		items : 1,
		nav : true,
		navText : "",
		loop : true,
		autoplay : true,
		autoplayHoverPause : true,
		fluidSpeed : 1700,
		autoplaySpeed : 1700,
		navSpeed : 1700,
		dotsSpeed : 1700,
		dragEndSpeed : 1700
	});

	// EqualHeight - Equal Height Columns
	var eqElement = ".footer .f-item"
	$(window).load(function(){equalheight(eqElement);}).resize(function(){equalheight(eqElement);});


	// Animation
	$(".top-line").animated("fadeInDown");
	$(".main-slider, .title-box, .f-item").animated("zoomIn");
	$(".l-bar").animated("fadeInLeft");
	$(".salon-descr p").animated("fadeInRightBig");
	$(".discount a").animated("fadeInDown");
	$(".info-block > p").animated("fadeInRightBig");
	$(".publ-item, .review-item").animated("fadeInRightBig");
	$(".publ-wrap .button-wrap").animated("fadeInUp");
	

	// The Animation When Viewing The Section
	$(".bestsellers").waypoint(function() {

		$(".bestsellers .product-item").each(function(index) {
			var ths = $(this);
			setInterval(function() {
				ths.addClass("on");
			}, 400*index);
		});

	}, {
		offset : "20%"
	});

	// The Animation When Viewing The Section
	$(".sale").waypoint(function() {

		$(".sale .product-item").each(function(index) {
			var ths = $(this);
			setInterval(function() {
				ths.addClass("on");
			}, 400*index);
		});

	}, {
		offset : "20%"
	});

});