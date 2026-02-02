AI-Powered Text Summarizer (Hybrid Approach)
A sophisticated web tool designed to distill long articles and scientific texts into concise, readable summaries. This project showcases a robust integration between cloud-based Large Language Models (LLMs) and local machine learning fallbacks.

🌟 Overview
This application provides an end-to-end solution for text summarization. Its standout feature is the Hybrid Intelligent Routing: it primarily utilizes Google's Gemini API for high-performance summarization, with an automated fallback to a local T5-Small model if the cloud service is unavailable or quotas are exceeded.

🛠 Technologies Used
Backend
Node.js & Express.js: Scalable server architecture.

Google Generative AI (Gemini 1.5 Flash): Primary LLM for high-accuracy summarization.

Transformers.js (@xenova): Enabling local execution of the T5-Small model within the Node.js environment.

Custom Middleware: Centralized error handling and async management.

Frontend
Vanilla JavaScript (ES6+): Efficient DOM manipulation and asynchronous API handling.

Local Storage API: Persistent user history tracking with delete functionality.

jsPDF Library: Client-side PDF generation and export.

CSS3 Flexbox: Custom responsive design for mobile and desktop compatibility.

🚀 How to Run the Project
Clone the repository:

Bash
git clone <your-repository-url>
cd ai-summarizer-sciencewerx
Install dependencies:

Bash
npm install
Environment Setup: Create a .env file in the root directory and add your API key:

Plaintext
GEMINI_API_KEY=your_google_gemini_api_key
PORT=3000
Launch the Application:

Bash
npm start
Note: On the first run, the system will download the T5-Small model weights (~200MB) to the /models directory.

Access the UI: Navigate to http://localhost:3000 in your web browser.

📈 Future Improvements (With More Time)
User Authentication: Implement Firebase or Auth0 to allow users to sync their summarization history across devices.

PDF/Document Upload: Integrate a parsing engine (like pdf-parse) to allow users to upload research papers directly for summarization.

Multi-Language Support: Expand the T5 fallback and Gemini prompts to support multi-lingual summarization (Arabic, Spanish, etc.).

Vector Embeddings: Use embeddings to allow "Chat with Document" functionality, letting users ask specific questions about the summarized text.

Advanced Fallback Logic: Implementing a "Circuit Breaker" pattern to more efficiently manage the switch between Cloud and Local AI.

Developed for ScienceWerx Technical Assessment.