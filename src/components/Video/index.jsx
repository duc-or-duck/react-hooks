import { forwardRef, useImperativeHandle, useRef } from "react";
import myCar from "../../assets/videos/myCar.mp4"; // Import resolve thành URL string

const Video = forwardRef((props, ref) => {
  const videoRef = useRef(null);

  // useImperativeHandle: Expose custom methods qua ref cho parent
  useImperativeHandle(ref, () => ({
    playVideo: () => {
      if (videoRef.current) {
        videoRef.current.play();
      }
    },
    pauseVideo: () => {
      if (videoRef.current) {
        videoRef.current.pause();
      }
    },
  }));

  return (
    <video
      ref={videoRef}
      autoPlay
      muted // Bắt buộc cho autoplay hoạt động cross-browser
      src={myCar}
      width={200} // Số, không cần 'px'
      height={200}
      controls
      preload="metadata" // Load metadata nhanh, tiết kiệm bandwidth
      loop // Thêm nếu muốn loop video (tùy chọn, phù hợp demo car)
      title="Video demo xe hơi" // Accessibility
    >
      Trình duyệt không hỗ trợ video. Vui lòng cập nhật trình duyệt.
    </video>
  );
});

Video.displayName = "Video"; // Best practice cho debugging

export { Video };
