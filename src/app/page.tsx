import MovieList from "@/components/movieList";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main id="top" className={styles.page}>
      <MovieList />
    </main>
  );
}
