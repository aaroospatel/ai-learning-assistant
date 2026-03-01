// Get DOM elements
const userInput = document.getElementById('userInput');
const actionSelect = document.getElementById('actionSelect');
const submitBtn = document.getElementById('submitBtn');
const output = document.getElementById('output');

// API endpoint URL
const API_URL = 'http://127.0.0.1:5000/process';

// Function to process input by sending to backend
async function processInput() {
    // Read textarea input
    const inputText = userInput.value;
    
    // Read selected dropdown value
    const selectedAction = actionSelect.value;
    
    // Validate input
    if (!inputText.trim()) {
        output.innerHTML = '<p class="error">⚠️ Please enter some text first!</p>';
        return;
    }
    
    // Display "Processing..." message
    output.innerHTML = '<p class="processing">⏳ Processing...</p>';
    
    // Disable button during processing
    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing...';
    
    try {
        // Send POST request to Flask backend
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: inputText,
                tool: selectedAction
            })
        });
        
        // Check if response is ok
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        // Parse JSON response
        const data = await response.json();
        
        // Display the result
        displayResult(data.result, selectedAction, inputText);
        
    } catch (error) {
        // Handle errors
        output.innerHTML = `
            <p class="error">❌ Error: ${error.message}</p>
            <p class="error-detail">Make sure the Flask backend is running at ${API_URL}</p>
        `;
        console.error('Fetch error:', error);
    } finally {
        // Re-enable button
        submitBtn.disabled = false;
        submitBtn.textContent = 'Process';
    }
}

// Function to display results based on action
function displayResult(backendResult, action, text) {
    let result = '';
    
    switch(action) {
        case 'summarize':
            result = `
                <div class="result-card">
                    <h3>📝 Summary</h3>
                    <p><strong>Action:</strong> Summarize</p>
                    <p><strong>Input Length:</strong> ${text.length} characters</p>
                    <p><strong>Word Count:</strong> ${text.trim().split(/\s+/).length} words</p>
                    <hr>
                    <p class="result-text"><strong>Backend Response:</strong></p>
                    <p class="backend-response">${backendResult}</p>
                </div>
            `;
            break;
            
        case 'explain':
            result = `
                <div class="result-card">
                    <h3>💻 Code Explanation</h3>
                    <p><strong>Action:</strong> Explain Code</p>
                    <p><strong>Lines of Code:</strong> ${text.split('\n').length}</p>
                    <p><strong>Characters:</strong> ${text.length}</p>
                    <hr>
                    <p class="result-text"><strong>Backend Response:</strong></p>
                    <p class="backend-response">${backendResult}</p>
                </div>
            `;
            break;
            
        case 'quiz':
            result = `
                <div class="result-card">
                    <h3>📚 Quiz Generated</h3>
                    <p><strong>Action:</strong> Generate Quiz</p>
                    <p><strong>Based on:</strong> ${text.trim().split(/\s+/).length} words</p>
                    <hr>
                    <p class="result-text"><strong>Backend Response:</strong></p>
                    <p class="backend-response">${backendResult}</p>
                </div>
            `;
            break;
            
        default:
            result = `<p class="backend-response">${backendResult}</p>`;
    }
    
    output.innerHTML = result;
}

// Function to clear output
function clearOutput() {
    output.innerHTML = '<p class="placeholder">Your results will appear here...</p>';
}

// Add event listener to submit button
submitBtn.addEventListener('click', processInput);

// Add event listener to clear output when user starts typing
userInput.addEventListener('input', () => {
    if (userInput.value.trim() === '') {
        clearOutput();
    }
});

// Optional: Add Enter key support (Ctrl+Enter to submit)
userInput.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
        processInput();
    }
});

// Log initial state (for debugging)
console.log('Student Dashboard Loaded!');
console.log('Available actions:', Array.from(actionSelect.options).map(opt => opt.value));
