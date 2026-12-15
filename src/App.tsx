import { lazy, Suspense, useEffect } from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Chatbot from "./components/chatbot/Chatbot";
import ScrollManager from "./components/layout/ScrollManager";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";

const loadProjects = () => import("./pages/Projects");
const loadProjectDetails = () => import("./pages/ProjectDetails");
const Projects = lazy(loadProjects);
const ProjectDetails = lazy(loadProjectDetails);
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
  // Fetch the project routes in the background so navigating to them is instant.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadProjects();
      void loadProjectDetails();
    }, 6000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <BrowserRouter>
        <ScrollManager />
        <Chatbot />

        <Suspense fallback={null}>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetails />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </LazyMotion>
  );
}
