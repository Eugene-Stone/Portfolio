$(document).ready(function () {
	function is_touch_enabled() { 
		return ( 'ontouchstart' in window ) ||  
		( navigator.maxTouchPoints > 0 ) ||  
		( navigator.msMaxTouchPoints > 0 ); 
	} 

	if( is_touch_enabled() ) { 
		$("html").addClass("touch");
	} 
	else { 
		$("html").addClass("no-touch");
	} 

	// Definition of browser
	if (bowser.mac){$("html").addClass("mac-os");}
	if (bowser.windows){$("html").addClass("win-os");}
	if (bowser.safari){$("html").addClass("safari");}
	if (bowser.chrome){$("html").addClass("chrome");}
	if (bowser.msie){$("html").addClass("int-expl");}
	if (bowser.gecko){$("html").addClass("mozz");}
	if (/Edge/.test(navigator.userAgent)) {$("html").addClass("edge");}
	// Definition of browser END

	$(".preloader").delay(50).fadeOut();
	setTimeout(function(){
		$("body").addClass("page-loaded");
	}, 150);


	// Bootstrap Modal
	$('.modal').modal({
		show: false
	});


	// Cust select
	function custSel(){
		$(".cust-sel").each(function () {
			var thisParent  = $(this);
			var custSel  = $(this).find('select');

			custSel.select2({
				dropdownParent: thisParent,
				minimumResultsForSearch: 100,
				//multiple: true,
			});
		});
	}
	custSel();
	// Cust select END


	// $("table").wrap("<div class='size-table-wrap'></div>");


	// Button Up, Help Button
	$(".btn-top").click(function() {
		$("html, body").animate({ scrollTop: 0 }, "slow");
		return false;
	});

	$(window).scroll(function(){
		if ( $(document).scrollTop() > 200 ) {
			$('.btn-top').fadeIn('fast');
			$('.btn-top').addClass('on');
			$('.main-head, .inner-head').addClass('fixed');

		} else {
			$('.btn-top').fadeOut('fast');
			$('.btn-top').removeClass('on');
			$('.main-head, .inner-head').removeClass('fixed');
		}
	});
	// Button Up END


	// Toggle menu
	$(".toggle-btn").click(function() {
		if ($(this).hasClass("on")) {
			$(".toggle-btn").removeClass("on");
			$(".mnu-wrap").fadeOut();
			$(".mnu-wrap").removeClass("open");
			$("body").removeClass("mnu-open");
		} else {
			$(this).addClass("on");
			$(".mnu-wrap").fadeIn();
			$(".mnu-wrap").addClass("open");
			$("body").addClass("mnu-open");
		}
	});


	$(".btn-discuss-wrap .btn").click(function() {
		$(".toggle-btn").removeClass("on");
		$(".mnu-wrap").fadeOut();
		$(".mnu-wrap").removeClass("open");
		$("body").removeClass("mnu-open");
	});

	

	$(".main-mnu").each(function () {
		$(this).find(".sub-mnu").before('<button type="button" class="btn-sub-mnu"></button>');
	});


	// The PopUp Manager FancyBox  data-fancybox-group="fancy_gallery" / data-fancybox="fancy_gallery"
	// Documentation: http://fancybox.net/howto
	$(".fancy-photo").fancybox({
		wheel           : false,
		hash            : false,
		clickContent    : false,
		thumbs          : false,
		loop            : true,
		keyboard        : true,
		toolbar         : true,
		arrows          : true,
		//animationEffect : true,

		buttons: [
			//"zoom",
			//"share",
			//"slideShow",
			//"fullScreen",
			//"download",
			"thumbs",
			"close",
		],

		touch: {
			vertical: false, // Allow to drag content vertically
			momentum: false // Continue movement after releasing mouse/touch when panning
		},
	});

	$(document).on("click", ".fancybox-slide .fancybox-content", function (e) {
		$(this).parents(".fancybox-inner").find(".fancybox-button--arrow_right").trigger("click");
	});


	// Custom Tabs ========
	$(".wrap-tabs").each(function () {
		var tabs__caption = $(this).children(".tabs__caption-wrap").find(".tabs__caption");
		var tabs__content = $(this).children(".tabs__content-wrap").children(".tabs__content");

		tabs__caption.on('click', 'li:not(.active)', function() {
			$(this).addClass('active').siblings().removeClass('active');
			tabs__content.removeClass('active').eq($(this).index()).addClass('active');
		});

		$(".tabs__caption-wrap").on("click",".tab-left", function (event) {
			tabs__caption.find("li.active").prev("li").trigger("click");
			disableArrows();
		});
		$(".tabs__caption-wrap").on("click",".tab-right", function (event) {
			tabs__caption.find("li.active").next("li").trigger("click");
			disableArrows();
		});
	});


	function disableArrows() {
		$(".tabs-nav").each(function() {
			var navParent = $(this);
			var	navLst = navParent.next("ul");

			if (navLst.find("li").first().hasClass("active")) {
				navParent.find(".tab-left").addClass("disabled");
			} else {
				navParent.find(".tab-left").removeClass("disabled");
			};

			if (navLst.find("li").last().hasClass("active")) {
				navParent.find(".tab-right").addClass("disabled");
			} else {
				navParent.find(".tab-right").removeClass("disabled");
			};
		});
	}
	setTimeout(disableArrows, 100);


	$(".tabs__content").on("click",".show-tabs__content-btn", function (event) {
		$(this).toggleClass("on");
		$(this).next(".tabs__content-inner").slideToggle();
	});
	// Custom Tabs END ========


	// Custom scrollbar (Если включить .wrapper не работает параллакс)
	setTimeout(function(){
		$(".height-limit").mCustomScrollbar({
			axis:"y",
			theme:"dark",
			scrollButtons:{enable:true}
		});

	}, 25);
	// Custom scrollbar


	function imgGallery(){
		$(".img-gallery-wrap").each(function(){
			var imgContainer = $(this);
			var imgGallery = $(this).find('.img-gallery');

			imgGallery.slick({
				slidesToShow: 1,
				slideToScroll: 1,
				speed: 600,
				fade: true,
				cssEase: 'linear',
				swipe: false,
				swipeToSlide: false,
				touchThreshold: 10,
				autoplay: true,
				autoplaySpeed: 3500,
				appendArrows: imgContainer.find(".slider-nav"),
				appendDots: imgContainer.find(".slider-nav"),
				responsive: [
					{
						breakpoint: 767,
						settings: {
							fade: false,
							swipe: true,
						}
					}
				]
			});

		});
	}
	imgGallery();



	// Media
	if ($("html").hasClass("touch")) {

	} else {

	}

	if ($(window).width() >= 992) {

	} else {

	}
	// Media END
});
// Document ready END
