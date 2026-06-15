const display = document.getElementById('display');

function adjustFontSize() {
    const length = display.value.length;
    
    if (length > 15) {
        display.style.fontSize = '1.1rem'; 
    } else if (length > 10) {
        display.style.fontSize = '1.6rem'; 
    } else {
        display.style.fontSize = '2.5rem'; 
    }
}

function appendValue(value) {
    display.value += value;
    adjustFontSize();
}

function clearDisplay() {
    display.value = '';
    adjustFontSize();
}

function calculate() {
    try {
        if (display.value.trim() === '') return;

        let result = eval(display.value);
        
        if (result.toString().length > 10 && result % 1 !== 0) {
            result = parseFloat(result.toFixed(6));
        }
        
        display.value = result;
        adjustFontSize();

        // ¡Aquí está la magia del 67!
        if (result === 67) {
            playSecretAnimation();
        }

    } catch (error) {
        display.value = 'Error';
        adjustFontSize();
        setTimeout(clearDisplay, 1300); 
    }
}

// Función que maneja la animación de 2 segundos
function playSecretAnimation() {
    const secretDiv = document.getElementById('secret-animation');
    
    // Activa la animación
    secretDiv.classList.add('active');
    
    // La quita exactamente después de 2 segundos (2000 milisegundos)
    setTimeout(() => {
        secretDiv.classList.remove('active');
    }, 2000);
}