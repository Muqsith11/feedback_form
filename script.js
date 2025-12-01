// Basic client-side validation and fake submit (no server).
document.getElementById('feedbackForm').addEventListener('submit', async function(evt){
  evt.preventDefault();
  const form = evt.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const responseEl = document.getElementById('response');

  // simple validations
  if(name.length < 2){ responseEl.style.color='crimson'; responseEl.textContent='Please enter a valid name.'; return; }
  if(!/^\S+@\S+\.\S+$/.test(email)){ responseEl.style.color='crimson'; responseEl.textContent='Please enter a valid email.'; return; }
  if(message.length < 10){ responseEl.style.color='crimson'; responseEl.textContent='Please enter a longer message (min 10 chars).'; return; }

  // simulate sending (in real use, call your backend endpoint here)
  responseEl.style.color='black';
  responseEl.textContent='Sending...';

  try{
    await new Promise(r => setTimeout(r, 900)); // fake delay
    responseEl.style.color='green';
    responseEl.textContent = `Thanks ${name}! Your message has been received.`;
    form.reset();
  }catch(err){
    responseEl.style.color='crimson';
    responseEl.textContent='Oops — something went wrong. Try again.';
  }
});
