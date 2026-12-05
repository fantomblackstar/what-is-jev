import SlideLayout from "../components/presentation/SlideLayout";
import Chart from "../components/charts/BenchmarkChart";
import { slides } from "../data/slides";

export default function Slide11CategoryAccuracy() {
  const slide = slides[10];
  return (
    <SlideLayout slide={slide} tone="teal">
      <Chart slide={slide} />
    </SlideLayout>
  );
}
