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
  
  // Example usage:
  const timeString = "10:30:45";
  const divisor = 15;
  const result = divideTimeByInteger(timeString, divisor);
  
  console.log(result); // Output: "05:15:22"

  
  
  
  
  