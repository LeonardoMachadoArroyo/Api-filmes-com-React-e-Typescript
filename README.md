# Cinebox

Cinebox é uma aplicação Next.js que consulta os filmes mais populares no The Movie Database (TMDB) e apresenta os resultados em uma grade responsiva. A interface possui busca por título, estado de carregamento, pôster, sinopse e nota média de cada filme.

## Tecnologias

- Next.js 16
- React 19
- TypeScript
- SCSS/Sass
- Axios
- The Movie Database API

## Executando o projeto

1. Instale as dependências:

```bash
npm install
```

2. Execute o servidor de desenvolvimento:

```bash
npm run dev
```

3. Abra `http://localhost:3000` no navegador.

## Como a API funciona

A chamada principal está em `src/components/movieList/index.tsx`. Quando o componente é montado, o `useEffect` executa uma requisição HTTP usando Axios.

```typescript
axios({
  method: "GET",
  url: "https://api.themoviedb.org/3/discover/movie",
  params: {
    api_key: "SUA_CHAVE",
    language: "pt-BR",
    sort_by: "popularity.desc",
  },
});
```

### Ponto de entrada

- Método: `GET`
- URL base: `https://api.themoviedb.org/3/discover/movie`
- Finalidade: descobrir filmes e ordená-los por popularidade

### Entradas enviadas ao TMDB

| Parâmetro | Valor atual | Função |
| --- | --- | --- |
| `api_key` | Chave da API TMDB | Autoriza o acesso aos dados |
| `language` | `pt-BR` | Solicita títulos e sinopses em português do Brasil |
| `sort_by` | `popularity.desc` | Ordena do mais popular para o menos popular |

## Fluxo da resposta

1. A requisição é iniciada pelo `useEffect`.
2. Enquanto aguarda, `loading` permanece como `true` e a tela mostra `Carregando filmes...`.
3. Com sucesso, o Axios coloca os dados em `response.data`.
4. A lista chega em `response.data.results`.
5. `setMovies` salva os filmes no estado React.
6. O componente calcula os resultados filtrados pela busca.
7. Cada item é enviado para `MovieCard`.
8. Ao terminar, `loading` passa para `false`.

A busca não consulta a API novamente: ela filtra localmente os títulos já recebidos pelo TMDB.

## Estrutura da saída

O TMDB retorna um objeto com vários campos. Atualmente, o projeto usa estes principais:

```json
{
  "page": 1,
  "results": [
    {
      "id": 109860,
      "title": "Exemplo de filme",
      "overview": "Descrição do filme em português.",
      "poster_path": "/exemplo.jpg",
      "vote_average": 8.2
    }
  ],
  "total_pages": 100,
  "total_results": 2000
}
```

### Campos utilizados

| Campo | Tipo | Uso na interface |
| --- | --- | --- |
| `id` | `number` | Identificador único e chave do item no React |
| `title` | `string` | Nome do filme |
| `overview` | `string` | Sinopse exibida no card |
| `poster_path` | `string` | Caminho usado para montar a URL da imagem |
| `vote_average` | `number` | Nota média exibida no canto do pôster |

A URL completa de um pôster segue este formato:

```text
https://image.tmdb.org/t/p/w500{poster_path}
```

Exemplo:

```text
https://image.tmdb.org/t/p/w500/exemplo.jpg
```

O tipo usado pelo projeto está em `src/types/index.tsx`:

```typescript
export interface MovieType {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  vote_average: number;
}
```

## Componentes

- `src/app/page.tsx`: monta a página principal.
- `src/components/navbar/index.tsx`: renderiza a navegação superior.
- `src/components/movieList/index.tsx`: faz a requisição, controla carregamento e busca.
- `src/components/movieCard/index.tsx`: transforma um filme em um card visual.
- `src/types/index.tsx`: define o formato dos dados de um filme.

## Segurança da chave da API

Neste momento, a chave está escrita diretamente em `movieList/index.tsx`. Isso permite o projeto funcionar em desenvolvimento, mas expõe a chave a qualquer pessoa que inspeione o código do navegador.

Para uma versão publicada, guarde a chave em `.env.local`:

```env
NEXT_PUBLIC_TMDB_API_KEY=SUA_CHAVE
```

Depois, substitua o valor em `params`:

```typescript
api_key: process.env.NEXT_PUBLIC_TMDB_API_KEY,
```

O prefixo `NEXT_PUBLIC_` torna a variável acessível no navegador. Para proteger totalmente a chave, a melhor opção é criar uma rota de servidor no Next.js e fazer a chamada ao TMDB pelo backend.

## Possíveis resultados

- Lista preenchida: os filmes são renderizados na grade.
- Lista vazia pela busca: nenhum card corresponde ao título digitado.
- Pôster inexistente: o card mostra a primeira letra do título.
- Sinopse inexistente: o card mostra `Sinopse ainda não disponível.`
- Erro da API ou sem internet: o carregamento termina, mas os resultados não são exibidos.

## Scripts

```bash
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm run start   # executa o build de produção
```
