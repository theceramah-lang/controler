function showPage(menu) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  if (menu === 'lampu') {
    document.getElementById('menu-lampu').classList.add('active');
  } else if (menu === 'kipas') {
    document.getElementById('menu-kipas').classList.add('active');
  } else if (menu === 'ac') {
    document.getElementById('menu-ac').classList.add('active');
  } else {
    document.getElementById('menu-utama').classList.add('active');
  }
}

function updateStatus(id, checkbox) {
  const statusText = document.getElementById(id);
  if (checkbox.checked) {
    statusText.textContent = 'ON';
    statusText.style.color = '#00ff88';
  } else {
    statusText.textContent = 'OFF';
    statusText.style.color = '#ff5555';
  }
}
