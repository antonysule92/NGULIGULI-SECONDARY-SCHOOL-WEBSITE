// Kufungua na kufunga menyu kwenye simu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Kufunga menyu baada ya kubonyeza link kwenye simu
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Ujumbe wa mfano wakati mtu akibonyeza "Tazama" kwenye sehemu ya FILE
function onyeshaTaarifa(jinaLaFile) {
    alert(`Hili ni faili la mfano: "${jinaLaFile}".\nBaadaye unaweza kuweka link ya PDF hapa ili watu wapakue moja kwa moja.`);
}
