# Sessão Dupla

Site para descobrir filmes a partir de um filme de que você gostou. Projeto pessoal, sem fins lucrativos. Funciona como site estático no GitHub Pages.

## Login
Não há servidor. Cada perfil fica no navegador da pessoa, cifrado com AES-256-GCM. A chave sai da senha por PBKDF2-SHA-256 (600 mil iterações). A senha não é guardada e não pode ser recuperada. Para trocar de aparelho, use "Baixar cópia cifrada".

Login com Google (opcional): o perfil fica na área reservada do Google Drive da própria pessoa. O código público do cliente vai em `js/config.js`.

## Fontes dos dados
Letterboxd (amostra pública de sdl60660/letterboxd_recommendations e lista oficial Top 500), IMDb Top 250 (crazyuploader/IMDb_Top_50), DLu/oscar_data, sidooms/MovieTweetings, prust/wikipedia-movie-data, hadley/ggplot2movies, TMDB 5000, Wikidata e Wikipédia.

Séries: IMDb (crazyuploader/IMDb_Top_50) e TVmaze (CC BY-SA 4.0), buscadas ao vivo pelo navegador. Animes: manami-project/anime-offline-database (ODbL 1.0) e AniList.
