function numToWords(number) {
  // I figured the hour/minute could be used as an index to this array if they were numbers
  // We also don't need to have 60 values in the array because we will only be using the first 30 ( for example '2:33' will be 27 minutes to 3 )
  const nums = [
    'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
    'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
    'seventeen', 'eighteen', 'nineteen', 'twenty', 'twenty one', 'twenty two',
    'twenty three', 'twenty four', 'twenty five', 'twenty six', 'twenty seven',
    'twenty eight', 'twenty nine',
  ];
  return nums[number];
}

function convertTimeToWords(time) {
  // midnight and midday are special cases, so we can return them immediately
  if (time === '0:00') return 'midnight';
  if (time === '12:00') return 'midday';

  // Get the hour and minute from the given time string as numbers
  let [hour, minute] = time.split(':')
    .map((element) => {
      return Number(element);
    });

  // If the hour is greater than 12, we can use the modulo operator to get the hour in the correct format
  hour = hour % 12 === 0 ? 12 : hour % 12;
  const nextHour = (hour % 12) + 1;

  // Every 15 minutes in the hour is a special case
  if (minute === 0) {
    return `${numToWords(hour)} o'clock`; // 'hour' o'clock
  }
  if (minute === 15) {
    return `quarter past ${numToWords(hour)}`; // quarter past 'hour'
  }
  if (minute === 30) {
    return `half past ${numToWords(hour)}`; // half past 'hour'
  }
  if (minute === 45) {
    return `quarter to ${numToWords(nextHour)}`; // quarter to 'next-hour'
  }

  // There is no special case, so we can return 'minutes past hour', or 'minutes to next-hour'
  if (minute < 30) {
    return `${numToWords(minute)} past ${numToWords(hour)}`; // 'minutes' past 'hour'
  }

  // Minute is greater than 30
  return `${numToWords(60 - minute)} to ${numToWords(nextHour)}`; // 'minutes' to 'next-hour'
}

// I've put the times from readme.md into an array to quickly see if they are correctly converted
const timeList = ['0:00', '12:00', '2:00', '2:03', '2:11', '2:15', '2:30', '2:33', '2:40', '2:45', '2:55'];
timeList.forEach((time) => {
  console.log(convertTimeToWords(time));
});
