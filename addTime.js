// Function to add time in the format "hh:mm:ss"
function accumulateTime(initialTime, timeToAdd) {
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

// Example usage
const initialTime = "00:00:00";//"12:30:45"
const timeToAdd = "02:45:15";

const accumulatedTime = accumulateTime(initialTime, timeToAdd);
console.log("Accumulated Time:", accumulatedTime);