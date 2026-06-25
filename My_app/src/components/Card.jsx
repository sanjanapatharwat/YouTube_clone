import { useState } from "react";

function VideoCard({ title, image, channel, views, uploadTime, duration }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="video-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="video-thumbnail">
        <img src={image} alt={title} />
        <span className="duration">{duration || "12:45"}</span>
        {isHovered && <button className="play-btn">▶</button>}
      </div>

      <div className="video-info">
        <img src={image} alt={channel} className="channel-avatar" />
        <div className="video-details">
          <h3 className="video-title">{title}</h3>
          <p className="channel-name">{channel || "Tech Channel"}</p>
          <p className="video-stats">
            {views || "1.2M"} views • {uploadTime || "2 days ago"}
          </p>
        </div>
        <button className="more-btn">⋮</button>
      </div>
    </div>
  );
}

export default VideoCard;
