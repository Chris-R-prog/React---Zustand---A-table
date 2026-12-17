const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <span className="brand-name">À table !</span>
          <p>Le plaisir de cuisiner, chaque jour.</p>
        </div>

        <div className="footer-meta">
          <p className="footer-copyright">
            &copy; {currentYear} À table !
          </p>
          <p className="footer-api-credit">
            Recettes et données fournies par{" "}
            <a
              href="https://www.themealdb.com/"
              target="_blank"
              rel="noreferrer"
            >
              TheMealDB
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
