const container =document.getElementById("array-container");
const generateBtn=document.querySelector(".genBtn");
const sizeSlider=document.querySelector(".sizeSlider");
const sortBtn=document.querySelector(".Sort");
const compareCount=document.getElementById("compareCount");
const swapCount=document.getElementById("swapCount");
const timeCount=document.getElementById("timeCount");
const pauseBtn=document.getElementById("pause");
const selectSort=document.querySelector(".sorT");
const speedSlide=document.getElementById("speedSlider");
const headingMsg=document.getElementById("firstMsg");
const paraMsg=document.getElementById("secondMsg");
const complexity=document.getElementById("complexity");
const swaps=document.getElementById("swaps");


generateBtn.addEventListener("click",generateArray);
let Arr=[];
let isPause=false;
pauseBtn.addEventListener("click",function (){
    isPause=!isPause;
    pauseBtn.innerText=isPause?"Resume":"Pause";
})

function generateArray(){
    
    compareCount.innerText="0";
    swapCount.innerText="0";
    timeCount.textContent ="0";
    Arr=[];
    for(i=0;i<sizeSlider.value;i++){
        let val=Math.floor(Math.random()*200);
        Arr.push(val);
    }
    console.log(Arr);
    container.innerHTML= "";
    for(let i=0;i<sizeSlider.value;i++){
        let value=Arr[i];
        let bar=document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = value + "px";

        container.appendChild(bar);
    }
    
}
selectSort.addEventListener("change",function(){
    if(selectSort.value=="Bubble Sort"){
        headingMsg.innerText="How does this Bubble Sort works?";
        paraMsg.innerText="Bubble sort compares Adjacent elements and swaps them if they are in wrong order.this process is repeated until the array is sorted";
        complexity.innerText="O(n^2)"
        swaps.innerText="SWAPS";
    }
    else if(selectSort.value=="Selection Sort"){
        headingMsg.innerText="How does this Selection Sort works?";
        paraMsg.innerText="Selection sort repeatedly selects the smallest element from the unsorted portion and places it at the beginning. This process continues until the array is sorted.";
        complexity.innerText="O(n^2)"
        swaps.innerText="SWAPS";
    }
    else if(selectSort.value=="Merge Sort"){
        headingMsg.innerText="How does this Merge Sort works?";
        paraMsg.innerText="Merge sort uses divide and conqure approach";
        complexity.innerText="O(nlogn)"
        swaps.innerText="ARRAY WRITES";
    }
    else if(selectSort.value=="Quick Sort"){
        headingMsg.innerText="How does this Quick sort works?";
        paraMsg.innerText="Quick sort uses divide and conqure approach";
        complexity.innerText="O(nlogn)"
        swaps.innerText="SWAPS";
    }
   
});


sortBtn.addEventListener("click",function(){
    if(selectSort.value=="Bubble Sort"){
        bubbleSort();
    }
    else if(selectSort.value=="Selection Sort"){
        
        selectionSort();
       
    }
    else if(selectSort.value=="Merge Sort"){
        startMergeSort();
    }
    else if(selectSort.value=="Quick Sort"){
        startQuickSort();
    }
});
async function bubbleSort() {
    sortBtn.disabled=true;
    generateBtn.disabled=true;
    selectSort.disabled = true;
    let compare=0;
    let swap=0;
    let bars=document.querySelectorAll(".bar");
    let n=Arr.length;
    
    let startTime=performance.now();
    for(let i=0;i<n-1;i++){
        for(let j=0;j<n-i-1;j++){
            bars[j].style.backgroundColor="red";
            bars[j+1].style.backgroundColor="red";
            while(isPause){
                await new Promise(resolve=>{
                    setTimeout(resolve,100);
                })
            }
            compare++;
            compareCount.innerText=compare;
            
            let delay = 400 - speedSlide.value * 3;
            await new Promise(resolve =>
                setTimeout(resolve, delay)
            );

            if(Arr[j]>Arr[j+1]){
                let temp=Arr[j];
                Arr[j]=Arr[j+1];
                Arr[j+1]=temp;
                swap++;
            }
            swapCount.innerText=swap;
            bars[j].style.height=Arr[j]+"px";
            bars[j+1].style.height=Arr[j+1]+"px";

            bars[j].style.backgroundColor="#94B4C1";
            bars[j+1].style.backgroundColor="#94B4C1";
        }
        bars[n - i - 1].style.backgroundColor = "green";
    }
    bars[0].style.backgroundColor = "green";
    let endTime=performance.now();
    let totalTime = ((endTime - startTime) / 1000).toFixed(2);
    timeCount.textContent = totalTime + "s";
    sortBtn.disabled=false;
    generateBtn.disabled=false;
    selectSort.disabled = false;

}

async function selectionSort(){
   
    sortBtn.disabled=true;
    generateBtn.disabled=true;
    selectSort.disabled = true;
    let compare=0;
    let swap=0;
    let bars=document.querySelectorAll(".bar");
    let n=Arr.length;
    compareCount.innerText = 0;
    swapCount.innerText = 0;
    let startTime=performance.now();
    for(let i=0;i<n-1;i++){
        let min=i;
        bars[i].style.backgroundColor = "blue";
        for(let j=i+1;j<n;j++){
            bars[j].style.backgroundColor="red";
            
            while(isPause){
                await new Promise(resolve=>{
                    setTimeout(resolve,100);
                })
            }
            compare++;
            compareCount.innerText=compare;
            
            let delay = 400 - speedSlide.value * 3;
            await new Promise(resolve =>
                setTimeout(resolve, delay)
            );
            if(Arr[j]<Arr[min]){
                if (min !== i) {
                    bars[min].style.backgroundColor = "#94B4C1";
                }
                min=j;
                bars[min].style.backgroundColor = "orange";
                
            }
            else {
                bars[j].style.backgroundColor = "#94B4C1";
            }
            
        }
        if(min !== i){
            swap++;
            swapCount.innerText=swap;
            let temp=Arr[min];
            Arr[min]=Arr[i];
            Arr[i]=temp;
            bars[i].style.height = Arr[i] + "px";
            bars[min].style.height = Arr[min] + "px";
        }
        bars[i].style.backgroundColor = "green";
        
    }
    bars[n-1].style.backgroundColor = "green";
    let endTime=performance.now();
    let totalTime = ((endTime - startTime) / 1000).toFixed(2);
    timeCount.textContent = totalTime + "s";
    sortBtn.disabled=false;
    generateBtn.disabled=false;
    selectSort.disabled = false;
}
async function mergeSort(left ,right){
    if(left<right){
        let mid=Math.floor((left+right)/2);
        await mergeSort(left,mid);
        await mergeSort(mid+1,right);
        await merge(left,mid,right);
    }
 

}
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
let compare=0;
compareCount.innerText = 0;
let arraywrite=0;
swapCount.innerText=0;
async function merge(left,mid,right){
    let bars=document.querySelectorAll(".bar");
    let leftArr=Arr.slice(left,mid+1);
    let rightArr=Arr.slice(mid+1,right+1);
    let i=0,j=0,k=left;
    for(let x = left; x <= right; x++){
        bars[x].style.backgroundColor = "blue";
    }
    while(i<leftArr.length && j<rightArr.length){
        while(isPause){
            await sleep(100);
        }
        await sleep(400 - speedSlide.value * 3);
        compare++;
        compareCount.innerText = compare; 
        bars[k].style.backgroundColor = "red";
        if(leftArr[i]<=rightArr[j]){
            Arr[k]=leftArr[i];
            arraywrite++;
            swapCount.innerText=arraywrite;
            bars[k].style.height = leftArr[i] + "px";
            
            i++;
        }
        else{
            
            Arr[k]=rightArr[j]
            bars[k].style.height = rightArr[j] + "px";
            
            j++;
            
        }
        bars[k].style.backgroundColor = "blue";
        k++;
        
        
    }
    while(i<leftArr.length){
        bars[k].style.backgroundColor = "red";
        await sleep(200);
        Arr[k]=leftArr[i];
        bars[k].style.height = leftArr[i] + "px";
        bars[k].style.backgroundColor = "blue";
        i++;
        k++;
    }
    while(j<rightArr.length){
        bars[k].style.backgroundColor = "red";
        await sleep(200);
        Arr[k]=rightArr[j];
        bars[k].style.height = rightArr[j] + "px";
        bars[k].style.backgroundColor = "blue";
        j++;
        k++;

    }
}
async function startMergeSort() {
    compare=0;
    arraywrite=0;
    compareCount.innerText = 0;
    swapCount.innerText = 0;
    sortBtn.disabled = true;
    generateBtn.disabled = true;
    selectSort.disabled = true;
    let startTime=performance.now();
    await mergeSort(0, Arr.length - 1);
    let endTime=performance.now();
    let totalTime = ((endTime - startTime) / 1000).toFixed(2);
    timeCount.textContent = totalTime + "s";
    sortBtn.disabled = false;
    generateBtn.disabled = false;
    selectSort.disabled = false;
    let bars = document.querySelectorAll(".bar");
    for(let i = 0; i < bars.length; i++){
        bars[i].style.backgroundColor = "green";
    }
}

async function quickSort(low, high) {

    if (low < high) {

        let pivotIndex = await partition(low, high);

        await quickSort(low, pivotIndex - 1);
        await quickSort(pivotIndex + 1, high);
    }
}


async function partition(low, high) {

    let bars = document.querySelectorAll(".bar");

    let pivot = Arr[high];
    bars[high].style.backgroundColor = "purple";  

    let i = low - 1;

    for (let j = low; j < high; j++) {

        while (isPause) {
            await sleep(100);
        }

        await sleep(400 - speedSlide.value * 3);

        bars[j].style.backgroundColor = "red";

        compare++;
        compareCount.innerText = compare;

        if (Arr[j] < pivot) {

            i++;

            [Arr[i], Arr[j]] = [Arr[j], Arr[i]];
            swap++;
            swapCount.innerText = swap;


            bars[i].style.height = Arr[i] + "px";
            bars[j].style.height = Arr[j] + "px";
        }

        bars[j].style.backgroundColor = "#94B4C1";
    }

    [Arr[i+1], Arr[high]] = [Arr[high], Arr[i+1]];

    bars[i+1].style.height = Arr[i+1] + "px";
    bars[high].style.height = Arr[high] + "px";

    bars[high].style.backgroundColor = "#94B4C1";
    bars[i+1].style.backgroundColor = "green";  

    return i + 1;
}
async function startQuickSort() {

    compare = 0;
    swap = 0;

    compareCount.innerText = 0;
    swapCount.innerText = 0;

    sortBtn.disabled = true;
    generateBtn.disabled = true;
    selectSort.disabled = true;

    let startTime = performance.now();

    await quickSort(0, Arr.length - 1);

    let endTime = performance.now();
    timeCount.textContent =((endTime - startTime) / 1000).toFixed(2) + "s";

    sortBtn.disabled = false;
    generateBtn.disabled = false;
    selectSort.disabled = false;

    let bars = document.querySelectorAll(".bar");
    for(let i = 0; i < bars.length; i++){
        bars[i].style.backgroundColor = "green";
    }
}












