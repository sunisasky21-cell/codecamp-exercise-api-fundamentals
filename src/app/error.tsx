"use client"; // Instruct Next.js that this is a Client Component (allows user interactivity like buttons)

export default function Error({
  error,      // Received error object from the system
  reset,      // Function to trigger a re-render/reload of the segment
}: {
  error: Error;       // Defined error type
  reset: () => void;  // Defined reset function type
}) {
  return (
    // UI that will be displayed to the user when an error occurs
    <div> 
      <h2>Something went wrong</h2> {/* หัวข้อบอกว่ามีอะไรบางอย่างผิดพลาด */}
      <p>{error.message}</p>        {/* แสดงให้โปรแกรมเมอร์ดูว่ามันพังเพราะอะไร */}
      <button onClick={reset}>Try Again</button> {/* ปุ่มกดรีเซ็ตเพื่อให้ระบบลองใหม่อีกครั้ง */}
    </div>
  );
}