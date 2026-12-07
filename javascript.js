let passengerName = document.getElementById('passengerName');
let Destination = document.getElementById('Destination');
let seatNumber = document.getElementById('seatNumber');
let submit = document.getElementById('submit');

// create
let dataPas;
if (localStorage.passenger != null) {
    dataPas = JSON.parse(localStorage.passenger);
}
else {
    dataPas = [];
}

submit.onclick = function() {
    let seatExists = dataPas.some(function(item){
        return item.seatNumber === seatNumber.value;
    });

    if (seatExists) {
        alert("The Seat is Close");
        return;
    }

    let newPas = {
        passengerName: passengerName.value,
        Destination: Destination.value,
        seatNumber: seatNumber.value,
    }

    if (passengerName.value != '' &&  Destination.value != '' && seatNumber.value != '') {
        dataPas.push(newPas);
        clearData();
    }
    // save localstorage
    localStorage.setItem('passenger' , JSON.stringify(dataPas));
    showData();
}
showData();

// clear Data 
function clearData() {
    passengerName.value = '';
    Destination.value = '';
    seatNumber.value = '';
}

// read
function showData() {
    let table = '';
    for (let i = 0 ; i < dataPas.length ; i++) {
        table += `
        <tr>
            <td class="ps-3">${i + 1}</td>
            <td class="ps-5">${dataPas[i].passengerName}</td>
            <td class="ps-4">${dataPas[i].Destination}</td>
            <td class="ps-5">${dataPas[i].seatNumber}</td>
            <td class="ps-3"><button onclick="deleteData(${i})" type="button" class="btn btn-danger btn-sm">Delete</button></td>
        </tr>
        `
    }
    document.getElementById('tbody').innerHTML = table;
}

// delete
function deleteData(i){
    dataPas.splice(i , 1);
    localStorage.passenger = dataPas;
    showData(); 
}