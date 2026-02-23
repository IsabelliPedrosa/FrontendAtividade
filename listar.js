const tabela = document.getElementById('tabela-musicas')

fetch('http://localhost:3000/musicas')
  .then(response => response.json())
  .then(data => {
    data.forEach(musica => {
      const linha = document.createElement('tr')

      linha.innerHTML = `
        <td>${musica.id}</td>
        <td>${musica.titulo}</td>
        <td>${musica.artista}</td>
        <td>${musica.album ?? '-'}</td>
        <td>${musica.genero ?? '-'}</td>
        <td>${musica.ano ?? '-'}</td>
        <td>${new Date(musica.created_at).toLocaleString()}</td>
      `

      tabela.appendChild(linha)
    })
  })
  .catch(error => console.error('Erro:', error))