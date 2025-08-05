const chatbot = document.getElementById('chatbot');
const toggle = document.getElementById('chatbot-toggle');
const body = document.getElementById('chatbot-body');
const input = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');

toggle.addEventListener('click', () => {
  chatbot.classList.toggle('chatbot-closed');
  chatbot.classList.toggle('chatbot-open');
});

const responses = {
  "experience": "Ikechukwu has worked as a Social Media Manager at Darius Place, Executive Assistant at Aju Global Media, Virtual Assistant at OnePoint Insurance, and Recruiter at Greenlife Healthcare. He has 3+ years of experience in digital strategy and executive support.",
  "skills": "His key skills include Social Media Management, CRM & Data Analysis, Executive Support, Workflow Automation, WordPress, and Client Relationship Management.",
  "projects": "He helped launch OnePoint Insurance's website, grew Darius Place's social media by 10x, and co-hosts 'The NPPC' podcast on Nigerian politics.",
  "education": "He holds an OND in Computer Science from Federal Polytechnic Nekede and certifications in Virtual Assistance (ALX), Digital Marketing (Google), and CompTIA A+.",
  "contact": "You can reach him at +234 813 719 8889 or theikechukwuejimadu@gmail.com. LinkedIn: linkedin.com/in/ikechukwuejimadu"
};

sendBtn.addEventListener('click', sendMessage);
input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
  const q = input.value.trim().toLowerCase();
  if (!q) return;

  body.innerHTML += `<p><strong>You:</strong> ${q}</p>`;
  let reply = "I'm not sure. Ask about his experience, skills, education, or contact info.";

  for (let key in responses) {
    if (q.includes(key)) {
      reply = responses[key];
      break;
    }
  }

  body.innerHTML += `<p><strong>AI:</strong> ${reply}</p>`;
  input.value = '';
  body.scrollTop = body.scrollHeight;
}