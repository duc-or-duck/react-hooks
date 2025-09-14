// App.tsx
import React, { useRef, useEffect, useState } from "react";
import CustomInput from "./learn-hooks/useImperativeHandleHook";
import UseMemoVsUseEffectDemo from "./learn-hooks/useMemo";

export default function App() {
  const inputRef = useRef(null);
  const [value, setValue] = useState("");

  useEffect(() => {
    if (inputRef.current) {
      console.log("ref.current chính là object từ useImperativeHandle:");
      console.log(inputRef.current); // 👈 in ra cái object đó
    }
  }, [value]);

  return (
    <>
      <UseMemoVsUseEffectDemo />
      {/* <CustomInput
        ref={inputRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={() => inputRef.current.alertHi()}>Alert</button>
      <button onClick={() => inputRef.current.logSomething()}>Log</button> */}
    </>
  );
}
