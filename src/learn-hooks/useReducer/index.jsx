import React, { useReducer } from "react";

// Initial state
const initialState = { count: 0 };

// Reducer function: Nhận state hiện tại và action, trả về state mới
function reducer(state, action) {
  console.log("🔍 Reducer được gọi với state hiện tại:", state);
  console.log("📦 Action nhận được:", action);

  switch (action.type) {
    case "INCREMENT": {
      // ✅ Bọc trong {} để tránh ESLint no-case-declarations
      const newState = { ...state, count: state.count + 1 };
      console.log("➕ Tính toán state mới (INCREMENT):", newState);
      return newState;
    }

    case "DECREMENT": {
      // ✅ Bọc trong {} tương tự
      const updatedState = { ...state, count: state.count - 1 };
      console.log("➖ Tính toán state mới (DECREMENT):", updatedState);
      return updatedState;
    }

    case "RESET": {
      // ✅ Thêm case RESET để hoạt động đúng
      const resetState = initialState;
      console.log("🔄 Tính toán state mới (RESET):", resetState);
      return resetState;
    }

    default: {
      // ✅ Bọc default nếu cần, nhưng không bắt buộc
      console.log("❌ Action không hợp lệ, giữ nguyên state");
      return state;
    }
  }
}

function CounterWithReducer() {
  // Khởi tạo useReducer: Trả về [state, dispatch]
  const [state, dispatch] = useReducer(reducer, initialState);

  console.log("🎨 Render component với state hiện tại:", state);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Ví dụ useReducer: Theo dõi luồng hoạt động</h2>
      <p>
        Count hiện tại: <strong>{state.count}</strong>
      </p>

      <button
        onClick={() => {
          console.log("👆 Click INCREMENT, dispatch action...");
          dispatch({ type: "INCREMENT" });
        }}
        style={{ margin: "5px", padding: "10px" }}
      >
        Tăng (+1)
      </button>

      <button
        onClick={() => {
          console.log("👆 Click DECREMENT, dispatch action...");
          dispatch({ type: "DECREMENT" });
        }}
        style={{ margin: "5px", padding: "10px" }}
      >
        Giảm (-1)
      </button>

      <button
        onClick={() => {
          console.log("🔄 Click RESET, dispatch action...");
          dispatch({ type: "RESET" });
        }}
        style={{ margin: "5px", padding: "10px" }}
      >
        Reset (về 0)
      </button>

      <p>
        <small>
          Mở Console để theo dõi logs: dispatch → reducer → state mới →
          re-render!
        </small>
      </p>
    </div>
  );
}

export default CounterWithReducer;
