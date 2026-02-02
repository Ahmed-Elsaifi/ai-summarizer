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



    window.viewHistoryItem = (index) => {
        const cartona = JSON.parse(localStorage.getItem('summaryHistory') || '[]');
        const item = cartona[index];
        input.value = item.original;
        displayResult(item.summary);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
});

window.deleteHistoryItem = (index, event) => {
    
    if (event) event.stopPropagation();
    
    if (confirm("Are you sure you want to delete this summary?")) {
        const cartona = JSON.parse(localStorage.getItem('summaryHistory') || '[]');
        cartona.splice(index, 1); 
        localStorage.setItem('summaryHistory', JSON.stringify(cartona));
        loadHistory(); 
    }
};
   function loadHistory() {
    const cartona = JSON.parse(localStorage.getItem('summaryHistory') || '[]');
    const historyList = document.getElementById('historyList');
    
    historyList.innerHTML = cartona.map((item, index) => `
        <div class="history-item" onclick="viewHistoryItem(${index})">
            <div class="history-info">
                <strong>${item.title}</strong>
                <small>${item.date}</small>
            </div>
            <div class="history-actions">
            <span class="view-icon">👁️</span>
                <button class="delete-btn" onclick="deleteHistoryItem(${index}, event)">🗑️</button>
            </div>
        </div>
    `).join('');
}


window.downloadSummaryPDF = () => {
    // 1. استدعاء المكتبة
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // 2. جلب النص من الصفحة
    const summaryText = document.getElementById('resultContent').innerText;

    if (!summaryText || summaryText.trim() === "") {
        alert("Please generate a summary first!");
        return;
    }

    // 3. إعداد شكل الصفحة (العنوان والتاريخ)
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(37, 99, 235); // لون أزرق براند
    doc.text("ScienceWerx AI Summary Report", 10, 20);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 10, 28);
    
    doc.line(10, 32, 200, 32); // خط فاصل

    // 4. معالجة النص (أهم خطوة لضمان الظهور)
    doc.setFontSize(12);
    doc.setTextColor(0);
    
    // وظيفة splitTextToSize بتقسم النص لسطور عشان م يخرجش بره الورقة
    const splitText = doc.splitTextToSize(summaryText, 180); 
    doc.text(splitText, 10, 42);

    // 5. التحميل التلقائي
    doc.save("Summary_Report.pdf");
};
