const BackgroundVideo = () => {
  const VIDEO_URL = 'https://res.cloudinary.com/pgfijp7f/video/upload/q_auto:eco,vc_h264/background_video.mp4';

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Video Layer */}
      <video
        src={VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />
      
      {/* Dark Overlay for Readability */}
      <div className="absolute inset-0 bg-primary-bg/40" />
      
      {/* Gradient Overlay for Depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-bg/60 via-transparent to-primary-bg/80" />
    </div>
  );
};

export default BackgroundVideo;