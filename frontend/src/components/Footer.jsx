export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <span>&copy; {currentYear} Attendance Management. All rights reserved.</span>
        <span className="powered-by">Powered by @Learningpath</span>
      </div>
    </footer>
  );
}
