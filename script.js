let count = 0;

async function getData() {
  try{
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}


// const debounce = (func, delay) => {
//     let timer
//     return function() {
//         let context =this;
//         let args = arguments;
//         clearInterval(timer);
//         timer = setTimeout(() => {
//             func.apply(context, args);
//         }, delay);
      
//     }
// }
const debounce = (func,delay)=>{
  let timer;
  return function(){
    let context =this;
    let args = arguments;
    timer = setTimeout(()=>{
         func.apply(context,args)
    },delay)
  }
}

const debounceFunction = debounce(getData, 1000);