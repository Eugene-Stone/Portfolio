$(document).ready(function() {
	
	//Main Form
	$( ".spinner" ).spinner({
		spin: function( event, ui ) {
			if ( ui.value > 50 ) {
				$( this ).spinner( "value", 0 );
				return false;
			} else if ( ui.value < 0 ) {
				$( this ).spinner( "value", 50 );
				return false;
			}
		}
	});


	// Stellar - Parallax Plugin
	// Documentation: https://github.com/markdalgleish/stellar.js
	// HTML: <div class="parallax" data-stellar-background-ratio="0.5"></div>
	$.stellar({
		horizontalScrolling: false,
		verticalOffset: 0
	});


	// The PopUp Manager FancyBox
	// Documentation: http://fancybox.net/howto
	// <a class="fancybox"><img src="image.jpg" /></a>
	// <a class="fancybox" data-fancybox-group="group"><img src="image.jpg" /></a>
	$(".fancybox").fancybox();


	$('.main-flexslider').flexslider({
		animation: "slide",
		direction: "vertical",
		controlsContainer: $(".custom-controls-container"),
		customDirectionNav: $(".custom-navigation a")
	});


	// Slider OWL-2
	// Documentation: http://www.owlcarousel.owlgraphic.com/index.html
	$(".review-carousel, .gallery-slider").owlCarousel({
		items : 1,
		nav : true,
		navText : "",
		loop : true,
		autoplay : true,
		autoplayHoverPause : true,
		fluidSpeed : 600,
		autoplaySpeed : 600,
		navSpeed : 600,
		dotsSpeed : 600,
		dragEndSpeed : 600
	});


	// Button Drop Down Menu
	$(".toggle-mnu, .gallery-btn-mnu").click(function() {
		$(".main-mnu").slideToggle();
	});

	// Button Drop Down Menu
	$(".toggle-mnu-light").click(function() {
		$(".main-mnu-bottom").slideToggle();
	});


	// Animation
	//Documentation: http://daneden.github.io/animate.css/
	$(".title-wrap, .logo-wrap, .gallery-item, .main-flexslider, .f-item, .rest-house-info-item, .flex-prev, .how-cook .container").animated("zoomIn");
	$(".head-soc-wrap, .shares-box").animated("fadeInLeftBig");
	$(".basket-wrap, .main-descr .container > p, .rest-house-descr .container > p, .how-it-works-item, .photo-wrap, .menu-descr .container > p").animated("fadeInRightBig");
	$(".main-top-line, .f-mnu").animated("fadeInDown");
	//$(".menu-info-item").animated("fadeInUp");
	$(".review-carousel").animated("rotateInDownLeft");
	

	// The Animation When Viewing The Section
	$(".main-info-wrap").waypoint(function() {

		$(".main-info-wrap .main-info-item").each(function(index) {
			var ths = $(this);
			setInterval(function() {
				ths.addClass("on");
			}, 200*index);
		});

	}, {
		offset : "60%"
	});


	// The Animation When Viewing The Section
	$(".menu-info-wrap").waypoint(function() {

		$(".menu-info-wrap .menu-info-item").each(function(index) {
			var ths = $(this);
			setInterval(function() {
				ths.addClass("on");
			}, 200*index);
		});

	}, {
		offset : "40%"
	});


	// Slider OWL-2
	$(".s-photo").owlCarousel({
		margin : 0,
		autoWidth : false,
		nav : true,
		navText : "" ,
		loop : true,
		autoplay : true,
		autoplayHoverPause : true,
		fluidSpeed : 600,
		autoplaySpeed : 600,
		navSpeed : 600,
		dotsSpeed : 600,
		dragEndSpeed : 600,
		responsiveClass:true,
		responsive:{
			0:{
				items:1,
				nav:false
			},
			600:{
				items:2,
				nav:false
			},
			800:{
				items:4,
			},
			1360:{
				items:4,
				nav:true,
				loop:true,
				margin : 0,
			}
		}
	});



});