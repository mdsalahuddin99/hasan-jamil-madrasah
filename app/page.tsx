import Introduction from "@/components/sections/Introduction";
import Magazine from "@/components/sections/Magazine";
import PhotoGallery from "@/components/sections/PhotoGallery";
import { Slider } from "@/components/sections/Slider";
import Success from "@/components/sections/Success";
import VideoGallery from "@/components/sections/VideoGallery";


export default async function Home() {
  return (
    <div>
      <Slider />
      <Success />
      <Introduction />
      <PhotoGallery />
      <VideoGallery />
      <Magazine />
    </div>
  );
}
