// http://api.weatherapi.com/v1/current.json?key=13bdca6f678843a1b3a40006262006&q=mumbai&aqi=no

const temperatureField = document.querySelector(".temp p");
const locationField = document.querySelector(".time_location p")
const dateandTimeField = document.querySelector(".time_location span")
const conditionField = document.querySelector(".condition p")
const searchField = document.querySelector(".Search_area")
const form = document.querySelector("form")


form.addEventListener("submit", searchLocation)


let target = 'Lucknow'

const fetchResults = async (targetLocation) => {
    let url = `http://api.weatherapi.com/v1/current.json?key=13bdca6f678843a1b3a40006262006&q=${targetLocation}&aqi=no`
    const res = await fetch(url)

    const data = await res.json()

    console.log(data)

    let locationName = data.location.name

    let time = data.location.localtime

    let temp = data.current.temp_c

    let condition = data.current.condition.text

    updateDetails(temp, locationName, time, condition)
}

function updateDetails(temp, locationName, time, condition,) {


    let splitDate = time.split(' ')[0]

    let splitTime = time.split(' ')[1]

    let currentDay = getDayName(new Date(splitDate).getDay())



    temperatureField.innerText = temp
    locationField.innerText = locationName
    dateandTimeField.innerText = `${splitDate} ${currentDay} ${splitTime}`
    conditionField.innerText = condition
}

function searchLocation(e) {
    e.preventDefault()

    target = searchField.value
    fetchResults(target)
}
fetchResults(target)

function getDayName(number) {

let dayName
    switch (number) {
        case 0:
            dayName = "Sunday";
            break;
        case 1:
            dayName = "Monday";
            break;
        case 2:
            dayName = "Tuesday";
            break;
        case 3:
            dayName = "Wednesday";
            break;
        case 4:
            dayName = "Thursday";
            break;
        case 5:
            dayName = "Friday";
            break;
        case 6:
            dayName = "Saturday";
            break;
        default:
            dayName = "Invalid Day";
    }

   return dayName
}

