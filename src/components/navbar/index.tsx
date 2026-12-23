import "./index.scss";

export default function Navbar() {
    return (
        <header className="navbar">
            <a className="navbar-brand" href="#top" aria-label="Ir para o início">
                <span className="brand-mark">C</span>
                <span>Cinebox</span>
            </a>
            <nav className="navbar-nav" aria-label="Navegação principal">
                <a className="active" href="#top">Em destaque</a>
                <a href="#catalogo">Catálogo</a>
            </nav>
        </header>
    )
}
