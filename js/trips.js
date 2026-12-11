function handleForm(id, submit) {
    const form = document.getElementById(id);
    const output = form.querySelector("output");
    const button = form.querySelector("button");

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (button.disabled) return;
        button.disabled = true;
        output.classList.remove("error");
        output.textContent = "Sending…";
        try {
            output.textContent = await submit(form.elements);
        } catch (error) {
            output.classList.add("error");
            output.textContent = error.message;
        } finally {
            button.disabled = false;
        }
    });
}

handleForm("schedule", async (fields) => {
    const { data: trip } = await apiRequest("/trips", "POST", {
        idRoute: fields.idRoute.valueAsNumber,
        departureTime: new Date(fields.departureTime.value).toISOString(),
        service: fields.service.value
    });

    for (const input of document.querySelectorAll('input[name="idTrip"]')) {
        input.value = trip.id;
    }
    document.getElementById("platform-idTripStop").value = trip.stops[0].id;
    const stops = trip.stops.map((stop, index) => `Stop ${index + 1}: ID ${stop.id}`);
    return `Trip ${trip.id} scheduled.\n${stops.join(" · ")}`;
});

handleForm("driver", async (fields) => {
    const { data } = await apiRequest(`/trips/${fields.idTrip.value}/assign-driver`, "POST", {
        idDriver: fields.idDriver.valueAsNumber,
        role: fields.role.value
    });
    return `Driver ${data.idDriver} assigned to trip ${data.idTrip} (${data.role}).`;
});

handleForm("platform", async (fields) => {
    const { data } = await apiRequest(`/trips/${fields.idTrip.value}/assign-platform`, "POST", {
        idPlatform: fields.idPlatform.valueAsNumber,
        idTripStop: fields.idTripStop.valueAsNumber,
        scheduledStart: new Date(fields.scheduledStart.value).toISOString(),
        scheduledEnd: new Date(fields.scheduledEnd.value).toISOString()
    });
    return `Platform ${data.idPlatform} reserved for trip stop ${data.idTripStop}.`;
});

handleForm("cancel", async (fields) => {
    const { data } = await apiRequest(`/trips/${fields.idTrip.value}/cancel`, "PATCH");
    return `Trip ${data.id} canceled.`;
});
