import { Navigate, Route, Routes } from "react-router-dom";
import Slide01Introduction from "../slides/Slide01Introduction";
import Slide02Founder from "../slides/Slide02Founder";
import Slide03Workflows from "../slides/Slide03Workflows";
import Slide04Architecture from "../slides/Slide04Architecture";
import Slide05DecisionTypes from "../slides/Slide05DecisionTypes";
import Slide06Speed from "../slides/Slide06Speed";
import Slide07LatencyStability from "../slides/Slide07LatencyStability";
import Slide08SimpleCost from "../slides/Slide08SimpleCost";
import Slide09ComplexCost from "../slides/Slide09ComplexCost";
import Slide10SimpleAccuracy from "../slides/Slide10SimpleAccuracy";
import Slide11CategoryAccuracy from "../slides/Slide11CategoryAccuracy";
import Slide12InjectionDetection from "../slides/Slide12InjectionDetection";
import Slide13Tradeoffs from "../slides/Slide13Tradeoffs";
import Slide14SupportRouting from "../slides/Slide14SupportRouting";
import Slide15Doom from "../slides/Slide15Doom";
import Slide16DecisionsAPI from "../slides/Slide16DecisionsAPI";
import Slide17Driving from "../slides/Slide17Driving";
import Slide18Documents from "../slides/Slide18Documents";
import Slide19UseCases from "../slides/Slide19UseCases";
import Slide20Conclusion from "../slides/Slide20Conclusion";
import Slide21ThankYou from "../slides/Slide21ThankYou";

export default function SlideRoutes() {
  return (
    <Routes>
      <Route path="/slide/1" element={<Slide01Introduction />} />
      <Route path="/slide/2" element={<Slide02Founder />} />
      <Route path="/slide/3" element={<Slide03Workflows />} />
      <Route path="/slide/4" element={<Slide04Architecture />} />
      <Route path="/slide/5" element={<Slide05DecisionTypes />} />
      <Route path="/slide/6" element={<Slide06Speed />} />
      <Route path="/slide/7" element={<Slide07LatencyStability />} />
      <Route path="/slide/8" element={<Slide08SimpleCost />} />
      <Route path="/slide/9" element={<Slide09ComplexCost />} />
      <Route path="/slide/10" element={<Slide10SimpleAccuracy />} />
      <Route path="/slide/11" element={<Slide11CategoryAccuracy />} />
      <Route path="/slide/12" element={<Slide12InjectionDetection />} />
      <Route path="/slide/13" element={<Slide13Tradeoffs />} />
      <Route path="/slide/14" element={<Slide14SupportRouting />} />
      <Route path="/slide/15" element={<Slide15Doom />} />
      <Route path="/slide/16" element={<Slide16DecisionsAPI />} />
      <Route path="/slide/17" element={<Slide17Driving />} />
      <Route path="/slide/18" element={<Slide18Documents />} />
      <Route path="/slide/19" element={<Slide19UseCases />} />
      <Route path="/slide/20" element={<Slide20Conclusion />} />
      <Route path="/slide/21" element={<Slide21ThankYou />} />
      <Route path="*" element={<Navigate to="/slide/1" replace />} />
    </Routes>
  );
}
