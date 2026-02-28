var intervalId=null;
var isRunning=false;
function generateNumber() {
    if(!isRunning){
    //start loop
    intervalId=setInterval(()=>{
        for(i=1;i<=5;i++){
            var random=Math.floor(Math.random() * 100) + 1;
            document.getElementById("n"+i).innerHTML = random;
        }
       
    },80)
    document.getElementById("btn").innerHTML = "Stop";
    isRunning=true;
    }else{
        // stop
        clearInterval(intervalId);
         document.getElementById("btn").innerHTML = "Start";
         isRunning=false;
    }  
}
