export default function VideoHero() {
  return (
    <div className="relative w-full h-screen">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="/hero.mp4"
      />
      <div className="absolute top-0 left-0 w-full h-full bg-black/30" />
      <div className="relative z-10 flex flex-col items-center justify-center h-screen text-white">
        <h1 className="text-6xl font-bold drop-shadow-lg">India Legacy Hub</h1>
        <p className="mt-4 text-lg">Culture, Heritage &amp; More</p>
      </div>
    </div>
  );
}
