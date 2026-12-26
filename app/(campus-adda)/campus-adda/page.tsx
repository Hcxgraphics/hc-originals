import StitchPage from "@/components/StitchPage";
import { optimiseImages } from "@/lib/images";
import page from "../content.json";
export default function Page() { return <StitchPage {...page} html={optimiseImages(page.html)} />; }
