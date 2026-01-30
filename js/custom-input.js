const CONFIG = {
    MAX_DISPLAY_CHARS: 20,
    MAX_SUBMIT_CHARS: 6,
    GRAY_THRESHOLD: 6,
    MAX_FONT_SIZE: 54,
    MIN_FONT_SIZE: 20,
    FONT_SIZE_BREAKPOINTS: {
        3: 54,
        5: 46,
        8: 40,
        12: 34,
        16: 28
    }
};

function calculateFontSize(textLength) {
    if (textLength === 0) return CONFIG.MAX_FONT_SIZE;

    let fontSize = CONFIG.MAX_FONT_SIZE;
    
    for (const [breakpoint, size] of Object.entries(CONFIG.FONT_SIZE_BREAKPOINTS)) {
        if (textLength <= parseInt(breakpoint)) {
            fontSize = size;
            break;
        }
    }
    
    return Math.max(fontSize, CONFIG.MIN_FONT_SIZE);
}

function updateInputStyle(inputElement) {
    if (!inputElement) return;

    const textLength = inputElement.value.length;

    if (textLength > CONFIG.GRAY_THRESHOLD) {
        inputElement.style.color = '#999';
    } else {
        inputElement.style.color = '#ffb643';
    }

    const fontSize = calculateFontSize(textLength);
    inputElement.style.fontSize = `${fontSize}px`;
    inputElement.style.lineHeight = '110px';
}

function playErrorSound() {
    const errorAudio = new Audio('music/error.mp3');
    errorAudio.preload = 'auto';
    
    const playPromise = errorAudio.play();
    if (playPromise !== undefined) {
        playPromise.catch(error => {
            console.log('Error sound play failed:', error);
            errorAudio.currentTime = 0;
            errorAudio.play().catch(e => console.log('Retry failed:', e));
        });
    }
}

function showError(errorElement) {
    if (!errorElement) return;

    errorElement.classList.remove('fade-out');
    errorElement.classList.add('show');

    playErrorSound();

    setTimeout(() => {
        errorElement.classList.add('fade-out');

        setTimeout(() => {
            errorElement.classList.remove('show');
        }, 500);
    }, 1500);
}

function submitForm(inputElement, errorElement) {
    const inputValue = inputElement.value;

    if (inputValue.length > CONFIG.MAX_SUBMIT_CHARS) {
        showError(errorElement);
        return false;
    }

    alert(`提交的内容是: ${inputValue}`);
    console.log('提交内容:', inputValue);
    return true;
}

document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('textInput');
    const errorMessage = document.getElementById('errorMessage');
    const placeholder = document.getElementById('inputPlaceholder');

    if (!textInput) {
        console.error('未找到文本输入框');
        return;
    }

    updateInputStyle(textInput);

    textInput.addEventListener('input', (e) => {
        textInput.value = textInput.value.replace(/\n|\r/g, '');

        if (textInput.value.length > CONFIG.MAX_DISPLAY_CHARS) {
            textInput.value = textInput.value.substring(0, CONFIG.MAX_DISPLAY_CHARS);
            playErrorSound();
        }

        updateInputStyle(textInput);
    });

    textInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            submitForm(textInput, errorMessage);
        }

        if (textInput.value.length >= CONFIG.MAX_DISPLAY_CHARS &&
            !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.key)) {
            e.preventDefault();
            playErrorSound();
        }
    });

    textInput.addEventListener('focus', () => {});

    textInput.addEventListener('blur', () => {
        updateInputStyle(textInput);
    });

    textInput.addEventListener('click', (e) => {});
    
    textInput.addEventListener('dragover', (e) => {
        e.preventDefault();
    });
    
    textInput.addEventListener('drop', (e) => {
        e.preventDefault();
    });
});