// start Detect
window.onload = function() {
	(function() {
		const darkThemeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
		if (darkThemeMediaQuery.matches) {
			document.getElementById('html').classList.add('dark-theme');
			document.getElementById('html').classList.remove('light-theme');
			// document.body.classList.add('dark-theme');
			// document.body.classList.remove('light-theme');
		}
	}());

	function isTouchScreendevice() {
		return 'ontouchstart' in window || navigator.maxTouchPoints;
	};
	if(isTouchScreendevice()){
		//document.getElementById('html').className = 'touch';
		document.getElementById('html').classList.add('touch');
	}
	else { 
		//document.getElementById('html').className = 'no-touch';
		document.getElementById('html').classList.add('no-touch');
	}

	// Definition of browser
	setTimeout(function() {
		if (bowser.mac){$("html").addClass("mac-os");}
		if (bowser.windows){$("html").addClass("win-os");}
		if (bowser.safari){$("html").addClass("safari");}
		if (bowser.chrome){$("html").addClass("chrome");}
		if (bowser.msie){$("html").addClass("int-expl");}
		if (bowser.gecko){$("html").addClass("mozz");}
		if (/Edge/.test(navigator.userAgent)) {$("html").addClass("edge");}
	}, 25);
	// Definition of browser END

	// setTimeout(function() {
	// 	document.getElementById('preloader').style.display = 'none';
	// }, 50);
	$(".preloader").delay(50).fadeOut();

	setTimeout(function() {
		//document.getElementById('body').className = 'page-loaded';
		document.getElementById('body').classList.add('page-loaded');
	}, 500);

}; // window.onload
// start Detect END






$(document).ready(function () {
	// Cust select
	function custSel(){
		$(".cust-sel").each(function () {
			var thisParent  = $(this).children("span:not(.sel-title)");
			var custSel  = $(this).find('select');
			var thisAttr  = $(this).attr('data-placeholder');

			custSel.attr('data-placeholder', thisAttr);

			setTimeout(function(){
				custSel.select2({
					dropdownParent: thisParent,
					minimumResultsForSearch: 100,
					//multiple: true,
				});	
			}, 50);
		});
	}
	custSel();
	// Cust select END

	// Custom scrollbar
	setTimeout(function(){
		$(".height-limit").mCustomScrollbar({
			axis:"y",
			theme:"dark",
			scrollButtons:{enable:true}
		});

	}, 25);
	// Custom scrollbar

	// The PopUp Manager FancyBox data-fancybox="fancy_gallery"
	// Caption - data-caption="Caption #1"
	$(".fancybox").fancybox({
		wheel           : false,
		hash            : false,
		clickContent    : false,
		thumbs          : false,
		loop            : true,
		keyboard        : true,
		toolbar         : true,
		arrows          : true,
		autoFocus       : false,

		buttons: [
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
	// fancybox END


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
	$(document).on("click", ".toggle-btn", function (e) {
		if ($(this).hasClass("on")) {
			$(".toggle-btn").removeClass("on");
			$(".mnu-wrap").fadeOut();
			$(".mnu-wrap").removeClass("open");
			$("body").removeClass("mnu-open");
		} else {
			$(this).addClass("on");
			$(".mnu-wrap").fadeIn();
			//$(".mnu-wrap").css("display", "flex").hide().fadeIn();
			$(".mnu-wrap").addClass("open");
			$("body").addClass("mnu-open");
		}
	});


	// Carousel Slick
	function carouselWrap(){
		$(".carousel-wrap").each(function(){
			var carouselContainer = $(this);
			var carouselSlider = $(this).children('.carousel');
			var carouselSliderItm = carouselSlider.find('.carousel-itm');

			carouselSliderItm.first().addClass("start-slide");
			carouselSliderItm.clone().removeClass("start-slide").prependTo( carouselSlider );
			carouselSliderItm.clone().removeClass("start-slide").appendTo( carouselSlider );
			var carouselStart = carouselSliderItm.index();

			setTimeout(function(){

				carouselSlider.slick({
					rows: 0,
					initialSlide: carouselStart,
					speed: 600,
					autoplaySpeed: 5500,
					slidesToShow: 4,
					slidesToScroll: 1,
					infinite: true,
					focusOnSelect: true,
					dots: true,
					autoplay: true,
					appendArrows: carouselContainer.find(".slider-nav"),
					appendDots: carouselContainer.find(".dots-nav"),

					responsive: [
					{
						breakpoint: 1200,
						settings: {
							slidesToShow: 4,
						}
					},
					{
						breakpoint: 992,
						settings: {
							slidesToShow: 3,
						}
					},
					{
						breakpoint: 767,
						settings: {
							slidesToShow: 2,
						}
					},
					{
						breakpoint: 576,
						settings: {
							slidesToShow: 2,
						}
					}
					]

				});

			}, 5);
		});
	}
	carouselWrap();


















});
// Document ready END


