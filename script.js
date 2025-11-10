

function homepage() {
    gsap.set(".rows-container", { scale: 5 })
    var tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".home",

            start: "top top",
            end: "bottom bottom",

            scrub: 2
        }
    })
    tl.to(".vid", {

        '--clip': "0%",
        ease: Power2,

    }, 'a')
    tl.to(".rows-container", {
        scale: 1,
        ease: Power2
    }, 'a')
    tl.to(".lft", {
        xPercent: -10,
        ease: Power4,
        stagger: 0.03
    }, 'b')
    tl.to(".rft", {
        xPercent: 10,
        ease: Power4,
        stagger: 0.03
    }, 'b')
}
function real(){
    gsap.to(".slide", {
        scrollTrigger: {
            trigger: ".page-3",
            start: "top top",
            end: "bottom bottom",
            scrub:2
        },
        xPercent: -200,
        ease: Power4,
       
    })
}
function imagehovering(){
    var item=document.querySelectorAll("#list-item")
    item.forEach(function(val){
       val.addEventListener("mouseenter",()=>{
        console.log("kire kutta")
       })
    })
}
imagehovering()
real()
homepage()