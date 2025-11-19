import ayanimage from "../assets/Ayan.jpg";
import vallavanimage from "../assets/vallavan.jpg";
import devimage from "../assets/dev.jpg";

const Tickets = () => {

    const movietickets = [
        { moviename: "Ayan", img: ayanimage, time: "2PM-4PM", location: "VR-Chennai" },
        { moviename: "Vallavan", img: vallavanimage, time: "2PM-4PM", location: "AGS-Villivakam" },
        { moviename: "Dev", img: devimage, time: "2PM-4PM", location: "Rohini" },
    ];

    return (
        <>
        
            <div className='ticketmain'>
                {movietickets.map((e, i) => (
                    <div className='ticket_details' key={i}>
                        <div className='ticketimage'>
                            <img src={e.img} alt={e.moviename} />
                        </div>

                        <div className='ticket_booking'>
                            <h1>Movie Name: {e.moviename}</h1>
                            <p>Location: {e.location}</p>
                            <p>Show Time: {e.time}</p>
                            <button>Book Now</button>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default Tickets;
