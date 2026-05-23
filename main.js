// Yhefer Company - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
  const nombreInput = document.getElementById('nombre');
  const colorInput = document.getElementById('color');
  const saludarBtn = document.getElementById('saludarBtn');
  const fondoBtn = document.getElementById('fondoBtn');
  const limpiarBtn = document.getElementById('limpiarBtn');
  const saludoOutput = document.getElementById('saludo');
  const errorOutput = document.getElementById('error');

  // Mostrar saludo personalizado
  if (saludarBtn) {
    saludarBtn.addEventListener('click', function() {
      const nombre = nombreInput.value.trim();
      
      if (nombre === '') {
        errorOutput.textContent = '⚠️ Por favor, ingresa tu nombre.';
        saludoOutput.textContent = '';
      } else {
        errorOutput.textContent = '';
        saludoOutput.textContent = `¡Hola, ${nombre}! Bienvenido a Yhefer Company S.A.C. 🎉`;
      }
    });
  }

  // Cambiar color de fondo
  if (fondoBtn) {
    fondoBtn.addEventListener('click', function() {
      const color = colorInput.value;
      document.body.style.backgroundColor = color;
    });
  }

  // Limpiar formulario y restablecer fondo
  if (limpiarBtn) {
    limpiarBtn.addEventListener('click', function() {
      nombreInput.value = '';
      colorInput.value = '#0b5ed7';
      saludoOutput.textContent = '';
      errorOutput.textContent = '';
      document.body.style.backgroundColor = '#f5f7fa';
    });
  }
});
