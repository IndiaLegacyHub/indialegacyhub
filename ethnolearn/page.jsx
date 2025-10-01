"use client";

import React, { useState } from "react";
import Navbar from "../../../components/Navbar";

const videoData = {
  tribalArt: [
    {
      id: "art1",
      title: "Traditional Gond Painting",
      src: "https://www.youtube.com/watch?v=NI5-dslIIuo",
      thumbnail: "https://www.example.com/thumbs/gond-painting.jpg",
    },
    {
      id: "art2",
      title: "Warli Art Tutorial",
      src: "https://www.youtube.com/watch?v=mfkFIVUNPO0",
      thumbnail: "https://www.example.com/thumbs/warli-art.jpg",
    },
  ],
  tribalCraft: [
    {
      id: "craft1",
      title: "https://www.youtube.com/watch?v=Gx5HnePf2mk",
      src: "https://www.example.com/videos/dhokra-craft.mp4",
      thumbnail: "https://www.example.com/thumbs/dhokra-craft.jpg",
    },
  ],
  tribalDance: [
    {
      id: "dance1",
      title: "Bamboo Dance of Nagaland",
      src: "https://www.youtube.com/watch?v=cZgeBmPAgGc",
      thumbnail: "https://www.example.com/thumbs/bamboo-dance.jpg",
    },
  ],
  tribalMusic: [
    {
      id: "music1",
      title: "Traditional Tribal Drumming",
      src: "https://www.youtube.com/shorts/6hl6taHYXe0",
      thumbnail: "https://www.example.com/thumbs/tribal-drumming.jpg",
    },
  ],
  culturalActivities: [
    {
      id: "activity1",
      title: "Tribal Festival Showcase",
      src: "https://www.youtube.com/watch?v=hScd3UBh84I",
      thumbnail: "https://www.example.com/thumbs/tribal-festival.jpg",
    },
  ],
};

export default function EthnoLearn() {
  const [selectedVideos, setSelectedVideos] = useState([]);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribeVideo(video) {
    if (!selectedVideos.find((v) => v.id === video.id)) {
      setSelectedVideos([...selectedVideos, video]);
    }
  }

  function handleRemoveVideo(videoId) {
    setSelectedVideos(selectedVideos.filter((v) => v.id !== videoId));
  }

  function handleSubscription() {
    if (!email) {
      alert("Please enter your email to subscribe.");
      return;
    }
    if (selectedVideos.length === 0) {
      alert("Please select at least one video to subscribe.");
      return;
    }
    // Simulate saving subscription and video choices to database
    console.log("Subscribing user:", email);
    console.log("Selected videos:", selectedVideos);
    setSubscribed(true);
  }

  function renderVideoSection(title, videos) {
    return (
      <section className="mb-10">
        <h2 className="text-xl font-bold mb-4">{title}</h2>
        <div className="flex flex-wrap gap-6">
          {videos.map((video) => (
          <div key={video.id} className="w-60 border rounded p-2 shadow hover:shadow-lg">
          <a href={video.src} target="_blank" rel="noopener noreferrer" className="cursor-pointer">
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full h-36 object-cover rounded mb-2"
            />
            <h3 className="font-semibold mb-1">{video.title}</h3>
         </a>
        <button
         onClick={() => handleSubscribeVideo(video)}
         disabled={selectedVideos.some((v) => v.id === video.id)}
         className={`w-full px-2 py-1 rounded text-white ${
           selectedVideos.some((v) => v.id === video.id)
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {selectedVideos.some((v) => v.id === video.id) ? "Added" : "Add to Subscription"}
      </button>
     </div>
  
          ))}
        </div>
      </section>
    );
  }

  return (
    <>
      <Navbar />
      <div className="relative top-20 px-20 py-10 min-h-screen bg-gray-50 text-black">
        <h1 className="text-3xl font-bold text-center mb-8">EthnoLearn</h1>
        <p className="text-center mb-8 text-lg">
          Explore tribal art, craft, dance, music, and cultural activities through curated video lectures.
          Select videos and subscribe to support tribal communities and gain access.
        </p>

        {renderVideoSection("Tribal Art", videoData.tribalArt)}
        {renderVideoSection("Tribal Craft", videoData.tribalCraft)}
        {renderVideoSection("Tribal Dance", videoData.tribalDance)}
        {renderVideoSection("Tribal Music", videoData.tribalMusic)}
        {renderVideoSection("Cultural Activities", videoData.culturalActivities)}

        <div className="mt-12 border-t pt-6 max-w-lg mx-auto">
          <h2 className="text-xl font-semibold mb-4">Subscribe to EthnoLearn</h2>
          {subscribed ? (
            <p className="text-green-700 font-semibold">
              Thank you for subscribing! You will receive updates to your email: {email}
            </p>
          ) : (
            <>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 border rounded mb-4"
              />
              <button
                onClick={handleSubscription}
                className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700"
              >
                Subscribe Now
              </button>
              {selectedVideos.length > 0 && (
                <div className="mt-4">
                  <h3 className="font-semibold mb-2">Videos in your subscription:</h3>
                  <ul className="list-disc list-inside">
                    {selectedVideos.map((video) => (
                      <li key={video.id} className="flex justify-between items-center mb-1">
                        <span>{video.title}</span>
                        <button
                          onClick={() => handleRemoveVideo(video.id)}
                          className="text-red-600 hover:underline ml-4"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
