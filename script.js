function showContent() {
    document.querySelector('.content').style.display = 'block';
    document.querySelector('.click-message').style.display = 'none';}

    document.addEventListener("DOMContentLoaded", () => {
        const audio = document.getElementById("background-audio");
        const playAudio = () => {
          audio.play().catch(() => {
            console.log("El navegador bloqueó la reproducción automática.");
          });
        };
    
        // Intenta reproducir el audio al cargar la página
        playAudio();
    
        // Si no funciona, escucha interacciones del usuario
        document.addEventListener("click", playAudio, { once: true });});