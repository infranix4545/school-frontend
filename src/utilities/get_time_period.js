export const generateTimePeriods = (start, end, duration, interval, break_after) => {
    // console.log({ break_after });
    const end_time = ((end.split(":")[0] < 12) && (end.split(":")[0] < start.split(":")[0])) ? (parseInt(end.split(":")[0]) + 12) + ":" + end.split(":")[1] : end;
    // Convert start and end times to Date objects
    const startTime = new Date(`2000-01-01T${start}:00`);
    const endTime = new Date(`2000-01-01T${end_time}:00`);
    const interval_dur = interval || 0;


    // Initialize an array to store the result
    const timePeriods = [];

    // Start generating time periods
    let currentTime = startTime;
    while (currentTime < endTime) {
        // Get the end time of the current period by adding the duration
        const endPeriod = new Date(currentTime.getTime() + (timePeriods.length == break_after ? parseInt(interval_dur) : parseInt(duration || 0)) * 60000);

        // Format the time in HH:mm format
        const formattedStart = currentTime.toTimeString().slice(0, 5);
        const formattedEnd = endPeriod.toTimeString().slice(0, 5);

        // Add the current time period to the result array
        timePeriods.push(`${formattedStart}-${formattedEnd}`);

        // Move to the next time period
        currentTime = endPeriod;
    }

    return timePeriods;
}