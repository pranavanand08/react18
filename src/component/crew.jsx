import crewimage from "../assets/Ayan-crew.jpg";
const Crew = ()=>{
    const moviename = "Ayan"
    const yearofrelease = 2009
    const dateofrelease = "3 April"
    const movieplot = "Deva, a Chennai-based smuggler, works for Dass smuggling films and contraband. Rival Kamalesh disrupts their operations and manipulates Chitti, who had joined Dass after taking blame for a raid. Deva and Chitti become close, but Chitti secretly works for Kamalesh. After a failed drug run, Chitti is killed by Kamalesh’s gang; Deva burns his body per Chitti’s last wish. Kamalesh frames Deva, but Chitti’s video clears him. Deva teams up with customs officer Parthiban to expose Kamalesh’s smuggling network. Kamalesh kills key witnesses and targets Deva, Dass, and their families, leading to Dass’s death. Deva kills Kamalesh in Congo and retrieves the diamonds. Back in India, Parthiban recruits Deva into customs, and Deva leaves behind his smuggling life with his mother and Yamuna."
    const movie = true;
    const moviebuff = false;
    const check = null
    const data = {moviename:"Ayan",releasedate:"3 April",releaseyear:2009,hero:"Surya",actress:"Tamanah",director:"K.V Anadh",producer:"AVM studios"}


    return(
        <>
        <section>
        <div className="crewdetails">
            <div className="crewtitle">
                <h1>{moviename} {dateofrelease} {yearofrelease}</h1>
                <img src={crewimage}/>
                <p>{movieplot}</p>
            </div>
        </div>
        </section>

        {/* {movie?<div className="crewdetails">
            <div className="crewtitle">
                <h1>{moviename} {dateofrelease} {yearofrelease}</h1>
                <img src={crewimage}/>
                <p>{movieplot}</p>
            </div>
        </div>:<img src={crewimage}/>}

        {moviebuff&&<div className="crewdetails">
            <div className="crewtitle">
                <h1>{moviename} {dateofrelease} {yearofrelease}</h1>
                <img src={crewimage}/>
                <p>{movieplot}</p>
            </div>
        </div>}

        {check??<div className="crewdetails">
            <div className="crewtitle">
                <h1>{moviename} {dateofrelease} {yearofrelease}</h1>
                <img src={crewimage}/>
                <p>{movieplot}</p>
            </div>
        </div>} */}

        <section style={{marginTop:"20px",display:"flex",justifyContent:"center",alignItems:"center"}}>
            <div className="box">
                <h4>{data.moviename}</h4>
                <h4>{data.releasedate}</h4>
                <h4>{data.releaseyear}</h4>
                <h4>{data.hero}</h4>
                <h4>{data.actress}</h4>
                <h4>{data.director}</h4>
                <h4>{data.producer}</h4>
            </div>
        </section>



        

        
        
        </>
    )
};
export default Crew;