function BottomFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__bottom">
        © {year} Vhuthelu Resources. All rights reserved.
      </div>
    </footer>
  );
}

export default BottomFooter;