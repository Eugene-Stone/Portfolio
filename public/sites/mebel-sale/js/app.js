$(document).ready(function () {
	// Definition of browser
	if (bowser.mac){$("html").addClass("mac-os");}
	if (bowser.windows){$("html").addClass("win-os");}
	if (bowser.safari){$("html").addClass("safari");}
	if (bowser.chrome){$("html").addClass("chrome");}
	if (bowser.msie){$("html").addClass("int-expl");}
	if (bowser.gecko){$("html").addClass("mozz");}
	if (/Edge/.test(navigator.userAgent)) {$("html").addClass("edge");}
	// Definition of browser END

	$(".preloader").delay(20).fadeOut();
	setTimeout(function(){
		$("body").addClass("page-loaded");
	}, 50);

	
	// Bootstrap Modal
	$('.modal').modal({
		show: false
	});


	// Cust select
	$(".cust-sel").each(function () {
		var thisParent  = $(this);
		var custSel  = $(this).find('select');

		custSel.select2({
			dropdownParent: thisParent,
			minimumResultsForSearch: 100,
		});
	});
	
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




	// The PopUp Manager FancyBox  data-fancybox-group="prod_photo"
	// Documentation: http://fancybox.net/howto
	$(".prod-photo").fancybox();

	$(document).on("click", ".fancybox-inner", function (e) {
		$(this).siblings(".fancybox-next").trigger("click");
	});



	$(".category-itm").click(function() {
		if ($(this).hasClass("on")) {
			$(this).removeClass("on");
			$(this).find(".category-itm-lst").slideUp("on");
		} else {
			$(this).addClass("on");
			$(this).find(".category-itm-lst").slideDown("on");
		}
	});


	$(".tabs__caption").on("click","li", function (event) {
		if ($(this).hasClass("on")) {
			$(this).removeClass("on");
			$(this).parents(".tabs__caption").removeClass("open");
		} else {
			if ($(this).hasClass("active")) {
				$(this).addClass("on");
				$(this).parents(".tabs__caption").addClass("open");
			} else {
				$(".tabs__caption li").removeClass("on");
				//$(this).addClass("on");
				$(this).parents(".tabs__caption").removeClass("open");
			}
		}
	});
	

	// Custom Tabs ========
	function showTab(el) {
		setTimeout(function () {
			el.closest('.wrap-tabs')
			.find('.tabs__content')
			.eq(el.index()).addClass('active')
			.siblings().removeClass('active');
		}, 100);
		el.closest('.wrap-tabs')
		.find('.tabs__content')
	}
	$(document).on('click', '.wrap-tabs > .tabs__caption-wrap li:not(.active)', function (e) {
		//e.preventDefault();
		showTab($(this));
		$(this).addClass('active').siblings().removeClass('active');
	});


	function showTabSub(el) {
		setTimeout(function () {
			el.closest('.wrap-sub-tabs')
			.find('.sub-tabs_content')
			.eq(el.index()).addClass('active')
			.siblings().removeClass('active');
		}, 100);
		el.closest('.wrap-sub-tabs')
		.find('.sub-tabs_content')
	}
	$(document).on('click', '.wrap-sub-tabs > .sub-tabs__caption-wrap li:not(.active)', function (e) {
		//e.preventDefault();
		showTabSub($(this));
		$(this).addClass('active').siblings().removeClass('active');
	});
	// Custom Tabs END ========





	// Media
	if ($(window).width() >= 768) {


	} else {


	}
	// Media END

});
// Document ready END










$(document).mouseup(function (e) {


});