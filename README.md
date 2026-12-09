# Mental Care Path 

Requires Node.js (LTS). Open this folder in VS Code, then use two terminals:

Terminal 1 (backend, http://localhost:5000)
    cd backend
    npm install
    npm start

Terminal 2 (frontend, http://localhost:3000)
    cd frontend
    npm install
    npm start

Notes
- Replace frontend/src/pages/home.png with your own background image.
- Login/Register users are stored in memory only (lost when the backend restarts).
- The chatbot reply is a placeholder; connect Rasa / Google NLP in backend/server.js.
