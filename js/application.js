$(document).ready(function(){  
  // Mobile Checkbox add class to the body
  $('#toggle_nav').change(function() {
    if ($(this).is(':checked')) {
      $('body').addClass('navi_open');
    } else {
      $('body').removeClass('navi_open');
    }
  });

	// fancy scroll button with 100px offset at the top
	$(function() {
		$('a[href*="#"]:not([href="#"])').click(function() {
			if (location.pathname.replace(/^\//,'') == this.pathname.replace(/^\//,'') && location.hostname == this.hostname) {
				var target = $(this.hash);
				target = target.length ? target : $('[name=' + this.hash.slice(1) +']');
				if (target.length) {
					$('html, body').animate({
						scrollTop: target.offset().top - 100 // 100px offset at the top
					}, 1000);
					return false;
				}
			}
		});
	});
  
  // Toggle popup
  var $popup_trigger = $('.popup_toggle');
  var $popup_close = $('.popup_wrap .close_btn');

  $popup_trigger.on('click', function () {
    var $popup_location = $(this).attr('href');

    $('.popup_wrap').removeClass('active_pop');
    $('.popup_wrap' + $popup_location).addClass('active_pop');
    $('body').css('overflow-y', 'hidden');
    $('html').css('overflow-y', 'hidden');
  });

  $popup_close.on('click', function () {
    $(this).closest('.popup_wrap').removeClass('active_pop');
    $('body').css('overflow-y', '');
    $('html').css('overflow-y', '');
  });
});

var experience = {
  page : null,
  resize: null,
  init : function(){
    if($('#lines').length){
      this.setLines();
    }
  },
  setLines : function(){
    var self = this;
    this.canvas = document.getElementById('lines');
    var ctx = this.canvas.getContext('2d'),
        color = '#000';

    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.canvas.style.display = 'block';
    ctx.fillStyle = color;
    ctx.lineWidth = .1;
    ctx.strokeStyle = color;

    this.resize = function(){
      self.canvas.width = window.innerWidth;
      self.canvas.height = window.innerHeight;
      ctx.fillStyle = color;
      ctx.lineWidth = .1;
      ctx.strokeStyle = color;
    };

    $(window).on('resize', this.resize);

    var mousePosition = {
      x: 0.3 * self.canvas.width,
      y: 0.3 * self.canvas.height
    };

    var dots = {
      nb: 250,
      distance: 80,
      d_radius: 150,
      array: []
    };

    function Dot(){
      this.x = Math.random() * self.canvas.width;
      this.y = Math.random() * self.canvas.height;
      this.vx = -.5 + Math.random();
      this.vy = -.5 + Math.random();
      this.radius = Math.random();
    }

    Dot.prototype.create = function(){
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
      ctx.fill();
    };

    Dot.animate = function(){
      for(let i = 0; i < dots.nb; i++){
        let dot = dots.array[i];

        if(dot.y < 0 || dot.y > self.canvas.height){
          dot.vy = - dot.vy;
        }
        if(dot.x < 0 || dot.x > self.canvas.width){
          dot.vx = - dot.vx;
        }
        dot.x += dot.vx;
        dot.y += dot.vy;
      }
    };

    // Removed Dot.line function (no lines will be drawn)

    function createDots(){
      ctx.clearRect(0, 0, self.canvas.width, self.canvas.height);

      if(dots.array.length < 1) {
        for(let i = 0; i < dots.nb; i++){
          dots.array.push(new Dot());
        }
      }

      for(let i = 0; i < dots.nb; i++){
        dots.array[i].create();
      }

      // Dot.line(); // Removed line drawing
      Dot.animate();
    }

    $('#experience').on('mousemove mouseleave', function(e){
      if(e.type === 'mousemove'){
        mousePosition.x = e.clientX;
        mousePosition.y = e.clientY;
      } else if(e.type === 'mouseleave'){
        mousePosition.x = self.canvas.width / 2;
        mousePosition.y = self.canvas.height / 2;
      }
    });

    this.interval = setInterval(createDots, 1000 / 30);
  },

  destroy : function() {
    if(this.interval) {
      clearInterval(this.interval);
    }
    if(this.resize){
      $(window).off('resize', this.resize);
    }
  }
};

$(document).ready(function() {
  experience.init();
});

  window.addEventListener('scroll', function () {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }
  });
