// Smooth scroll
let isScrolling = false;
let currentSection = 0;
const sections = $('section');

$(window).on('wheel', function (e) {
    if (isScrolling) return;
    isScrolling = true;

    if (e.originalEvent.deltaY > 0) {
        if (currentSection < sections.length - 1) currentSection++; 
    }else {
            if (currentSection > 0) currentSection--;
        }

        $("html, body").animate({
            scrollTop: $(sections[currentSection]).offset().top
        }, 700, function () {
            isScrolling = false;
        });
})

// Menu (future: bisa dipakai untuk buka side nav)
$('.menu').on('click', function () {
    alert("Menu clicked! (bisa diarahkan ke navigation popup)");
});

// Deteksi scroll
$(window).on('scroll', function (){
    let scrollY = $(this).scrollTop();
    let heroHeight = $('.hero').height();

    if(scrollY > heroHeight / 2){
        $('.hero h1').addClass('hide');
    }else{
        $('.hero h1').removeClass('hide');
    }
})

// Hero cursor follow
    $('#introText').on('mouseenter', function(){
        $('#cursorFollow').show();
    });
    $('#introText').on('mouseleave', function(){
        $('#cursorFollow').hide();
    });
    $('#introText').on('mousemove', function(e){
        const offset = $(this).offset();
        const x = e.pageX;
        const y = e.pageY;
        $('#cursorFollow').css({
            left: x + 'px',
            top: y + 'px'
        });
    });

// Proffile img interaktif
    $('.profileImg').on('mousemove', function(e){
        const img = $(this);
        const offset = img.offset();
        const width = img.width();
        const x = e.pageX - offset.left;

        if (x < width / 2) {
            img.attr('src', 'img/me1.jpg');
        }else {
            img.attr('src', 'img/me2.jpg');
        };

        $('.profileImg').on('mouseleave', function(){
            $this.attr('src', 'me2.jpg');
        });
    });

    // Dark Mode
    $('#toggleMode').on('click', function() {
        $('body').toggleClass('dark light');
    });

// Mobile Menu Toggle
$('.menu-toggle').click(function(e){
    e.stopPropagation();
    $('.navigasi ul').toggleClass('active');
});

// Close menu when clicking outside
$(document).click(function(e){
    if(!$(e.target).closest('.navigasi ul').length && !$(e.target).closest('.menu-toggle').length) {
        $('.navigasi ul').removeClass('active');
    }
});

// Disable cursorFollow 
if(window.innerWidth <= 768) {
    $('#cursorFollow').remove();
}

