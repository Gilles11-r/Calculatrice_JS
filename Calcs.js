let screen = document.getElementById('screen');

function display(n){
    screen.value += n;
}

function cl(){
    screen.value = '';
}

function del(){
    screen.value = screen.value.slice(0, -1);
}

function calculate(){
    try{
        screen.value = eval(screen.value);
    }
    catch(err){
        alert("invalid");
    }
}