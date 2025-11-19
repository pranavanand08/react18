import Navbar from "./component/navbar"
import Banner from "./component/banner";
import Crew from "./component/crew";
import Tickets from "./component/Tickets";
import "./App.css";

const App = ()=>{
    return(
        <>
        
    <header>
        <Navbar/>
    </header>

    <main>
        <Banner/>
    </main>

    <section>
        <Crew/>
    </section>

    <section>
        <Tickets/>
    </section>


        </>
    );

};
export default App;