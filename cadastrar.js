const form = document.getElementById('form-musica')

form.addEventListener('submit', (e) => {
  e.preventDefault()

  const musica = {
    titulo: document.getElementById('titulo').value,
    artista: document.getElementById('artista').value,
    album: document.getElementById('album').value,
    genero: document.getElementById('genero').value,
    ano: document.getElementById('ano').value
  }

  fetch('http://localhost:3000/musicas', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(musica)
  })
    .then(response => response.json())
    .then(data => {
      alert(data.message)
      window.location.href = 'index.html'
    })
    .catch(error => console.error('Erro:', error))
})