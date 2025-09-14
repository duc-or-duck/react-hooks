// Header.js
import { useContext } from "react";
import { ThemeContext } from "../../learn-hooks/use-context-hook"; // Giả sử path đúng

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  // Fix: Sử dụng className giống Provider, nhưng chỉ lấy phần chính (hoặc full nếu cần)

  return (
    <header
      style={{
        backgroundColor: theme == "dark" ? "black" : "white",
        width: "200px",
        height: "200px",
      }}
    >
      {" "}
      {/* Thay vì className={theme} */}
      <button onClick={toggleTheme}>Toggle Theme</button>
    </header>
  );
}

export default Header;
