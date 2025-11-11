const links = document.querySelectorAll('.link');
const burger = document.querySelector('.linkBurger');
const h = document.querySelector('header');
const f = document.querySelector('footer');
const linkText = document.querySelectorAll('.link_text');
const img = document.getElementById('img');
const imgDiv = document.querySelector('.product-card');
const imgDiv2 = document.querySelector('.product-card2');
const aboutUs = document.getElementById('aboutUs');
const text = document.querySelectorAll('text');

function nav()
{
    links.forEach
    (a => {
	    a.style.textDecoration = 'none';
	    a.style.color = 'rgba(255, 255, 255, 1)';
        a.style.border = '1px solid transparent';
        a.style.padding = '1.5em';
        a.style.margin = 'auto';
        // make width controllable and animatable
        a.style.display = 'inline-block';
        a.style.width = '100px';
        a.style.whiteSpace = 'nowrap';
        a.style.overflow = 'hidden';
        a.style.transition = 'width 180ms ease, border 150ms ease';
        a.style.backgroundColor = '#E0CEAB';
        nav_event();
    });
}


function example_img()
{
    linkText.forEach
    (a => {
	    a.style.textDecoration = 'none';
	    a.style.color = 'rgba(238, 224, 211, 1)';
        a.style.border = '1px solid transparent';
        a.style.padding = '1.5em';
        a.style.margin = 'auto';
        // make width controllable and animatable
        a.style.display = 'inline-block';
        a.style.width = '7.5em';
        a.style.whiteSpace = 'nowrap';
        a.style.overflow = 'hidden';
        a.style.transition = 'width 180ms ease, border 150ms ease';
        a.style.backgroundColor = '#c59a45ff';
    });
}
function nav_event()
{
    links.forEach(a => 
    {
        a.addEventListener('mouseover', () => 
        {
            a.style.border = '1px solid transparent';
            // expand to a visible width. Use same unit as initial width for smoother effect
            a.style.width = '4.5em';
            a.style.backgroundColor = 'rgba(255, 255, 255, 1)';
            a.style.color = 'hsla(253, 91%, 26%, 0.80)';
        });
        a.addEventListener('mouseout', () => 
        {
            a.style.border = '1px solid transparent';
            a.style.width = '1.5em';
            a.style.color = 'rgba(255, 255, 255, 1)';
            a.style.backgroundColor = 'hsla(32, 53%, 55%, 0.80)';
        });
    });
}
function nav_burger()
{
    burger.style.textDecoration = 'none';
    burger.style.color = 'rgba(255, 255, 255, 1)';
    burger.style.border = '1px solid transparent';
    burger.style.padding = '0.5em';
    burger.style.margin = '0';
    burger.style.width = 'auto';
    burger.style.backgroundColor = 'hsla(61, 46%, 51%, 0.80)';
}
function nav_burger_event()
{
   // Toggle visibility of all .link items immediately when this function is called.
    // This makes an inline handler like onmouseover="nav_burger_event()" work.
    links.forEach(a => {
        if (a.style.display === 'none' )
        {
            a.style.display = 'inline-block';
        } else {
            a.style.display = 'none';
        }
    });

}
function header()
{
    h.style.textAlign = 'center';
    h.style.backgroundColor = 'rgb(179, 151, 120)';
    h.style.height = 'auto';
    h.style.width = 'auto';
    h.style.margin = '-20px';
    h.style.padding = '2em';
}

// Properly check viewport width and hide/show header accordingly
function updateHeaderDisplay()
{
// use window.innerWidth (number) to compare with 1080
    if (window.innerWidth <= 1080)
    {
        h.style.display = 'none';
        links.forEach
        (a => 
            {
                a.style.display = 'none'
                a.style.border = '1px solid transparent';
                // expand to a visible width. Use same unit as initial width for smoother effect
                a.style.width = '4.5em';
                a.style.backgroundColor = 'rgba(255, 255, 255, 1)';
                a.style.color = 'hsla(253, 91%, 26%, 0.80)';
            });
        h.style.display = 'flex';
        h.style.backgroundColor = '';
        burger.style.display = 'inline-block';
        links.forEach(a => a.style.marginTop = '21px');
        nav_burger();
        nav_burger_event();
    }   
    else 
    {
        header();
        burger.style.display = 'none';
        nav();
        
        h.style.display = '';
        h.style.height = "20px";
        links.forEach
        (a =>
        {
            a.style.width = "2px";
            a.style.height = "2px";
        });
    }
}

function Image_changes()
{
   if (window.innerWidth <= 1080)
    {
        document.addEventListener('load', function() 
        {
            img.style.width = '10%';
            img.style.height = 'auto';
       
            imgDiv.style.width = '700px';
            imgDiv.style.height = 'auto';
            imgDiv.style.marginLeft = '150px';
            imgDiv.style.padding = '0';

            imgDiv2.style.width = '700px';
            imgDiv2.style.height = 'auto';
            imgDiv2.style.marginLeft = '150px';
            imgDiv2.style.padding = '0';

            text_style();
        });
    }   
   if(window.innerWidth > 1080)
    {
        document.addEventListener('load', function() 
        {
            img.style.width = 'auto';
            img.style.height = 'auto';
            imgDiv.style.width = '1200px';
            imgDiv.style.marginLeft = '785px';
            imgDiv2.style.width = '1200px';
            imgDiv2.style.marginLeft = '785px';
        });
        
    }
}

function text_style()
{
    if (window.innerWidth <= 1080)
    {
        text.forEach
        {
            text.marginTop = '200px';
        }
    }
    else
    {
        text.forEach
        {
            text.marginTop = '300px';
        }
    }
    
}

nav();
header();
example_img();
Image_changes();
// Run once on load and on resize
updateHeaderDisplay();

window.addEventListener('resize', updateHeaderDisplay);