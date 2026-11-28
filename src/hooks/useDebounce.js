import { useEffect, useState } from "react";

// function searchEvent(query) {
//   // API Calls
//   console.log("Searching...", query);
// }

// function debounce(fn, delay) {
//   let timer;
//   return function abc(...args) {
//     // Rest operator
//     clearTimeout(timer); // Clear Previous Timer

//     timer = setTimeout(() => {
//       fn(...args); // Spread operator
//     }, delay);
//   };
// }
// const debouncedSearch = debounce(searchEvent, 1000);
// debouncedSearch("r", 531, 32, "dasd ds", 6722);
// debouncedSearch("re");
// debouncedSearch("rea");
// debouncedSearch("reac");
// debouncedSearch("react");
// searchEvent("r");
// searchEvent("re");
// searchEvent("rea");
// searchEvent("reac");
// searchEvent("react");

export function useDebounce(value, delay = 350) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    }
  }, [value, delay]);

  return debouncedValue;
}