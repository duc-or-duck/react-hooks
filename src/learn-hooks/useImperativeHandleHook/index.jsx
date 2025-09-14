// CustomInput.tsx
import React, { useImperativeHandle, forwardRef } from "react";

// Dùng forwardRef bọc luôn ở đây
const CustomInput = forwardRef((props, ref) => {
  useImperativeHandle(ref, () => ({
    alertHi: () => alert("Hi"),
    logSomething: () => console.log("Hello from CustomInput"),
  }));

  return <input style={{ backgroundColor: "red" }} {...props} />;
});

// Export mặc định
export default CustomInput;
