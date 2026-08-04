emailjs.init('89uV-p5PRqLngvD-4');

document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();

  emailjs.sendForm('service_bwgik4l', 'template_t7pe04b', this)
    .then(() => {
      alert('Mensagem enviada com sucesso!');
      this.reset();
    })
    .catch(() => {
      alert('Erro ao enviar. Tente novamente.');
    });
});