// Añadir efecto de clic en los paneles
document.querySelectorAll('.panel').forEach(panel => {
    panel.addEventListener('click', function() {
        this.style.transition = 'transform 0.1s';
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
});

// Mostrar mensaje en consola
console.log('🚀 Dashboard de letreros animados funcionando!');