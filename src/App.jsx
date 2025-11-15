import React from "react";
import Intro from "./components/Intro";
import Objectives from "./components/Objectives";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Portfolio from "./components/Portfolio";
import Footer from "./components/Footer";
import { sample } from "./constants/sample";
import About from "./components/About";
export default function App() {
 

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <Intro name={sample.name} title={sample.title} contact={sample.contact} avatar={sample.avatar} />
        <About text={sample.about} />
        <Objectives items={sample.objectives} />
        <Skills skills={sample.skills} />
        <Education schools={sample.education} />
        <Experience jobs={sample.experience} />
        <Portfolio projects={sample.projects} />
        <Footer linkedin={sample.linkedin} />
      </div>
    </div>
  );
}
