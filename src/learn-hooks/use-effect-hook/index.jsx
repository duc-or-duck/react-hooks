// Import các hook cần thiết từ React
import { useContext, useEffect, useState } from "react";
// Import context để lấy theme (light/dark) từ ThemeContext
import ThemeContext from "../../ThemeContext";

const UseEffectExample = () => {
  // State lưu danh sách posts lấy từ API
  const [data, setData] = useState([]);
  // State quản lý userId hiện tại để fetch posts
  const [userId, setUserId] = useState(1);

  // useEffect: chạy khi component mount hoặc khi userId thay đổi
  useEffect(() => {
    // Cờ kiểm tra xem component có còn mounted không
    // để tránh setState khi component đã unmount
    let isMounted = true;

    // AbortController giúp cancel request fetch nếu cần cleanup
    const controller = new AbortController();

    // Gọi API để lấy danh sách posts theo userId
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`, {
      signal: controller.signal, // gắn signal để có thể hủy request
    })
      .then((response) => {
        if (!response.ok) throw new Error("Network response was not ok");
        return response.json();
      })
      .then((json) => {
        // Chỉ set state khi component vẫn còn mounted
        if (isMounted) setData(json);
      })
      .catch((error) => {
        // Nếu fetch bị hủy thì bỏ qua, còn lại thì log lỗi
        if (error.name !== "AbortError") {
          console.error("Fetch error:", error);
        }
      });

    // Cleanup function: chạy khi unmount hoặc trước khi effect chạy lại
    return () => {
      isMounted = false; // báo hiệu rằng component đã unmount
      controller.abort(); // hủy request fetch đang chạy
    };
  }, [userId]); // Dependency: effect sẽ chạy lại khi userId thay đổi

  // Lấy theme và hàm toggleTheme từ context
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    // className lấy từ theme context (ví dụ: "light" hoặc "dark")
    <div className={theme}>
      <h2>Posts of User {userId}</h2>

      {/* Nút chuyển sang user tiếp theo (tăng userId) */}
      <button onClick={() => setUserId((prev) => prev + 1)}>Next User</button>

      {/* Render danh sách post */}
      <ul>
        {data.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>

      {/* Nút để toggle theme (light/dark) */}
      <button onClick={toggleTheme}>{theme}</button>
    </div>
  );
};

export default UseEffectExample;
