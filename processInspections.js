//const minimist = require('minimist');//parse argument options
const axios = require('axios'); //Make http requests from node.js and supports Promises API

const xlsx = require('xlsx');//read xlsx
const path = require("path");//get directories


//const args = minimist(process.argv.slice(2));

const host = 'https://eldplus.cyntrx.com/dev';
const token = '936dd2e5-c5d8-4369-a697-2f903035b3f9';

let totTime; //counter of all taken times
const excelRows = [];
//const excelRows2 = [];

const initRepDate = "10-16-2023 00:00:00";
const finalRepDate = "10-16-2023 23:59:59";
const clientID = 5110;
//const companyName = '';

async function wait(ms) {
    await new Promise((resolve) => {
        setTimeout(resolve, ms || 1000);
    });
}

async function run() {
    try {
        // Authentication is done through gorilla_dev_token provided by Jeremy

        axios.defaults.headers.common['gorilla_dev_token'] = token; // set our access token header globally

        const inspectionListResponse = (await axios.post(host + '/inspection/list', {
            companyId: clientID,
            endDate: finalRepDate,
            startDate:initRepDate
        })).data;


        // Runs regardless a not 200 (OK) RESPONSE
        //console.log(inspectionListResponse.data);
        //console.log(inspectionListResponse.data.length);
        //console.log(inspectionListResponse.status);

        if(inspectionListResponse.status == 200){ //OK Request
            if(inspectionListResponse.data.length != 0) {
                //console.log(inspectionListResponse.data);
                let currentIns;
                //Since there are inspections, retrieve company name
                try {
                    //console.log(clientID);
                    const searchCompanyResponse = (await axios.post(host + '/company/search', {
                        companyId: clientID
                    })).data;
                    companyName = searchCompanyResponse.data[0].company;
                    //console.log(companyName);
                }
                catch (err) {
                    console.log('Company Search Failed!');
                    if (err.isAxiosError) {
                        console.error(err.response.data);
                    } 
                    else {
                        console.error(err);
                    }
                } 
                

                for (let inspNum = 0; inspNum < inspectionListResponse.data.length; inspNum++){
                    //console.log(inspectionListResponse.data[inspNum]);
                    currentIns = inspectionListResponse.data[inspNum];
                    timeTaken = subtractDatesInTimeFormat(currentIns.endTime, currentIns.startTime);
                    //console.log(timeTaken);

                    excelRows.push({Company: companyName, 'Driver Name': currentIns.driverName, Vehicle: currentIns.vehicleId, VIN: currentIns.vehicleVin, Trailers: currentIns.trailers, 'Has Defects': (currentIns.hasDefect) ? 'Yes' : 'No', Type: currentIns.inspectionType, 'Start Time': formatDateTimeTohhmmss(currentIns.startTime), 'End Time': formatDateTimeTohhmmss(currentIns.endTime), Duration:timeTaken});
                    
                    //excelRows2.push({Odometer: '', Vehicle: currentIns.vehicleId, VIN: currentIns.vehicleVin, Trailers: currentIns.trailers, 'Has Defects': (currentIns.hasDefect) ? 'Yes' : 'No'});

                    if(inspNum != 0){
                        totTime = addTimes(totTime, timeTaken);
                    }
                    else{
                        totTime = addTimes('00:00:00', timeTaken);
                    }
                    
                    //subtractDatesInTimeFormat(inspectionListResponse.data[inspNum].endTime, inspectionListResponse.data[inspNum].subtractDatesInTimeFormat);
                }
                //console.log(totTime);
                excelRows.push({Company: '', 'Driver Name':'', Vehicle: '', VIN: '', Trailers: '', 'Has Defects': '', Type: '', 'Start Time': '', 'End Time': '', Duration:''});
                excelRows.push({Company: '', 'Driver Name':'', Vehicle: '', VIN: '', Trailers: '', 'Has Defects': '', Type: '', 'Start Time': '', 'End Time': 'Total Duration:', Duration:totTime});
                excelRows.push({Company: '', 'Driver Name':'', Vehicle: '', VIN: '', Trailers: '', 'Has Defects': '', Type: '', 'Start Time': '', 'End Time': 'Total Inspections #:', Duration:inspectionListResponse.data.length});
                excelRows.push({Company: '', 'Driver Name':'', Vehicle: '', VIN: '', Trailers: '', 'Has Defects': '', Type: '', 'Start Time': '', 'End Time': 'Average Duration Per Inspection:', Duration:divideTimeByInteger(totTime,inspectionListResponse.data.length)});
                excelRows.push({Company: '', 'Driver Name':'', Vehicle: '', VIN: '', Trailers: '', 'Has Defects': '', Type: '', 'Start Time': '', 'End Time': 'Time Covered:', Duration:subtractDatesInTimeFormat(finalRepDate,initRepDate)});
                //console.log(excelRows);
                //console.log(companyName + ': ' + initRepDate + ' - ' + finalRepDate);
                //colons cannot be included in file name
                populateExcel(excelRows, companyName + ' ' + initRepDate.replaceAll(':', '') + ' ' + finalRepDate.replaceAll(':', '') + '.xlsx');
    
            }
            else {
                console.log("Request was successful, but no inspections were found for specified data range");
            } 
        }
        else{
            console.log('API Error Call: ' + inspectionListResponse.errors.errorMessage);
        }
    } 
    catch (err) {
        console.log('List retrieval failed!');
        if (err.isAxiosError) {
            console.error(err.response.data);
        } 
        else {
            console.error(err);
        }
    } //End of initial try

   

} //End of run()
	
function populateExcel(arrobj, filename) { //arrobj is an array of objects

    const workbook = xlsx.utils.book_new();
    const worksheet = xlsx.utils.json_to_sheet(arrobj);

    // Apply date and time formatting to columns D and E
    const dateCellStyle = { numFmt: 'yyyy-mm-dd hh:mm:ss' }; // Customize the format as needed
    worksheet['D1'].z = dateCellStyle.numFmt; // Set the cell format for column D
    worksheet['E1'].z = dateCellStyle.numFmt; // Set the cell format for column E

    xlsx.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    xlsx.writeFile(workbook, filename);
    console.log('\nExcel file called \'' + filename + '\' has been succesfully created.');
}


// Function to subtract two dates in the format "2023-08-31T13:54:33+0000" and return the difference in "hh:mm:ss" format
function subtractDatesInTimeFormat(endDate, startDate) {
    const date1 = new Date(endDate);
    const date2 = new Date(startDate);
    
    // Calculate the difference in milliseconds
    const diffInMilliseconds = date1 - date2;
  
    // Calculate hours, minutes, and seconds
    const diffInSeconds = Math.floor(diffInMilliseconds / 1000);
    const hours = Math.floor(diffInSeconds / 3600);
    const minutes = Math.floor((diffInSeconds % 3600) / 60);
    const seconds = diffInSeconds % 60;
  
    // Format the result as "hh:mm:ss"
    const formattedDifference = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  
    return formattedDifference;
}

// Function to add time in the format "hh:mm:ss"
function addTimes(initialTime, timeToAdd) {
    // Parse the initial time and time to add into hours, minutes, and seconds
    const [initialHours, initialMinutes, initialSeconds] = initialTime.split(':').map(Number);
    const [hoursToAdd, minutesToAdd, secondsToAdd] = timeToAdd.split(':').map(Number);
  
    // Add the specified hours, minutes, and seconds
    const accumulatedHours = initialHours + hoursToAdd;
    const accumulatedMinutes = initialMinutes + minutesToAdd;
    const accumulatedSeconds = initialSeconds + secondsToAdd;
  
    // Calculate carry-over values
    const carryMinutes = Math.floor(accumulatedSeconds / 60);
    const carryHours = Math.floor((accumulatedMinutes + carryMinutes) / 60);
  
    // Calculate the final accumulated time
    const finalHours = accumulatedHours + carryHours;
    const finalMinutes = (accumulatedMinutes + carryMinutes) % 60;
    const finalSeconds = accumulatedSeconds % 60;
  
    // Format the result as "hh:mm:ss"
    const formattedAccumulatedTime = `${String(finalHours).padStart(2, '0')}:${String(finalMinutes).padStart(2, '0')}:${String(finalSeconds).padStart(2, '0')}`;
  
    return formattedAccumulatedTime;
  }

  function formatDateTimeTohhmmss(inputDateTime) {
    //console.log(inputDateTime);
    if (inputDateTime == null) { //thought it was returning empty string, but it's returning null
        return '';
    }
    else {
        const inputDate = new Date(inputDateTime);

        const year = inputDate.getFullYear();
        const month = String(inputDate.getMonth() + 1).padStart(2, '0');
        const day = String(inputDate.getDate()).padStart(2, '0');
        const hours = String(inputDate.getHours()).padStart(2, '0');
        const minutes = String(inputDate.getMinutes()).padStart(2, '0');
        const seconds = String(inputDate.getSeconds()).padStart(2, '0');

        const formattedDateTime = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;

        return formattedDateTime;
    }
}

function divideTimeByInteger(timeString, divisor) {
    const [hoursStr, minutesStr, secondsStr] = timeString.split(':');
    const hours = parseInt(hoursStr, 10);
    const minutes = parseInt(minutesStr, 10);
    const seconds = parseInt(secondsStr, 10);
  
    // Calculate the total time in seconds
    const totalTimeInSeconds = hours * 3600 + minutes * 60 + seconds;
  
    // Divide the total time by the divisor
    const resultInSeconds = Math.floor(totalTimeInSeconds / divisor);
  
    // Calculate the new time components
    const newHours = Math.floor(resultInSeconds / 3600);
    const newMinutes = Math.floor((resultInSeconds % 3600) / 60);
    const newSeconds = resultInSeconds % 60;
  
    // Format the result as "hh:mm:ss"
    const formattedResult =
      `${String(newHours).padStart(2, '0')}:${String(newMinutes).padStart(2, '0')}:${String(newSeconds).padStart(2, '0')}`;
  
    return formattedResult;
  }
  



run();