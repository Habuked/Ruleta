let wheel = document.querySelector('.wheel');
let spinBtn = document.querySelector('.spinBtn');
let value = Math.ceil(Math.random() * 3600);

spinBtn.onclick = function(){

    //console.log('hola');
    wheel.style.transform = "rotate(" +value + "deg)"
    value += Math.ceil(Math.random() * 3600);

    // Guardamos la rotación actual
    let currentValue = value;

     // Detectar el número cuando termine
    wheel.addEventListener('transitionend', () => {
        detectarNumero(currentValue);
    }, { once: true });
     
}


/**
 * Detecta el número que apunta la flecha de la ruleta.
 * @param {number} currentValue - Valor de rotación actual en grados.
 */

function detectarNumero(currentValue) {
    // 1) Coordenadas de la punta del pseudo-elemento ::before
    const btnRect = spinBtn.getBoundingClientRect();
    const pseudoStyle = window.getComputedStyle(spinBtn, '::before');
    const pseudoTop = parseFloat(pseudoStyle.getPropertyValue('top')) || 0;

    const x = btnRect.left + btnRect.width / 2;
    const y = btnRect.top + pseudoTop;

    // 2) Evitamos que el propio botón bloquee la detección
    spinBtn.style.visibility = 'hidden';
    const el = document.elementFromPoint(x, y);
    spinBtn.style.visibility = 'visible';

    // 3) Buscamos el .number más cercano
    let numberEl = el && el.closest('.number');
    let selectedNumber = null;

    if (numberEl) {
        const span = numberEl.querySelector('span');
        if (span) selectedNumber = span.textContent.trim();
    } else {
        // 4) Fallback: cálculo por ángulo
        const actualDeg = currentValue % 360;
        const sectorIndex = Math.floor((360 - actualDeg) / 45) % 8;
        const numbers = document.querySelectorAll('.wheel .number span');
        selectedNumber = numbers[sectorIndex] && numbers[sectorIndex].textContent.trim();
    }

    // Mostrar premio en pantalla
    const premioDiv = document.getElementById('premio');
    premioDiv.textContent = `🎉 Premio: ${selectedNumber} 🎉`;

    // Lanzar confeti
    lanzarConfeti();

    console.log("Número seleccionado:", selectedNumber);
}

// Función para lanzar confeti
function lanzarConfeti() {
    const duration = 2 * 1000; // 2 segundos
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    })();
}




