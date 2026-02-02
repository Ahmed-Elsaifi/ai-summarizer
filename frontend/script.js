document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('summarizeBtn');
    const input = document.getElementById('textInput');
    const resultArea = document.getElementById('resultArea');
    const resultContent = document.getElementById('resultContent');
    const historyList = document.getElementById('historyList');

    loadHistory();

    btn.addEventListener('click', async () => {
        const text = input.value.trim();
        if (!text) return alert("Please enter text!");

        
        btn.disabled = true;
        btn.innerText = "Summarizing...";

        try {
            const response = await fetch('http://localhost:3000/api/summarize', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
            });

            const result = await response.json();

            if (result.status === 'success') {
                displayResult(result.data.summary);
                saveToHistory(text, result.data.summary);
            } else {
                alert("Note: " + (result.message === "API_QUOTA_EXCEEDED" ? "Too many requests. Please wait 1 minute." : result.message));
            }
        } catch (error) {
            console.error("Fetch Error:", error);
            alert("Check if the Backend Server is running!");
        } finally {

            btn.disabled = false;
            btn.innerText = "Summarize Now"; 
        }
    });

    function displayResult(summary) {
        resultContent.innerText = summary;
        resultArea.classList.add('active');
    }

    function saveToHistory(originalText, summary) {
        const cartona = JSON.parse(localStorage.getItem('summaryHistory') || '[]');
        const title = originalText.substring(0, 40) + "...";
        
        const newItem = { 
            title, 
            original: originalText, 
            summary: summary, 
            date: new Date().toLocaleTimeString() 
        };

        cartona.unshift(newItem);
        localStorage.setItem('summaryHistory', JSON.stringify(cartona.slice(0, 10)));
        loadHistory();
    }

    function loadHistory() {
        const cartona = JSON.parse(localStorage.getItem('summaryHistory') || '[]');
        historyList.innerHTML = cartona.map((item, index) => `
            <div class="history-item" onclick="viewHistoryItem(${index})">
                <div class="history-info">
                    <strong>${item.title}</strong>
                    <small>${item.date}</small>
                </div>
                <span class="view-icon">👁️</span>
                
            </div>
        `).join('');
    }

    window.viewHistoryItem = (index) => {
        const cartona = JSON.parse(localStorage.getItem('summaryHistory') || '[]');
        const item = cartona[index];
        input.value = item.original;
        displayResult(item.summary);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
});
