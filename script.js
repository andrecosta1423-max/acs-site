// MENU MOBILE
function toggleMenu() {
  const menu = document.getElementById('mobileNav');
  menu.classList.toggle('active');
}

// WHATSAPP
function toggleWhatsapp() {
  const box = document.getElementById('whatsappBox');
  box.classList.toggle('active');
}

// ANIMAÇÃO AO ROLAR
function revealElements() {
  const reveals = document.querySelectorAll('.reveal');

  reveals.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealElements);
window.addEventListener('load', revealElements);

// FORMULÁRIO EMAILJS
function enviarMensagem(event) {
  event.preventDefault();

  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;
  const mensagem = document.getElementById('mensagem').value;

  const botao = document.querySelector('.contact-form button');

  botao.innerText = 'Enviando...';

  emailjs.send(
    'service_dmhirsn',
    'template_sida2ol',
    {
      nome: nome,
      email: email,
      mensagem: mensagem,
    }
  )
  .then(() => {
    botao.innerText = 'ENVIAR MENSAGEM';

    alert('Mensagem enviada com sucesso!');

    document.querySelector('.contact-form').reset();
  })
  .catch((erro) => {
    botao.innerText = 'ENVIAR MENSAGEM';

    alert('Erro ao enviar email.');

    console.log(erro);
  });
}