'use client';

import "./index.scss";
import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import MovieCard from "../movieCard";
import { MovieType } from "@/types";

export default function MovieList() {
    const [movies, setMovies] = useState<MovieType[]>([]);
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios({
            method: "GET",
            url: "https://api.themoviedb.org/3/discover/movie",
            params: {
                api_key: process.env.NEXT_PUBLIC_TMDB_API_KEY,
                language: "pt-BR",
                sort_by: "popularity.desc",
            }
        }).then((response) => {
            setMovies(response.data.results);
        }).finally(() => {
            setLoading(false);
        });
    }, []);

    const filteredMovies = useMemo(() => {
        const term = query.trim().toLowerCase();
        if (!term) return movies;

        return movies.filter((movie) =>
            movie.title.toLowerCase().includes(term)
        );
    }, [movies, query]);

    return (
        <section className="catalog" id="catalogo">
            <header className="catalog-header">
                <div>
                    <p className="catalog-eyebrow">Seleção da semana</p>
                    <h1>Em destaque</h1>
                </div>
                <label className="catalog-search">
                    <span className="search-icon" aria-hidden="true"></span>
                    <span className="sr-only">Buscar filme</span>
                    <input
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Buscar filme"
                    />
                </label>
            </header>

            {loading ? (
                <div className="loading-state" role="status">Carregando filmes...</div>
            ) : (
                <>
                    <p className="catalog-count">
                        {filteredMovies.length} {filteredMovies.length === 1 ? "filme" : "filmes"}
                    </p>
                    <div className="movie-list">
                        {filteredMovies.map((movie) => (
                            <MovieCard
                                key={movie.id}
                                id={movie.id}
                                title={movie.title}
                                overview={movie.overview}
                                poster_path={movie.poster_path}
                                vote_average={movie.vote_average}
                            />
                        ))}
                    </div>
                </>
            )}
        </section>
    )
}

// 8461ab031740489c45ebf9e5071c2eeb

// https://api.themoviedb.org/3/discover/movie