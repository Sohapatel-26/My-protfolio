function Footer() {
  return (
    <>
    <footer className="footer">

      <p>
        &copy;{new Date().getFullYear()} Soha Build with React + Vite
      </p>

      <nav>
        <a
          href="https://github.com/Sohapatel-26"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/soha-patel-879818403?utm_source=share_via&utm_content=profile&utm_medium=member_android"
          target="_blank"
          rel="noreferrer"
        >
          Linkedin
        </a>
      </nav>

    </footer>
</>
  );
}

export default Footer;