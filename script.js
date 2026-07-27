document.addEventListener('DOMContentLoaded', () => {
    console.log('Guide Régional Interactif de Tinghir est chargé avec succès !');

    // تأثير بسيط عند النقر على الروابط التنقلية
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            console.log(`Navigation vers : ${link.getAttribute('href')}`);
        });
    });
});
