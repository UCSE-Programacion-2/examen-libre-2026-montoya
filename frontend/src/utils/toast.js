let temporizador;

// Muestra un mensajito abajo de la pantalla durante 2,5 segundos
export function mostrarToast(mensaje) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status'); // los lectores de pantalla lo anuncian
    document.body.append(toast);
  }

  toast.textContent = mensaje;
  toast.classList.add('toast-visible');

  clearTimeout(temporizador);
  temporizador = setTimeout(() => toast.classList.remove('toast-visible'), 2500);
}
