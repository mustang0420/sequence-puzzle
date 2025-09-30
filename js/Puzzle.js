
var numArray;
var spaceId;
var step = 0;
var clickId = 0;
var clickNum = 0;
var flag;
var score = 100;


function init(){
    timer();
    makeRandom();
    redraw();
}

function timer(){
    var time = 0;
    setInterval(() => {
        time++;
        document.getElementById("timer").innerHTML = "⏰ "+time+" s";
    }, 1000);
}

function moving(event){

    clickId = event.target.id;
    clickNum = event.target.innerText;
    // console.log(clickId);
    spaceId = numArray.indexOf(0);


    if( Math.abs(clickId - spaceId)==3 || Math.abs(clickId - spaceId)==1 && 
        Math.floor(clickId/3) == Math.floor(spaceId/3)){
            step++;
            document.getElementById("steps").innerHTML = "🚶‍♀️ " + step +" steps";


            numArray[ clickId ] = 0;
            numArray[ spaceId ] = Number(clickNum);
            spaceId = clickId;

            console.log("numArray",numArray);
            console.log("calcScore",calcScore(numArray));
            redraw();
    }

    if( step == 100 ){
        alert("😪 GAME OVER ❗");
        makeRandom();
        redraw();
        step = 0;
        document.getElementById("steps").innerHTML = "🚶‍♀️ " + step +" steps";
    }

    flag = 0;
    for( let i=0; i<8; i++){
        if(numArray[i] == i+1 ){
            flag++;
        }
    }
    if(flag == 8){        
        alert("😀 You are winner ❗");
        if( step < score ){
            score = step;
            document.getElementById("score").innerHTML = "🎰 " + score;
        }
        step = 0;
        document.getElementById("steps").innerHTML = "🚶‍♀️ " + step +" steps";
        
        makeRandom();
        redraw();
    }
    // console.log("score "+ calcScore(numArray));
}




function cycleTest(){
    for(let i=0; i<100; i++){
        var x = Math.floor((Math.random() * 8)+1 );
        console.log(x);
    }
}

function makeRandom(){
    numArray = [];
    for(let i=0; i<9; i++){
        do {
            var x = Math.floor( (Math.random() * 9)); 
        } while ( numArray.indexOf(x) >= 0 );
        numArray.push(x);
    }
    console.log("numArray: "+numArray);
}

function redraw(){
    for(let i=0; i<9; i++){
        if(numArray[i] == 0 ){
            document.getElementById(`${i}`).innerHTML = "";
        }
        else{
            document.getElementById(`${i}`).innerHTML = numArray[i];
        }
    }
}

  
function calcScore( numArray ){
    let s = 0;
    numArray.map((value, index) => {
      if (value) s += Math.floor(Math.abs(value - index - 1) / 3) + Math.floor(Math.abs(value - index - 1) % 3);
    });
    console.log("score: "+s);
    return s;
}



function restart(){
    makeRandom();
    redraw();
    step = 0;
    document.getElementById("steps").innerHTML = "🚶‍♀️ " + step +" steps";
}






function hint(){
    var deep = 0;
    var dirArray = [];
    var newNumArray = [...numArray];
    var miniStep;
    // swap(numArray, 1)
    search( newNumArray, dirArray, deep);

    // var x = [1, 2, 3];
    // x.push(4)
    // console.log(x )
}

function search( newNumArray, dirArray, deep){
    var guide = calcScore( newNumArray );
    if( guide == 0 ) { console.log(dirArray) ; }
    else {
        [1,-1,3,-3].map( (value, index)=>{
            var preDir = dirArray[dirArray.length-1];
            var zeroId = newNumArray.indexOf(0);
            if( preDir + value == 0) return;
            if( zeroId + value < 0 || zeroId + value > 8) return;
            if( Math.abs(value) == 1 && Math.floor(zeroId/3) != Math.floor((zeroId+value)/3) ) return;
                                               
            if( calcScore(swap(newNumArray, value)) == 0 ){
                miniStep = [...dirArray, value];
                console.log("miniStep "+miniStep);
                return;                
            }
            else{
                if(deep+1>15){ console.log("end"); return ""; }                 
                // console.log("search: "+ dirArray[dirArray.length-1]);
                else{                    
                    console.log("dirArray: "+ dirArray);
                    console.log("newNumArray: "+ newNumArray);
                    search(swap(newNumArray, value), [...dirArray, value], deep+1); 
                }
            }            
        })    
    }
}



function swap(array, num){
    var newArray = [...array];
    var zeroId = array.indexOf(0);
    newArray[zeroId] = newArray[zeroId+num];
    newArray[zeroId+num] = 0;
    // console.log(newArray);
    return newArray;
}