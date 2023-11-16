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
  
  // Example usage
  //const endDate = "2023-08-31T13:57:47+0000";
  //const startDate = "2023-08-31T13:57:20+0000";
  const endDate = "08-31-2023 10:00:00";
  const startDate = "08-31-2023 09:45:00";

  
  const timeDifference = subtractDatesInTimeFormat(endDate, startDate);
  console.log("Time Difference:", timeDifference);
  