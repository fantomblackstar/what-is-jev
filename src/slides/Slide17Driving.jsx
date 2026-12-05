import SlideLayout from "../components/presentation/SlideLayout";
import DrivingDemo from "../components/driving/DrivingDemo";
import { slides } from "../data/slides";

export default function Slide17Driving() {
  return (
    <SlideLayout slide={slides[16]} tone="blue">
      <DrivingDemo />
    </SlideLayout>
  );
}
