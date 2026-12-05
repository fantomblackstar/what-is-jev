import SlideLayout from "../components/presentation/SlideLayout";
import DocumentClassificationDemo from "../components/documents/DocumentClassificationDemo";
import { slides } from "../data/slides";

export default function Slide18Documents() {
  return (
    <SlideLayout slide={slides[17]} tone="teal">
      <DocumentClassificationDemo />
    </SlideLayout>
  );
}
