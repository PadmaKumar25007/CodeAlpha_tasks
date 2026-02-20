import "./App.css"
import Card from "./components/card";
import TopPart from "./components/topPart";
import AboutMe from "./components/AboutMe";
import Button from "./components/Button";

function App() {
  return (
   <>
      <TopPart />
      <AboutMe />
      <main className="px-10 py-7">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-6">
        <Card title="SKILLS">
        <ul className="list-disc list-inside space-y-1">
          <li>React</li>
          <li>Python</li>
          <li>Figma design</li>
          <li>MongoDB</li>
          <li>Project & team management</li>
        </ul>
      </Card>

      <Card title="ACADEMICS">
        <ul className="list-disc list-inside space-y-1">
          <li>B.Tech – Information Technology</li>
          <li>Second Year Undergraduate</li>
          <li>CGPA : 8.87</li>
        </ul>
      </Card>

      <Card title="PROJECTS">
        <ul className="list-disc list-inside space-y-1">
          <li>Notes App using MERN</li>
          <li>Booksky Website</li>
          <li>Campus connect</li>
        </ul>
      </Card>

      <Card title="Others">
        <ul className="list-disc list-inside space-y-1">
          <li>solved 60+ leetcode problems</li>
          <li>Advanced Diploma in python programming</li>
          <li>CodeAlpha Internship</li>
          <li>3 Basic AI courses</li>
        </ul>
      </Card>
      </div>
      <center><Button content="Check LinkedIn" link="https://www.linkedin.com/in/padma-kumar-m-b059b3356?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"></Button></center>
     </main> 
    </>
  );
}

export default App;
