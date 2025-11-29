document.addEventListener("DOMContentLoaded", () => {
    const title = document.querySelector("h1");
    const nav = document.querySelector("nav");
    const mainContent = document.querySelector("main");
    const aside = document.querySelector("aside");

    title.textContent = "Belajar Javascript Dasar - Interaksi Pertama!😉";
    title.addEventListener("click", () => {
        nav.classList.toggle("show-nav");
        // === Pada artikel di paragraf pertama setelah  header akan berubah ketika diklik ===
    const targetParagraph = document.querySelector("article:first-of-type > p");

    document.querySelector("article:first-of-type").addEventListener("click", () => {
        targetParagraph.textContent = 
            "Tag buka ada,tag tutup kadang lupa, seperti ingatanku";
    });
    });

    document.addEventListener("keydown", (event) => {
        if(event.key === "d") {                       
            document.body.classList.toggle("dark");
        }
    });

    let count = 0;
    mainContent.addEventListener("click", () => {
        count++;
        aside.textContent = `Kamu klik konten ini sebanyak ${count} kali`;
    });
    // === Ketika toombol F ditekan akan ada perubahaan ukuran pada font navbar  ===
    document.addEventListener("keydown", (event) => {
        if (event.key === "f" || event.key === "F") {
            const navList = document.querySelector("nav ul");
            navList.style.fontSize =
            navList.style.fontSize === "26px" ? "18px" : "26px";
        }
    }); 

    // === Setiap scrool 200px Background halaman akan berubah ===
    let lastScrollChange = 0;
    const colors = ["#61defaff", "#8c60f1ff", "#ed63cdff", "#5c28f8ff", "#b0e6f2ff"];
    let colorIndex = 0;

    window.addEventListener("scroll", () => {
        if (window.scrollY - lastScrollChange >= 200) {
            colorIndex = (colorIndex + 1) % colors.length;
            document.body.style.backgroundColor = colors[colorIndex];
            lastScrollChange = window.scrollY;
        }
    });
});