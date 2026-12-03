$(document).mouseup(function (e){ 

	// Button Drop Down Menu
	$(".main-mnu-btn").click(function() {
		$(".main-mnu-box").fadeIn();
		$(".home-mnu-box").fadeIn();
		//$(".top-mnu").slideToggle();
	});
	
	var div = $(".main-mnu-btn, .main-mnu-box, .home-mnu-box"); // тут указываем ID элемента
	if (!div.is(e.target) // если клик был не по нашему блоку
			&& div.has(e.target).length === 0) { // и не по его дочерним элементам
			$(".main-mnu-box, .home-mnu-box").fadeOut(); // скрываем его
	};


	// Header Location
	$(".ch-city").click(function() {
		$(".city-set").slideDown();
	});

	var div = $(".header-location"); // тут указываем ID элемента
	if (!div.is(e.target) // если клик был не по нашему блоку
			&& div.has(e.target).length === 0) { // и не по его дочерним элементам
			$(".city-set").slideUp(); // скрываем его
	};
	// Header Location END




	// Russia Map
	$("area").click(function() {
		$(this).toggleClass("on");
		$(".s-info").fadeIn(); return false;
	});

	var div = $(".s-info"); // тут указываем ID элемента
	if (!div.is(e.target) // если клик был не по нашему блоку
			&& div.has(e.target).length === 0) { // и не по его дочерним элементам
		$(".s-info").fadeOut(); // скрываем его
	}; // Russia Map END


});






$(document).ready(function() {
	// Custom scripts

	// Select
	$(function() {
		$( ".head-repair-s, .cust-select, .city-s, .spares, .all-russ, .view-prod, .date-sort, .u-phone-s, .u-region-s, .u-city-s, .msg-f-s")
		.selectmenu()
		.selectmenu( "menuWidget" )
		.addClass( "overflow" );
	});




	// Fixing The Top Line
	$(window).scroll(function() {
		if ($(this).scrollTop() > 1){
			$(".class_block").addClass("sticky");
		}
		else{
			$(".class_block").removeClass("sticky");
		}
	});
	

	// Triggering a script at a certain resolution
	if ($(window).width() <= 768) {
		$(".top-mnu a").click(function() {
			$(".toggle-mnu").removeClass("on");
			$(".top-mnu").slideToggle();
		});
	};


	// Scroll to the block .div by clicking on .scroll
	// Documentation: https://github.com/flesler/jquery.scrollTo
	$("a.scroll").click(function() {
		$.scrollTo($(".class_block"), 800, {
			offset: -90
		});
	});




	// Button Drop Down Menu
	$(".toggle-mnu").click(function() {
		$(this).toggleClass("on");
		$(".top-mnu").slideToggle();
	});

	// Button Down Until The Element
	$(".class_btn").click(function() {
		$("html, body").animate({ scrollTop: $(".class_block").height()+120 }, "slow");
		return false;
	});
	
	// Button Up
	$(".class_btn").click(function() {
		$("html, body").animate({ scrollTop: 0 }, "slow");
		return false;
	});
	

	// Sidebar in the footer does not go beyond the border of the document and increases its
	$(".class_block .toggle-mnu").click(function() {
		$("html, body").animate({ scrollTop: $(document).height() }, "slow");
		return false;
	});
	

	// Slider OWL-2
	// Documentation: http://www.owlcarousel.owlgraphic.com/index.html
	$(".slider").owlCarousel({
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



	// Ajax Form Submit
	// Documentation: http://api.jquery.com/jquery.ajax/
	$("#form").submit(function() {
		$.ajax({
			type: "POST",
			url: "mail.php",
			data: $(this).serialize()
		}).done(function() {
			alert("Спасибо за заявку!");
			setTimeout(function() {
				$.fancybox.close();
				// Or:
				$.magnificPopup.close();
				$("#form").trigger("reset");
			}, 1000);
		});
		return false;
	});
	


	// Stellar - Parallax Plugin
	// Documentation: https://github.com/markdalgleish/stellar.js
	// HTML: <div class="parallax" data-stellar-background-ratio="0.5"></div>
	$.stellar({
		horizontalScrolling: false,
		verticalOffset: 40
	});










		// Reload When Resize The Window

	//	$(window).resize(function(){
	//		window.setTimeout('location.reload()', 500);
	//	});



		// If the scale changes, the size of the background image is not changed

	//	function wResize() {
	//		$("Класс").css("min-height", $(window).height());
	//	};
	//	wResize();
	//	$(window).resize(function() {
	//		wResize()
	//	}); 



		//Chrome Smooth Scroll

	//	try {
	//		$.browserSelector();
	//		if($("html").hasClass("chrome")) {
	//			$.smoothScroll();
	//		}
	//	} catch(err) {
	//
	//	};
	//
	//	$("img, a").on("dragstart", function(event) { event.preventDefault(); });

});