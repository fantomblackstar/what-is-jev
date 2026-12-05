import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { slides } from "../data/slides";

export default function usePresentation() {
  const { pathname } = useLocation();
  const index = slides.findIndex((_, i) => pathname === `/slide/${i + 1}`);
  const navigate = useNavigate();
  const [fullscreen, setFullscreen] = useState(
    Boolean(document.fullscreenElement),
  );
  const [fullscreenError, setFullscreenError] = useState("");
  const slide = slides[index];
  const go = (n) => {
    if (n >= 0 && n < slides.length) navigate(`/slide/${n + 1}`);
  };
  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
      setFullscreenError("");
    } catch {
      setFullscreenError(
        "Fullscreen is unavailable. Use your browser’s full-screen command.",
      );
    }
  };
  useEffect(() => {
    if (slide) {
      document.title = `${index + 1} / ${slides.length} · ${slide.title.replaceAll("\n", " ")} · Jev`;
      window.scrollTo(0, 0);
    }
  }, [index, slide]);
  useEffect(() => {
    const updateFullscreen = () =>
      setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", updateFullscreen);
    return () =>
      document.removeEventListener("fullscreenchange", updateFullscreen);
  }, []);
  useEffect(() => {
    const keydown = (event) => {
      if (
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)
      )
        return;
      if (
        event.key === "ArrowRight" ||
        event.key === "PageDown" ||
        (event.code === "Space" &&
          event.target.tagName !== "BUTTON" &&
          event.target.tagName !== "A")
      ) {
        event.preventDefault();
        go(index + 1);
      }
      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        go(index - 1);
      }
      if (event.key === "Home") {
        event.preventDefault();
        go(0);
      }
      if (event.key === "End") {
        event.preventDefault();
        go(slides.length - 1);
      }
      if (event.key.toLowerCase() === "f") toggleFullscreen();
    };
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, [index]);
  return {
    index,
    totalSlides: slides.length,
    go,
    fullscreen,
    fullscreenError,
    toggleFullscreen,
  };
}
