const typed = new Typed('.multiple-text', {
    strings: ['<i>Physical Fitness</i>', 'Weight Gain', 'Strength Training', 'Fat Loss', 'Weight Lifting','Running', 'Body Building', 'Cardio Exercise', 'CrossFit', 'Yoga', 'Pilates', 'High-Intensity Interval Training (HIIT)', 'Functional Training', 'Calisthenics', 'Powerlifting', 'Olympic Weightlifting', 'Endurance Training', 'Flexibility Training', 'Balance Training', 'Core Strengthening'],
    typeSpeed: 60,
    backSpeed: 60,
    backDelay: 1000,
    loop: true
});


let menu = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menu.onclick = () => {
    menu.classList.toggle("bx-x");
    navbar.classList.toggle("active");
}

window.onscroll = () => {
    menu.classList.remove("bx-x");
    navbar.classList.remove("active");
}