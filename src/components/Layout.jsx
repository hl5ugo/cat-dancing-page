export default function Layout({ children }) {
  return (
    <main className="layout">
      <h1 className="title">🎵 춤추는 고양이 🎵</h1>
      {children}
      <footer className="site-footer">
        <a href="/about.html">소개</a>
        <span aria-hidden="true"> · </span>
        <a href="/contact.html">문의</a>
        <span aria-hidden="true"> · </span>
        <a href="/privacy.html">개인정보처리방침</a>
      </footer>
    </main>
  );
}
