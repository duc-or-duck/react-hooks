// 👉 useRef là một React Hook cho phép bạn lưu trữ và tham chiếu đến một giá trị tồn tại xuyên suốt vòng đời của component, nhưng khi giá trị này thay đổi sẽ không kích hoạt quá trình re-render.

import { useEffect, useRef, useState } from "react";

// Nó thường dùng trong 2 tình huống chính:

// Tham chiếu DOM – ví dụ như focus vào một input, play/pause video, scroll tới một phần tử.

// Lưu trữ giá trị mutable – như interval ID, bộ đếm, giá trị tạm tính toán… mà bạn không muốn lưu trong state vì state thay đổi sẽ gây re-render không cần thiết.

// cú pháp: const ref = useRef(initial_value);

// useRef trả vê 1 đối tượng với một thuôc tính duy nhất, thuộc tính current
// thuộc tính current ban đầu được gán bằng initial_value mà bạn truyền vào. Sau đó giá trị này có thể thay đổi
// nếu truyền đối tượng ref này làm thuộc tính ref cho 1 phần tử JSX, React sẽ gán current bằng chính Node DOM đó.
// Ở những lần render tiếp theo, useRef sẽ luôn trả về cùng một đối tượng( giữ nguyên tham chiếu ) có {current} dùng để lưu giá trị hoặc tham chiếu DOM, thay đổi mà không gây re-render.

// vd: lưu số  lần component đã render

export function UseRefDemo() {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  useEffect(() => {
    console.log("Đã re-render");
  });
  return (
    <>
      <p>Không dùng ref: {count}</p>
      <p>Có dùng ref: {countRef.current}</p>
      <button onClick={() => setCount((count) => count + 1)}>
        Tăng không ref
      </button>
      <button
        onClick={() => {
          countRef.current += 1;
          console.log(countRef.current);
        }}
      >
        Tăng có ref
      </button>
    </>
  );
}
