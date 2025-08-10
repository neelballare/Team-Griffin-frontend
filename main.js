// Ensure jQuery is loaded before running code
$(document).ready(function() {
    // Smooth scrolling for navigation links
    $('.NavBar a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        const target = $(this.hash);
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 70
            }, 800);
        }
    });

    // Add hover animations for achievement items
    $('.Achievements li').hover(
        function() {
            $(this).stop().animate({
                paddingLeft: '20px'
            }, 300);
        },
        function() {
            $(this).stop().animate({
                paddingLeft: '0px'
            }, 300);
        }
    );

    // Gallery image hover effect
    $('.Gallery img').hover(
        function() {
            $(this).css('z-index', '1');
            $(this).siblings().css('z-index', '0');
        },
        function() {
            $(this).css('z-index', '0');
        }
    );

    // Form validation and enhanced submission
    $('.form-container form').on('submit', function(e) {
        e.preventDefault();
        
        // Basic form validation
        let isValid = true;
        $(this).find('input[required], select[required]').each(function() {
            if (!$(this).val()) {
                isValid = false;
                $(this).css('border-color', 'red');
            } else {
                $(this).css('border-color', '#ccc');
            }
        });

        if (!isValid) {
            alert('Please fill in all required fields');
            return;
        }

        // Animate submit button
        const submitBtn = $(this).find('input[type="submit"]');
        submitBtn.prop('disabled', true)
            .val('Submitting...')
            .css('background-color', '#666');

        // Simulate form submission (you can replace this with actual form submission)
        setTimeout(() => {
            // Store form data in localStorage (as per your existing logic)
            const formData = {
                name: $('#name').val(),
                email: $('#email').val(),
                phone: $('#phone').val(),
                whyJoinUs: $('#why_join_us').val(),
                pastExperience: $('#past_experience').val(),
                achievements: $('#your_achievements').val(),
                club: $('#club').val(),
                submissionDate: new Date().toLocaleString()
            };

            let submissions = JSON.parse(localStorage.getItem('clubSubmissions')) || [];
            submissions.push(formData);
            localStorage.setItem('clubSubmissions', JSON.stringify(submissions));

            // Show success message with animation
            $('<div>')
                .addClass('success-message')
                .text('Form submitted successfully!')
                .css({
                    position: 'fixed',
                    top: '20px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    padding: '15px 30px',
                    borderRadius: '5px',
                    opacity: 0
                })
                .appendTo('body')
                .animate({ opacity: 1 }, 500)
                .delay(2000)
                .animate({ opacity: 0 }, 500, function() {
                    $(this).remove();
                    window.location.href = 'submissions.html';
                });
        }, 1000);
    });

    // Add input field animations
    $('.form-container input, .form-container select').focus(function() {
        $(this).animate({
            backgroundColor: '#f8f8f8'
        }, 200);
    }).blur(function() {
        $(this).animate({
            backgroundColor: '#fff'
        }, 200);
    });

    // Animate statistics in Info section when scrolled into view
    $(window).scroll(function() {
        const infoSection = $('.Info');
        if (infoSection.length && !infoSection.hasClass('animated')) {
            const windowHeight = $(window).height();
            const elementTop = infoSection.offset().top;
            const elementVisible = 150;

            if (elementTop < (windowHeight + $(window).scrollTop()) - elementVisible) {
                infoSection.addClass('animated');
                $('.Num').each(function() {
                    const $this = $(this);
                    const num = parseInt($this.text());
                    $({ Counter: 0 }).animate({
                        Counter: num
                    }, {
                        duration: 2000,
                        easing: 'swing',
                        step: function() {
                            $this.text(Math.ceil(this.Counter) + '+');
                        }
                    });
                });
            }
        }
    });
});