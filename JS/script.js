window.document.addEventListener("DOMContentLoaded", function() {
  function capitalizar(texto){
      texto = texto.toLowerCase()
      return texto.replace(/(^|[\.!\?]\s+|\n+)([a-záéíóúâêôãõç])/g, (_, antes, letra) => antes + letra.toUpperCase())
  }

  const entrada = document.getElementById("input");
  const resultado = document.getElementById("resultado");
  const themeToggle = document.getElementById("themeToggle");
  const body = document.body;

  function limpar() {
      entrada.value = "";
      resultado.value = "";
  }

  function applyTheme(theme) {
      if (theme === 'light') {
          body.classList.add('light-theme');
          themeToggle.style.backgroundImage = 'url(\'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="var(--transform-btn-text-color)"><path d="M12 2a5 5 0 0 1 5 5c0 2.21-1.79 4-4 4s-4-1.79-4-4c0-2.76 2.24-5 5-5zM21 15h-2c0 2.48-2.02 4.5-4.5 4.5S10 17.48 10 15H8l-3 3h16z"></path></svg>\')';
      } else {
          body.classList.remove('light-theme');
          themeToggle.style.backgroundImage = 'url(\'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="var(--transform-btn-text-color)"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>\')';
      }
  }

  const savedTheme = localStorage.getItem('theme') || 'dark';
  applyTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
      const currentTheme = body.classList.contains('light-theme') ? 'light' : 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

      applyTheme(newTheme);
      localStorage.setItem('theme', newTheme);
  });

  document.getElementById("btnMaiuscula").addEventListener("click", function(){
      document.getElementById("resultado").value = entrada.value.toUpperCase();
  });

  document.getElementById("btnMinuscula").addEventListener("click", function(){
      document.getElementById("resultado").value = entrada.value.toLowerCase();
  });

  document.getElementById("capitalizar").addEventListener("click", function(){
      resultado.value = capitalizar(entrada.value);
  });

  document.getElementById("clear").addEventListener("click", limpar);
});