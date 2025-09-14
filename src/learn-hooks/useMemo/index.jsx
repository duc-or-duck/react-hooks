import { useEffect, useMemo, useState } from "react";

export default function UseMemoVsUseEffectDemo() {
  const [count, setCount] = useState(0);
  const [effectCount, setEffectCount] = useState(0);

  // ❌ useMemo không nên gọi setState
  // ✅ Chỉ dùng để tính toán giá trị memoized
  const memoizedValue = useMemo(() => {
    console.log("👉 useMemo chạy trong Render phase");
    return count * 2; // ví dụ: tính toán nặng
  }, [count]);

  // ✅ useEffect để làm side-effect hoặc update state sau commit
  useEffect(() => {
    console.log("👉 useEffect chạy trong Commit phase");
    setEffectCount(count + 5);
  }, [count]);

  return (
    <>
      <p>Count: {count}</p>
      <p>Memoized Value (count * 2): {memoizedValue}</p>
      <p>Effect Count (count + 5): {effectCount}</p>

      <button onClick={() => setCount(count + 1)}>Tăng Count</button>
    </>
  );
}
