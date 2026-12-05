import SlideLayout from "../components/presentation/SlideLayout";
import Chart from "../components/charts/BenchmarkChart";
import { slides } from "../data/slides";

export default function Slide12InjectionDetection() {
  const slide = slides[11];
  return (
    <SlideLayout slide={slide} tone="peach">
      <Chart slide={slide} />
    </SlideLayout>
  );
}
