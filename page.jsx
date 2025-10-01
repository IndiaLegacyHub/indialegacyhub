import Navbar from "../../components/Navbar.jsx";
import VideoHero from "../../components/VideoHero.js";

import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] , preload: true});


export default function Home() {

  return (
    <div className={"min-h-screen flex flex-col z-0 relative " + inter.className}>
      <Navbar page={"0"} />
    
    <VideoHero />
    </div>
    
  );
}
