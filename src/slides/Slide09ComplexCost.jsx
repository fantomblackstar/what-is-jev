import SlideLayout from "../components/presentation/SlideLayout";
import Chart from "../components/charts/BenchmarkChart";
import { slides } from "../data/slides";

export default function Slide09ComplexCost() {
  const slide = slides[8];
  return (
    <SlideLayout slide={slide} tone="violet">
      <Chart slide={slide} />
    </SlideLayout>
  );
}
