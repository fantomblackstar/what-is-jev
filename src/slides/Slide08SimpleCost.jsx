import SlideLayout from "../components/presentation/SlideLayout";
import Chart from "../components/charts/BenchmarkChart";
import { slides } from "../data/slides";

export default function Slide08SimpleCost() {
  const slide = slides[7];
  return (
    <SlideLayout slide={slide} tone="peach">
      <Chart slide={slide} />
    </SlideLayout>
  );
}
