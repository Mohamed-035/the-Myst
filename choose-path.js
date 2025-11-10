const choices = document.querySelectorAll('.choice');
const continueBtn = document.getElementById('continueBtn');
const mainContainer = document.querySelector('.container');
let selectedChoice = null;

choices.forEach(choice => {
  choice.addEventListener('click', () => {
    // إزالة التحديد السابق
    choices.forEach(c => c.classList.remove('selected'));
    // تمييز الخيار الحالي
    choice.classList.add('selected');
    selectedChoice = choice.getAttribute('data-choice');
    continueBtn.disabled = false;
  });
});

continueBtn.addEventListener('click', () => {
  if (!selectedChoice) return;

  // حفظ الاختيار في localStorage (اختياري)
  localStorage.setItem('userPath', selectedChoice);

  // إنشاء واجهة الرسالة داخل نفس الصفحة
  mainContainer.innerHTML = `
    <div class="confirmation-box">
      <h1>✅ Registration Complete!</h1>
      <p>You have successfully joined <strong>The Myst</strong> under the 
      <span class="highlight">${selectedChoice.charAt(0).toUpperCase() + selectedChoice.slice(1)}</span> department.</p>
      <p>Please check your email soon — we’ll contact you with more details. 💌</p>
      <div class="loader"></div>
    </div>
  `;

  // CSS بسيط للرسالة
  const style = document.createElement('style');
  style.innerHTML = `
    .confirmation-box {
      text-align: center;
      color: white;
      background: rgba(255,255,255,0.05);
      border: 2px solid #00ffae;
      border-radius: 20px;
      padding: 50px 40px;
      box-shadow: 0 0 20px rgba(0,255,174,0.3);
      max-width: 450px;
      margin: 100px auto;
      animation: fadeIn 0.8s ease-in-out;
    }
    .confirmation-box h1 {
      color: #00ffae;
      font-size: 2rem;
      margin-bottom: 15px;
    }
    .confirmation-box p {
      font-size: 1.1rem;
      color: #ddd;
      line-height: 1.6;
    }
    .highlight {
      color: #00ffae;
      font-weight: bold;
    }
    .loader {
      width: 60px;
      height: 60px;
      border: 5px solid #00ffae;
      border-top: 5px solid transparent;
      border-radius: 50%;
      margin: 30px auto 0;
      animation: spin 1s linear infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);
});
