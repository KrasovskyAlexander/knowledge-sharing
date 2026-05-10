import './style.css';

document.addEventListener('DOMContentLoaded', () => {
    const banner = document.querySelector('.banner') as HTMLElement;
    const video = document.querySelector(
        '.background-video'
    ) as HTMLVideoElement;

    // Параллакс при движении мыши
    banner.addEventListener('mousemove', (e) => {
        const sensitivity = 0.05;
        const x = (window.innerWidth / 2 - e.clientX) * sensitivity;
        const y = (window.innerHeight / 2 - e.clientY) * sensitivity;

        video.style.transform = `scale(1.1) translate(${x}px, ${y}px)`;
    });

    // Параллакс при скролле (бонус)
    // window.addEventListener('scroll', () => {
    //     const scrollY = window.scrollY || window.pageYOffset;
    //     video.style.transform = `scale(1.1) translateY(${-scrollY * 0.2}px)`;
    // });

    // Сброс при уходе курсора
    banner.addEventListener('mouseleave', () => {
        video.style.transform = 'scale(1.1) translate(0, 0)';
    });
});
