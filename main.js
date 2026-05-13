const date = document.getElementById('date');
const selectMenu = document.querySelectorAll('select');
const stopAlarm = document.getElementById('stop-alarm');
const alarmList = document.getElementById('AlarmList');
const audio = new Audio('makan.mp3');
let counter = 0;
const arr = [];






// function to dispayTime
function displayTime(){
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    // let period = 'AM';

    if(hours >= 23){
        hours = hours === 23 ? 23 : hours - 23;
    } else{
        hours = hours === 0 ? 0 : hours;
    }

    // if(hours >= 12){
    //     period = 'PM';
        // hours = hours === 12 ? 12 : hours - 12;
    // } else{
    //     hours = hours === 0 ? 12 : hours;
    // }

    date.innerHTML = `${hours < 10 ? "0" : ""}${hours}:${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

    arr.forEach((element) =>{
        if(element == date.textContent){
            stopAlarm.style.visibility = "visible";
            audio.loop = true;
            audio.play();
        }
    });
}

// function to update displayTime function each second
function updateTime(){
    displayTime();
    window.setInterval("displayTime()", 1000);
}

updateTime();

// menghitung jam
for(let i = 23; i > 0; i--){
    i = i < 10  ? "0" + i : i;
    let option = `<option value="${i}">${i}</option>`;
    selectMenu[0].firstElementChild.insertAdjacentHTML("afterend", option);
}

// menghitung menit
for(let i = 59; i > 0; i--){
    i = i < 10  ? "0" + i : i;
    let option = `<option value="${i}">${i}</option>`;
    selectMenu[1].firstElementChild.insertAdjacentHTML("afterend", option);
}

// menghitung detik
for(let i = 59; i > 0; i--){
    i = i < 10  ? "0" + i : i;
    let option = `<option value="${i}">${i}</option>`;
    selectMenu[2].firstElementChild.insertAdjacentHTML("afterend", option);
}

// menghitung pm/am
// for(let i = 2; i > 0; i--){
//     let ampm = i == 1 ? "AM" : "PM";
//     let option = `<option value="${ampm}">${ampm}</option>`;
//     selectMenu[3].firstElementChild.insertAdjacentHTML("afterend", option); 
// }


document.querySelector(".alarm-button").addEventListener("click", setAlarm);

function setAlarm(){
    let time = `${selectMenu[0].value}:${selectMenu[1].value}:${selectMenu[2].value}`;

    if(
        time.includes("setHour"),
        time.includes("setMinute"),
        time.includes("setSecond")
        // time.includes("setPeriod")
    ) {
        alert("Please select a valid time to set Alarm!");

    } else{
        document.querySelector("#AlarmList").innerHTML += 
        `<div class="alarm-set" id="alarm${counter}">
            <span id="span${counter}">${time}</span>
            <button class="btn-delete" onclick="deleteAlarm(${counter})">Delete</button>
        </div>`;

        alert(`your alarm is set at ${time}`);
        console.log(arr);
        arr.push(time);
        counter++; 
        saveData();

    }
}

// function untuk delete
function deleteAlarm(id) {
    let spanElement = document.getElementById(`span${id}`);
    let element = document.getElementById(`alarm${id}`);

    // 2. Validasi: Pastikan kedua elemen tersebut benar-benar ada di HTML
    if (spanElement && element) {
        // Ambil teks waktu dari span
        let alarmTime = spanElement.textContent;
        
        // Cari posisi waktu tersebut di dalam array 'arr'
        let deleteIndex = arr.indexOf(alarmTime);
        
        // Jika waktu ditemukan di dalam array (index bukan -1), hapus dari array
        if (deleteIndex !== -1) {
            arr.splice(deleteIndex, 1);
        }
        
        // Hapus elemen HTML dari layar browser
        element.remove();
        audio.pause();
        stopAlarm.remove();
        
        // Simpan perubahan ke localStorage
        saveData();
    } else {
        console.error(`Gagal menghapus: Elemen alarm atau span dengan ID ${id} tidak ditemukan.`);
    }
}



stopAlarm.addEventListener("click", () => {
    audio.pause();
    stopAlarm.style.visibility = "hidden";
});

function saveData(){
    localStorage.setItem("data", alarmList.innerHTML);
}


function showData(){
    alarmList.innerHTML = localStorage.getItem("data");
}
showData();