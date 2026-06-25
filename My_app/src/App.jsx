import SearchBar from "./components/SearchBar";
import Sidebar from "./components/Sidebar";
import VideoCard from "./components/Card";
import "./App.css";

function App() {
  const videos = [
    {
      id: 1,
      title: "React JS Crash Course - Learn React in 2 Hours",
      image: "https://picsum.photos/320/180?random=1",
      channel: "Code Masters",
      views: "2.3M",
      uploadTime: "1 week ago",
      duration: "2:15:30",
    },
    {
      id: 2,
      title: "Advanced JavaScript Patterns You Must Know",
      image: "https://picsum.photos/320/180?random=2",
      channel: "Dev Academy",
      views: "856K",
      uploadTime: "3 days ago",
      duration: "45:20",
    },
    {
      id: 3,
      title: "Web Development Full Course 2024",
      image: "https://picsum.photos/320/180?random=3",
      channel: "FreeCodeCamp",
      views: "5.1M",
      uploadTime: "2 months ago",
      duration: "12:30:00",
    },
    {
      id: 4,
      title: "Frontend Interview Questions Answered",
      image: "https://picsum.photos/320/180?random=4",
      channel: "Interview Tips",
      views: "634K",
      uploadTime: "5 days ago",
      duration: "58:45",
    },
    {
      id: 5,
      title: "CSS Grid & Flexbox Mastery",
      image: "https://picsum.photos/320/180?random=5",
      channel: "Design With Code",
      views: "1.2M",
      uploadTime: "1 month ago",
      duration: "1:32:15",
    },
    {
      id: 6,
      title: "React Hooks Explained - useEffect, useState & More",
      image: "https://picsum.photos/320/180?random=6",
      channel: "Code Masters",
      views: "1.8M",
      uploadTime: "2 weeks ago",
      duration: "1:05:30",
    },
    {
      id: 7,
      title: "Node.js & Express API Development",
      image: "https://picsum.photos/320/180?random=7",
      channel: "Backend Mastery",
      views: "945K",
      uploadTime: "1 week ago",
      duration: "2:10:45",
    },
    {
      id: 8,
      title: "Git & GitHub Complete Guide for Beginners",
      image: "https://picsum.photos/320/180?random=8",
      channel: "Tech Academy",
      views: "723K",
      uploadTime: "3 weeks ago",
      duration: "1:28:20",
    },
    {
      id: 9,
      title: "Vue.js vs React - Which Framework to Choose?",
      image: "https://picsum.photos/320/180?random=9",
      channel: "Framework Comparison",
      views: "567K",
      uploadTime: "10 days ago",
      duration: "32:15",
    },
    {
      id: 10,
      title: "Database Design Best Practices",
      image: "https://picsum.photos/320/180?random=10",
      channel: "Database Pro",
      views: "412K",
      uploadTime: "2 weeks ago",
      duration: "54:40",
    },
    {
      id: 11,
      title: "Responsive Design Tutorial - Mobile First",
      image: "https://picsum.photos/320/180?random=11",
      channel: "Design With Code",
      views: "1.6M",
      uploadTime: "3 weeks ago",
      duration: "1:15:30",
    },
    {
      id: 12,
      title: "TypeScript for React Developers",
      image: "https://picsum.photos/320/180?random=12",
      channel: "Code Masters",
      views: "934K",
      uploadTime: "4 days ago",
      duration: "1:42:00",
    },
  ];

  return (
    <div className="app">
      <SearchBar />

      <div className="main-container">
        <Sidebar />

        <div className="content">
          <div className="video-grid">
            {videos.map((video) => (
              <VideoCard
                key={video.id}
                title={video.title}
                image={video.image}
                channel={video.channel}
                views={video.views}
                uploadTime={video.uploadTime}
                duration={video.duration}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;