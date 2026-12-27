{
  const form = document.querySelector('#form');
  const output = document.querySelector('#out');
  form.addEventListener('input', event => {
    output.replaceChildren();
    event.target.setCustomValidity('');
  });
  form.addEventListener('reset', () => output.replaceChildren());
  form.onsubmit = event => {
    event.preventDefault();
    const fields = form.elements;
    const contact = fields.Contact.value.trim();
    if (contact && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) &&
        !(/^\+?[\d ()-]+$/.test(contact) && /^\d{7,15}$/.test(contact.replace(/\D/g,'')))) {
      fields.Contact.setCustomValidity('Enter a valid email or phone number, or leave this blank.');
    }
    for (const input of [fields.Name, fields.Project]) {
      if (!input.value.trim()) input.setCustomValidity('Enter a few words here.');
    }
    if (!form.reportValidity()) return;
    const msg = [...new FormData(form)].filter(([,v])=>v.trim()).map(([k,v])=>k+' — '+v.trim()).join('\n');
    output.textContent = 'Preview only. Choose how to send your enquiry.\n\n'+msg+'\n\n';
    const add = (title, url) => {
      const link = document.createElement('a');
      link.className='btn';
      link.textContent=title;
      link.href=url;
      link.target='_blank';
      link.rel='noopener noreferrer';
      output.append(link,' ');
    };
    add('Open WhatsApp','https://wa.me/919329083328?text='+encodeURIComponent(msg));
    add('Open email','mailto:bhargavgmaditya@gmail.com?subject=Project%20enquiry&body='+encodeURIComponent(msg));
  };
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(({target,isIntersecting})=>{
      if(isIntersecting){target.classList.add('appear');observer.unobserve(target);}
    }));
    document.querySelectorAll('section h2,.proj h3,.proj p,.proj li,.svc,.shots img').forEach(el=>observer.observe(el));
  }
}
