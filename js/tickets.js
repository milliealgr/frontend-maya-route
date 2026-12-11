handleForm("sale", async (fields) => {
    const { data: ticket } = await apiRequest("/tickets", "POST", {
        idTrip: fields.idTrip.valueAsNumber,
        idOriginStop: fields.idOriginStop.valueAsNumber,
        idDestinationStop: fields.idDestinationStop.valueAsNumber,
        passenger: fields.passenger.value.trim(),
        seatNumber: fields.seatNumber.valueAsNumber,
        discount: fields.discount.value,
        finalPrice: fields.finalPrice.value
    });

    const changeForm = document.getElementById("change");
    changeForm.reset();
    changeForm.querySelector("output").textContent = "";
    changeForm.elements.idTicket.value = ticket.id;
    document.getElementById("check-in-idTicket").value = ticket.id;
    return `Ticket ${ticket.id} sold to ${ticket.passenger}. Seat ${ticket.seatNumber}, stops ${ticket.idOriginStop} to ${ticket.idDestinationStop}.`;
});

handleForm("change", async (fields) => {
    const changes = {};
    for (const name of ["seatNumber", "idOriginStop", "idDestinationStop"]) {
        if (fields[name].value !== "") {
            changes[name] = fields[name].valueAsNumber;
        }
    }
    if (Object.keys(changes).length === 0) {
        throw new Error("Enter a new seat number or trip stop.");
    }

    const { data: ticket } = await apiRequest(`/tickets/${fields.idTicket.value}/change-seat`, "PATCH", changes);
    return `Ticket ${ticket.id} updated. Seat ${ticket.seatNumber}, stops ${ticket.idOriginStop} to ${ticket.idDestinationStop}.`;
});
