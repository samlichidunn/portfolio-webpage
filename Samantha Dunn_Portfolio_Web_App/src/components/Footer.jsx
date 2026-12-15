export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Samantha Dunn</span>
        <span>Designed & built with React <span className="footer-spark">✳</span></span>
      </div>
    </footer>
  );
}
