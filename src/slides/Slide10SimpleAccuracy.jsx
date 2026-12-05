import SlideLayout from "../components/presentation/SlideLayout";
import Chart from "../components/charts/BenchmarkChart";
import { slides } from "../data/slides";

export default function Slide10SimpleAccuracy() {
  const slide = slides[9];
  return (
    <SlideLayout slide={slide} tone="blue">
      <Chart slide={slide} />
    </SlideLayout>
  );
}
