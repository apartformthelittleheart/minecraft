X=150;
Y=150;

function mouseEvent(event) {
    if(event.key==="ArrowRight"){
        X=X+10;
        
    }
    else if(event.key==="ArrowLeft"){
        X=X-10;
    }
    else if(event.key==="ArrowDown"){
        Y=Y+10

    }
    else if(event.key==="ArrowUp"){
        Y=Y-10;
    }
    document.getElementById("BOX").style.left=X +"px";
     document.getElementById("BOX").style.top=Y +"px";
    
    
    
}