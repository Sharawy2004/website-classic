$(function(){
    `use strict`;

    $(`.header`).height($(window).height());

    $(window).resize(function(){
        $(`.header`).height($(window).height());
    });

    $(`.container li a`).click(function(){
        $(this).parent().addClass(`green`).siblings().removeClass(`green`)
    });

    $(`.bxslider`).each(function(){
        $(this).css(`paddingTop` , ($(window).height() - $(`.bxslider li`).height())/2)
    })
    
    $(".bxslider").bxSlider();

    $(`.list li a`).click(function(){
        $(`html , body`).animate({
            scrollTop : $(`#` + $(this).data(`value`)).offset().top
        }, 1000)
    })

    $(function addSlider() {

        $(`.slider1 .active`).each(function (){
            if(!$(this).is(`:last-child`)){
                $(this).delay(3000).fadeOut(1000 , function(){
                    $(this).removeClass(`active`).next().addClass(`active`).fadeIn();
                    addSlider();
                });
            }else{
                $(this).delay(3000).fadeOut(1000 , function(){
                    $(this).removeClass(`active`);
                    $(`.slider1 div`).eq(0).addClass(`active`).fadeIn()
                });
            }
        });
    });

    function background(){
        $("nav .container").toggleClass("active" , $(window).scrollTop() >= 50)
    }
    $(window).on('scroll' , background)

});