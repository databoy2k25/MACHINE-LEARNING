/* -----------------------------------------------------------------------------

Lifeband - Life Coach Responsive Html5 Template

File:           JS Core
Version:        1.0
Last change:    04/19/2017 
Author:         iamarif 

-------------------------------------------------------------------------------- */

;(function($, window, document, undefined) {

"use strict";

var $body = $('body'),
    $html = $('html'),
    $bodyHtml = $('body,html'),
    $win = $(window),
    $header = $('#header'),
    $cartBox = $('.cart-box'),
    $pageLoader = $('#page-loader');

var Lifeband = {
    init: function() {
        this.Basic.init();
        this.Component.init(); 
    },
    Basic: {
        init: function() {
            this.mobileDetector();
            this.edgeDetector();
            this.mobileMenu();
            this.backgrounds();
            this.animations();
            this.showphone();
            this.minimizeHeader();
            this.backtotop();
            this.map();
        },
        mobileDetector: function () {
            var isMobile = {
                Android: function() {
                    return navigator.userAgent.match(/Android/i);
                },
                BlackBerry: function() {
                    return navigator.userAgent.match(/BlackBerry/i);
                },
                iOS: function() {
                    return navigator.userAgent.match(/iPhone|iPad|iPod/i);
                },
                Opera: function() {
                    return navigator.userAgent.match(/Opera Mini/i);
                },
                Windows: function() {
                    return navigator.userAgent.match(/IEMobile/i);
                },
                any: function() {
                    return isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows();
                }
            };

            window.trueMobile = isMobile.any();
        },

        edgeDetector: function() {

            var $menuLi = $('.primary-menu li.menu-item-has-children');

            $menuLi.on('mouseenter mouseleave', function (e) {
                if ($('ul', this).length) {
                   
                    var elm = $('ul:first', this),
                        off = elm.offset(),
                        l = off.left,
                        w = elm.width(),
                        docH = $header.height(),
                        docW = $header.width(),
                        isEntirelyVisible = (l + w <= docW);

                    if (!isEntirelyVisible) {
                        $(this).addClass('edge');
                    } else {
                        function explode(){
                          $(this).removeClass('edge');
                        }
                        setTimeout(explode, 1000);
                    }
                }
            });
        },

        mobileMenu: function() {

            var $navTrigger = $('#mobile-menu-trigger'),
                $overlay = $('.overlay'),
                $menuItemHasChildren = $('.menu-item-has-children'),
                navigationLiNot = $('#mobile-nav li:not(.menu-item-has-children)');
            

            function toggleNavigation( event ) {
                event.preventDefault();
                $body.toggleClass('mobile-menu-open');
                $navTrigger.toggleClass('is-clicked');
            }

            function overlayFunction() {
                $body.toggleClass('mobile-menu-open');
                $navTrigger.toggleClass('is-clicked');
            }

            $navTrigger.on('click',toggleNavigation);
            $overlay.on('click',overlayFunction);

            navigationLiNot.each(function(){  
                $(this).on('click',function(){
                    $body.toggleClass('mobile-menu-open');
                    $navTrigger.toggleClass('is-clicked');
                });
            });
            

            //open (or close) submenu items in the mobile menu. Close all the other open submenu items.
            $menuItemHasChildren.children('a').on('click', function(event){
                event.preventDefault();
                $(this).toggleClass('submenu-open').next('.sub-menu').slideToggle(200).end().parent('.menu-item-has-children').siblings('.menu-item-has-children').children('a').removeClass('submenu-open').next('.sub-menu').slideUp(200);
            });  
        },

        backgrounds: function() {
            var $bgVideo = $('.bg-video'),
                $bgSlideshow = $('.bg-slideshow'),
                $bgImage = $('.bg-image');

            // Image
            $bgImage.each(function(){
                var src = $(this).find('img').attr('src');
                $(this).css('background-image','url('+src+')').find('img').hide();
            });

            // Slideshow 
            $bgSlideshow.slick();

            if($bgVideo) {
                $bgVideo.YTPlayer();
            }
            
            if(trueMobile && $bgVideo) {
                $bgVideo.prev('.bg-video-placeholder').show();
                $bgVideo.remove()
            }
        },
       
        animations: function() {
            // Animation - appear 
            $('.animated').appear(function() {
                $(this).each(function(){ 
                    var $target =  $(this);
                    var delay = $(this).data('animation-delay');
                    setTimeout(function() {
                        $target.addClass($target.data('animation')).addClass('visible');
                    }, delay);
                });
            });

            function doAnimation() {
               
                var $animEnd = 'webkitTransitionEnd otransitionend oTransitionEnd msTransitionEnd transitionend',
                    $target = $(".slick-active .caption, .slick-active .image-holder");
   
                $target.each(function(){ 
                    var $this = $(this),
                    $animName = $this.data('animation'),
                    $animDelay = $this.data('animation-delay');

                    setTimeout(function() {
                         $this.removeClass('hidden').addClass('visible '+$animName+'').one($animEnd, function () {
                            $this.removeClass('visible '+$animName+'');
                        });
                    }, $animDelay);
                });
            }

            var $sliderAnimation = $('.slider');

            $sliderAnimation.on('init swipe afterChange', function(event){
                 doAnimation();
            });

            $sliderAnimation.on('beforeChange', function(event){
                var $target = $(".slick-active .caption, .slick-active .image-holder");
                $target.each(function(){ 
                    var $this = $(this);
                    $this.addClass('hidden');
                });
            });
        },

        showphone: function() {

            setTimeout(function(){
                $body.addClass('show-phone');

                if($body.hasClass('show-phone')) {
                    var waypoint = new Waypoint({

                        element: $body,
                        handler: function(direction) {
                            if(direction=='down') {
                                $body.removeClass('show-phone');
                            } else if(direction == 'up') {
                                $body.addClass('show-phone');
                            }
                        },
                        offset: -50

                    });
                }

            },4000);
        },

        minimizeHeader: function() {
            var waypoint = new Waypoint({

                element: $body,
                handler: function(direction) {
                    if(direction=='down') {
                        $header.addClass('minimize');
                        $cartBox.addClass('cartDown');
                    } else if(direction == 'up') {
                        $header.removeClass('minimize');
                        $cartBox.removeClass('cartDown');
                    }
                },
                offset: -50

            });
        },

        backtotop: function() {
            var offset = 700,
            offsetOpacity = 1200,
            scrollTopDuration = 700,
            backToTop = $('.back-to-top');

            //hide or show the "back to top" link
            $win.scroll(function(){
                ( $(this).scrollTop() > offset ) ? backToTop.addClass('is-visible') : backToTop.removeClass('is-visible fade-out');
                if( $(this).scrollTop() > offsetOpacity ) { 
                    backToTop.addClass('fade-out');
                }
            });

            //smooth scroll to top
            backToTop.on('click', function(event){
                event.preventDefault();
                $bodyHtml.animate({
                    scrollTop: 0 ,
                    }, scrollTopDuration
                );
            });
        },

        map: function() {
            var $googleMap = $('#google-map');

            if($googleMap.length) {

                var yourLatitude = $googleMap.data('latitude');   
                var yourLongitude = $googleMap.data('longitude');    

                var dark = [{"featureType":"all","elementType":"labels.text.fill","stylers":[{"saturation":36},{"color":"#000000"},{"lightness":40}]},{"featureType":"all","elementType":"labels.text.stroke","stylers":[{"visibility":"on"},{"color":"#000000"},{"lightness":16}]},{"featureType":"all","elementType":"labels.icon","stylers":[{"visibility":"off"}]},{"featureType":"administrative","elementType":"geometry.fill","stylers":[{"color":"#000000"},{"lightness":20}]},{"featureType":"administrative","elementType":"geometry.stroke","stylers":[{"color":"#000000"},{"lightness":17},{"weight":1.2}]},{"featureType":"landscape","elementType":"geometry","stylers":[{"color":"#000000"},{"lightness":20}]},{"featureType":"poi","elementType":"geometry","stylers":[{"color":"#000000"},{"lightness":21}]},{"featureType":"road.highway","elementType":"geometry.fill","stylers":[{"color":"#000000"},{"lightness":17}]},{"featureType":"road.highway","elementType":"geometry.stroke","stylers":[{"color":"#000000"},{"lightness":29},{"weight":0.2}]},{"featureType":"road.arterial","elementType":"geometry","stylers":[{"color":"#000000"},{"lightness":18}]},{"featureType":"road.local","elementType":"geometry","stylers":[{"color":"#000000"},{"lightness":16}]},{"featureType":"transit","elementType":"geometry","stylers":[{"color":"#000000"},{"lightness":19}]},{"featureType":"water","elementType":"geometry","stylers":[{"color":"#000000"},{"lightness":17}]}];
                var light = [{"featureType":"water","elementType":"geometry","stylers":[{"color":"#e9e9e9"},{"lightness":17}]},{"featureType":"landscape","elementType":"geometry","stylers":[{"color":"#f5f5f5"},{"lightness":20}]},{"featureType":"road.highway","elementType":"geometry.fill","stylers":[{"color":"#ffffff"},{"lightness":17}]},{"featureType":"road.highway","elementType":"geometry.stroke","stylers":[{"color":"#ffffff"},{"lightness":29},{"weight":0.2}]},{"featureType":"road.arterial","elementType":"geometry","stylers":[{"color":"#ffffff"},{"lightness":18}]},{"featureType":"road.local","elementType":"geometry","stylers":[{"color":"#ffffff"},{"lightness":16}]},{"featureType":"poi","elementType":"geometry","stylers":[{"color":"#f5f5f5"},{"lightness":21}]},{"featureType":"poi.park","elementType":"geometry","stylers":[{"color":"#dedede"},{"lightness":21}]},{"elementType":"labels.text.stroke","stylers":[{"visibility":"on"},{"color":"#ffffff"},{"lightness":16}]},{"elementType":"labels.text.fill","stylers":[{"saturation":36},{"color":"#333333"},{"lightness":40}]},{"elementType":"labels.icon","stylers":[{"visibility":"off"}]},{"featureType":"transit","elementType":"geometry","stylers":[{"color":"#f2f2f2"},{"lightness":19}]},{"featureType":"administrative","elementType":"geometry.fill","stylers":[{"color":"#fefefe"},{"lightness":20}]},{"featureType":"administrative","elementType":"geometry.stroke","stylers":[{"color":"#fefefe"},{"lightness":17},{"weight":1.2}]}];
                var dream = [{"featureType":"landscape","stylers":[{"hue":"#FFBB00"},{"saturation":43.400000000000006},{"lightness":37.599999999999994},{"gamma":1}]},{"featureType":"road.highway","stylers":[{"hue":"#FFC200"},{"saturation":-61.8},{"lightness":45.599999999999994},{"gamma":1}]},{"featureType":"road.arterial","stylers":[{"hue":"#FF0300"},{"saturation":-100},{"lightness":51.19999999999999},{"gamma":1}]},{"featureType":"road.local","stylers":[{"hue":"#FF0300"},{"saturation":-100},{"lightness":52},{"gamma":1}]},{"featureType":"water","stylers":[{"hue":"#0078FF"},{"saturation":-13.200000000000003},{"lightness":2.4000000000000057},{"gamma":1}]},{"featureType":"poi","stylers":[{"hue":"#00FF6A"},{"saturation":-1.0989010989011234},{"lightness":11.200000000000017},{"gamma":1}]}];
                var paper = [{"featureType":"administrative","elementType":"all","stylers":[{"visibility":"off"}]},{"featureType":"landscape","elementType":"all","stylers":[{"visibility":"simplified"},{"hue":"#0066ff"},{"saturation":74},{"lightness":100}]},{"featureType":"poi","elementType":"all","stylers":[{"visibility":"simplified"}]},{"featureType":"road","elementType":"all","stylers":[{"visibility":"simplified"}]},{"featureType":"road.highway","elementType":"all","stylers":[{"visibility":"off"},{"weight":0.6},{"saturation":-85},{"lightness":61}]},{"featureType":"road.highway","elementType":"geometry","stylers":[{"visibility":"on"}]},{"featureType":"road.arterial","elementType":"all","stylers":[{"visibility":"off"}]},{"featureType":"road.local","elementType":"all","stylers":[{"visibility":"on"}]},{"featureType":"transit","elementType":"all","stylers":[{"visibility":"simplified"}]},{"featureType":"water","elementType":"all","stylers":[{"visibility":"simplified"},{"color":"#5f94ff"},{"lightness":26},{"gamma":5.86}]}];

                var pickedStyle = $googleMap.data('style');   

                var mapOptions = {
                    zoom: 14,
                    center: {lat: yourLatitude, lng: yourLongitude},
                    mapTypeControl: false,
                    panControl: false,
                    zoomControl: true,
                    scaleControl: false,
                    streetViewControl: false,
                    scrollwheel: false,
                    styles: eval(pickedStyle)
                };

                var map = new google.maps.Map(document.getElementById('google-map'), mapOptions);
                var myLatLng = new google.maps.LatLng(yourLatitude,yourLongitude);
                var myLocation = new google.maps.Marker({
                    position: myLatLng,
                    map: map,
                    icon: 'assets/images/other/location-pin.png'
                });
            }
        }
    },

    Component: {
        init: function() {  
            this.sliders(); 
            this.skrollreffects();
            this.videoPlayer();
            this.lightBoxes();
            this.wooCommerce();
            this.forms();
        },
        
        sliders: function() {
            var mainSlider = $('.slider'),
                storySlider = $('.stories-slider'),
                certificate = $('.certificate-carousel'); 

            mainSlider.slick();

            storySlider.slick({
                prevArrow: '<button type="button" class="slick-prev">Prev Story</button>',
                nextArrow: '<button type="button" class="slick-next">Next Story</button>'
            });

            certificate.slick({

                responsive: [
                    {
                      breakpoint: 769,
                      settings: {
                        slidesToShow: 2
                      }
                    },
                    {
                      breakpoint: 480,
                      settings: {
                        slidesToShow: 1
                      }
                    }
                ]

            });
        },

        skrollreffects: function() {
            var isMobile = {
                Android: function() {
                    return navigator.userAgent.match(/Android/i);
                },
                BlackBerry: function() {
                    return navigator.userAgent.match(/BlackBerry/i);
                },
                iOS: function() {
                    return navigator.userAgent.match(/iPhone|iPad|iPod/i);
                },
                Opera: function() {
                    return navigator.userAgent.match(/Opera Mini/i);
                },
                Windows: function() {
                    return navigator.userAgent.match(/IEMobile/i);
                },
                any: function() {
                    return isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows();
                }
            };

            window.trueMobile = isMobile.any();

            if(!window.trueMobile) {
                skrollr.init({
                    forceHeight: false
                });  
            }
        },

        videoPlayer: function() {
            var videoPost = $("#video-post");
            videoPost.YTPlayer();
        },

        lightBoxes: function() {
            var productGallery = $("a[data-rel^='prettyPhoto']");
            productGallery.prettyPhoto({
                hook: 'data-rel',
                social_tools:!1,
                theme:"pp_woocommerce",
                deeplinking:!1
            });
        },

        wooCommerce: function() {
            var $wooCommerceTabs = $('.wc-tabs-wrapper, .woocommerce-tabs');
            $body.on( 'init', '.wc-tabs-wrapper, .woocommerce-tabs', function() {
                $( '.wc-tab, .woocommerce-tabs .panel:not(.panel .panel)' ).hide();

                var hash  = window.location.hash;
                var url   = window.location.href;
                var $tabs = $( this ).find( '.wc-tabs, ul.tabs' ).first();

                if ( hash.toLowerCase().indexOf( 'comment-' ) >= 0 || hash === '#reviews' || hash === '#tab-reviews' ) {
                    $tabs.find( 'li.reviews_tab a' ).click();
                } else if ( url.indexOf( 'comment-page-' ) > 0 || url.indexOf( 'cpage=' ) > 0 ) {
                    $tabs.find( 'li.reviews_tab a' ).click();
                } else {
                    $tabs.find( 'li:first a' ).click();
                }
            })
            .on( 'click', '.wc-tabs li a, ul.tabs li a', function( e ) {
                e.preventDefault();
                var $tab          = $( this );
                var $tabs_wrapper = $tab.closest( '.wc-tabs-wrapper, .woocommerce-tabs' );
                var $tabs         = $tabs_wrapper.find( '.wc-tabs, ul.tabs' );

                $tabs.find( 'li' ).removeClass( 'active' );
                $tabs_wrapper.find( '.wc-tab, .panel:not(.panel .panel)' ).hide();

                $tab.closest( 'li' ).addClass( 'active' );
                $tabs_wrapper.find( $tab.attr( 'href' ) ).show();
            });

            //Init Tabs   
            $wooCommerceTabs.trigger('init');
        },

        forms: function() {
            var contactForm = $("#contact-form"),
                consultantForm = $("#consultant-form"),
                subscribeForm = $("#subscribe"),
                mailChimp = $('#mailchimp');
            
            contactForm.submit(function (e) {
                e.preventDefault();
                var name = $("#name").val();
                var phone = $("#phone").val();
                var email = $("#email").val();
                var message = $("#message").val();
                var dataString = 'name=' + name + '&phone=' + phone + '&email=' + email + '&message=' + message;

                function isValidEmail(emailAddress) {
                    var pattern = new RegExp(/^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.?$/i);
                    return pattern.test(emailAddress);
                };

                if (isValidEmail(email) && (message.length > 1) && (name.length > 1)) {
                    $.ajax({
                        type: "POST",
                        url: "assets/php/contact-form.php",
                        data: dataString,
                        success: function () {
                            $('.success').fadeIn(1000);
                            $('.error').fadeOut(500);
                        }
                    });
                } else {
                    $('.error').fadeIn(1000);
                    $('.success').fadeOut(500);
                }

                return false;
            });

            consultantForm.submit(function (e) {
                e.preventDefault();
                var name = $("#name").val();
                var phone = $("#phone").val();
                var email = $("#email").val();
                var message = $("#message").val();
                var dataString = 'name=' + name + '&phone=' + phone + '&email=' + email + '&message=' + message;

                function isValidEmail(emailAddress) {
                    var pattern = new RegExp(/^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.?$/i);
                    return pattern.test(emailAddress);
                };

                if (isValidEmail(email) && (message.length > 1) && (name.length > 1)) {
                    $.ajax({
                        type: "POST",
                        url: "assets/php/consultant-form.php",
                        data: dataString,
                        success: function () {
                            $('.success').fadeIn(1000);
                            $('.error').fadeOut(500);
                        }
                    });
                } else {
                    $('.error').fadeIn(1000);
                    $('.success').fadeOut(500);
                }

                return false;
            });

            subscribeForm.submit(function (e) {
                e.preventDefault();
                var email = $("#s-email").val();
                var dataString = 'email=' + email;

                function isValidEmail(emailAddress) {
                    var pattern = new RegExp(/^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.?$/i);
                    return pattern.test(emailAddress);
                };

                if (isValidEmail(email)) {
                    $.ajax({
                        type: "POST",
                        url: "assets/php/subscribe.php",
                        data: dataString,
                        success: function () {
                            $('.subscription-success').fadeIn(1000);
                            $('.subscription-error').fadeOut(500);
                            $('.hide-after').fadeOut(500);
                        }
                    });
                } else {
                    $('.subscription-error').fadeIn(1000);
                }

                return false;
            });


            mailChimp.ajaxChimp({
                callback: mailchimpCallback,
                url: "http://arifevrenerdem.us11.list-manage.com/subscribe/post?u=406e31254715533ce9d357b56&id=a088eee114" 
                //Replace this with your own mailchimp post URL. Don't remove the "". Just paste the url inside "".  
            });

            function mailchimpCallback(resp) {
                 if (resp.result === 'success') {
                    $('.subscription-success').html(resp.msg).fadeIn(1000);
                    $('.subscription-error').fadeOut(500);
                    
                } else if(resp.result === 'error') {
                    $('.subscription-error').html(resp.msg).fadeIn(1000);
                }  
            }
        }
    }
};

$(document).on('ready', function (){
    Lifeband.init();
});

$win.on('load', function(){

    $body.addClass('loaded');
    if($pageLoader.length != 0) {
        $('#page-loader').fadeOut(600, function(){
            Lifeband.Basic.animations();
        });
    } else {
        Lifeband.Basic.animations();
    }
    //setMenuSelector();
});

$win.on('resize',function(){
    //setMenuSelector();
   
    setTimeout(function(){
        Waypoint.refreshAll()
    },600);
});


})(jQuery, window, document);