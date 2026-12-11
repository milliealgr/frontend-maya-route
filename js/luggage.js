const luggageForm = document.getElementById("luggage-status");

function updatePickupField() {
    const delivery = luggageForm.elements.status.value === "delivered";
    luggageForm.elements.presentedId.disabled = !delivery;
    luggageForm.elements.presentedId.required = delivery;
}

luggageForm.elements.status.addEventListener("change", updatePickupField);
updatePickupField();

handleForm("check-in", async (fields) => {
    const { data } = await apiRequest(`/tickets/${fields.idTicket.value}/luggage`, "POST", {
        description: fields.description.value.trim(),
        weight: fields.weight.value
    });

    luggageForm.reset();
    updatePickupField();
    luggageForm.elements.idLuggage.value = data.id;
    luggageForm.querySelector("output").textContent = "";
    return `Luggage ${data.id} checked in for ticket ${data.idTicket}.`;
});

handleForm("luggage-status", async (fields) => {
    const body = { status: fields.status.value };
    if (body.status === "delivered") {
        body.presentedId = fields.presentedId.valueAsNumber;
        body.deliveredAt = new Date().toISOString();
    }

    const { data } = await apiRequest(`/luggage/${fields.idLuggage.value}/status`, "PATCH", body);
    return `Luggage ${data.id} updated to ${data.status}.`;
});
