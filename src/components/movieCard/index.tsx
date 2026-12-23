import { MovieType } from "@/types";
import "./index.scss";

export default function MovieCard(props: MovieType) {
    const rating = props.vote_average ? props.vote_average.toFixed(1) : "--";

    return (
        <article className="movie-card">
            <div className="movie-poster">
                {props.poster_path ? (
                    <img
                        src={`https://image.tmdb.org/t/p/w500/${props.poster_path}`}
                        alt={`Pôster de ${props.title}`}
                    />
                ) : (
                    <div className="poster-placeholder" aria-label="Pôster indisponível">
                        {props.title.charAt(0)}
                    </div>
                )}
                <span className="movie-rating" aria-label={`Nota ${rating}`}>
                    {rating}
                </span>
            </div>
            <div className="movie-info">
                <h2 className="movie-title">{props.title}</h2>
                <p className="movie-description">
                    {props.overview || "Sinopse ainda não disponível."}
                </p>
            </div>
        </article>
    )
}

// 8461ab031740489c45ebf9e5071c2eeb

// https://api.themoviedb.org/3/discover/movie