import './App.css'
import {Header} from "./layout/header/Header.tsx";
import {Main} from "./layout/sections/main/Main.tsx";
import {Skills} from "./layout/sections/skills/Skills.tsx";
import {Projects} from "./layout/sections/projects/Projects.tsx";
import {AboutMe} from "./layout/sections/aboutMe/AboutMe.tsx";
import {Footer} from "./layout/footer/Footer.tsx";
import {Particle} from "./component/particle/Particle.tsx";
import {GoTopBtn} from "./component/goTopBtn/GoTopBtn.tsx";
import {GlobalStyle} from "./layout/styles/Global.Styled.ts";

function App() {
    return (
        <div className="App">
            <Particle/>
            <Header/>
            <Main/>
            <Skills/>
            <Projects/>
            <AboutMe/>
            <Footer/>
            <GlobalStyle/>
            <GoTopBtn/>
        </div>
    )
}

export default App
