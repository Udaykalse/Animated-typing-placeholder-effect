document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // DOM elements
    const emailInput = document.getElementById('email-id');
    const speedControl = document.getElementById('speed-control');
    const speedValue = document.getElementById('speed-value');
    const placeholderSelect = document.getElementById('placeholder-select');
    const resetBtn = document.getElementById('reset-btn');
    
    // Typing effect variables
    let typingInterval;
    let currentText = "";
    let currentIndex = 0;
    let isTyping = true;
    let typingSpeed = parseInt(speedControl.value);
    
    // Initialize with default values
    const defaultText = placeholderSelect.value;
    updateSpeedDisplay();
    
    // Start the typing effect
    startTypingEffect(defaultText);
    
    // Update speed display when slider changes
    speedControl.addEventListener('input', function() {
        typingSpeed = parseInt(this.value);
        updateSpeedDisplay();
        
        // Restart typing with new speed
        if (isTyping) {
            resetTyping();
            startTypingEffect(currentText);
        }
    });
    
    // Change placeholder text
    placeholderSelect.addEventListener('change', function() {
        resetTyping();
        startTypingEffect(this.value);
    });
    
    // Reset button functionality
    resetBtn.addEventListener('click', function() {
        resetTyping();
        startTypingEffect(placeholderSelect.value);
        
        // Add visual feedback for reset
        this.innerHTML = '<i class="fas fa-check"></i>';
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-redo"></i>';
        }, 800);
    });
    
    // Function to update speed display
    function updateSpeedDisplay() {
        speedValue.textContent = `${typingSpeed}ms`;
    }
    
    // Function to start typing effect
    function startTypingEffect(text) {
        currentText = text;
        currentIndex = 0;
        isTyping = true;
        
        // Clear input placeholder
        emailInput.setAttribute("placeholder", "");
        
        // Start typing
        typingInterval = setTimeout(typeCharacter, typingSpeed);
    }
    
    // Function to type one character at a time
    function typeCharacter() {
        if (currentIndex < currentText.length) {
            // Add next character to placeholder
            const placeholder = emailInput.getAttribute("placeholder") + currentText.charAt(currentIndex);
            emailInput.setAttribute("placeholder", placeholder);
            
            currentIndex++;
            
            // Schedule next character
            typingInterval = setTimeout(typeCharacter, typingSpeed);
        } else {
            // When typing is complete, start over after a pause
            isTyping = false;
            setTimeout(() => {
                resetTyping();
                startTypingEffect(currentText);
            }, 2000);
        }
    }
    
    // Function to reset typing
    function resetTyping() {
        clearTimeout(typingInterval);
        emailInput.setAttribute("placeholder", "");
        currentIndex = 0;
        isTyping = false;
    }
    
    // Add visual effect when user focuses on input
    emailInput.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
        
        // Pause typing effect while user is typing
        isTyping = false;
        clearTimeout(typingInterval);
    });
    
    emailInput.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
        
        // Resume typing effect if placeholder is empty
        if (!this.value && !isTyping) {
            startTypingEffect(currentText);
        }
    });
    
    // Add cursor animation to input
    const style = document.createElement('style');
    style.textContent = `
        @keyframes cursor-blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }
        
        .input-wrapper::after {
            content: '';
            position: absolute;
            right: ${placeholderSelect.value === defaultText ? '50px' : '10px'};
            top: 50%;
            transform: translateY(-50%);
            width: 2px;
            height: 24px;
            background-color: #eb3461;
            animation: cursor-blink 1s infinite;
            display: ${isTyping ? 'block' : 'none'};
        }
        
        input[type="email"]::placeholder {
            color: rgba(255, 255, 255, 0.5);
        }
    `;
    document.head.appendChild(style);
});