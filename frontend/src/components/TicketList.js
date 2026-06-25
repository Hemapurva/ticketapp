import React, { useState, useEffect } from "react";
import axios from "axios";

function TicketList() {
    const [tickets, setTickets] = useState([]);

    const fetchTickets = async () => {
        try {
            const res = await axios.get( "http://localhost:5000/api/tickets");
             console.log("Fetched Tickets:", res.data);
            setTickets(res.data);
        } catch (error) {
            alert("Error in fetching tickets");
            console.error(error);
        }
    };

    useEffect(() => {
        fetchTickets();
        window.addEventListener("ticketCreated", fetchTickets);

        return () => {
            window.removeEventListener( "ticketCreated", fetchTickets);
        };}, []);

    const updateTicket = async (id, newStatus) => {
        try {
            console.log("Updating Ticket:", id);
            await axios.patch(`http://localhost:5000/api/tickets/${id}`,{status: newStatus,} );
            console.log("Updated Successfully");

            
            setTickets((prevTickets) =>
                prevTickets.map((ticket) =>
                    ticket._id === id? {...ticket, status: newStatus,}: ticket));
        } catch (err) {
            console.error(err);            
            console.log(err.response);
            alert("Error in updating");
        }
    };

    const deleteTicket = async (id) =>{
        try{
            await axios.delete(`http://localhost:5000/api/tickets/${id}`);
            setTickets(prevTickets=>prevTickets.filter(ticket=>ticket._id!==id));
        }catch(error){
            alert("error in deleting the ticket");
        }
        
    }

    return (
        <div className="ticket-list">
            <h2>Ticket List</h2>

            {tickets.length === 0 ? (
                <p>No Tickets Found in the database</p>
            ) : (
                <div className="ticket-grid">
                    {tickets.map((ticket) => (
                        <div key={ticket._id} className="ticket-card">
                            <h3>{ticket.title}</h3>
                            <p><b>Priority:</b>{" "}{ticket.priority} </p>

                            <p><b>Description:</b>{" "}{ticket.description}</p>

                            <p><b>Created By:</b>{" "}{ticket.createdby}</p>

                            <p><b>Status:</b>{" "}{ticket.status}</p>

                            <button onClick={() => updateTicket(ticket._id,"done")}>DONE</button>

                            <button onClick={() => updateTicket(ticket._id,"pending")}>PENDING</button>

                            <button className="delete-btn" onClick={()=>deleteTicket(ticket._id)}>DELETE</button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default TicketList;