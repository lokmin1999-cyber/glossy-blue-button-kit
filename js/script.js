const status = document.getElementById('status');

function ripple(button, event) {
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  // Keyboard clicks have no pointer position, so start from the center
  const x = event.detail ? event.clientX - rect.left : rect.width / 2;
  const y = event.detail ? event.clientY - rect.top : rect.height / 2;
  const dot = document.createElement('span');
  dot.className = 'ripple';
  dot.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px`;
  button.appendChild(dot);
  dot.addEventListener('animationend', () => dot.remove());
}

document.querySelectorAll('.kit button').forEach((button) => {
  button.addEventListener('click', (event) => {
    const name = button.getAttribute('aria-label');
    const role = button.getAttribute('role');
    if (role) { // checkboxes and switches
      const on = button.getAttribute('aria-checked') !== 'true';
      button.setAttribute('aria-checked', on);
      status.textContent = `${name}: ${on ? 'on' : 'off'}`;
    } else {     // push buttons stay lit until clicked again
      const active = button.classList.toggle('active');
      button.setAttribute('aria-pressed', active);
      status.textContent = `${name}: ${active ? 'active' : 'inactive'}`;
    }
    if (role !== 'switch') ripple(button, event);
  });
});
