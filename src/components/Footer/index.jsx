// Header.js
import { useContext } from "react";
import { ThemeContext } from "../../learn-hooks/use-context-hook"; // Giả sử path đúng

function Footer() {
  const { theme } = useContext(ThemeContext);

  // Fix: Sử dụng className giống Provider, nhưng chỉ lấy phần chính (hoặc full nếu cần)

  return (
    <footer
      style={{
        backgroundColor: theme == "dark" ? "black" : "white",
        width: "400px",
        height: "200px",
      }}
    >
      Footer
    </footer>
  );
}

export default Footer;
