let date =new Date();
console.log(date);

let day =date.getDay();
console.log(day)
switch(date){
    case 0:
    console .log('today is sunday');
    break;
    case 1:
    console .log('today is monday');
    break;
    case 2:
    console .log('today is tuesday');
    break;
    case 3:
        console .log('today is wednesday');
    break;
    case 4:
        console .log('today is thursday');
            break;
            case 5:
                console .log('today is friday');
    break;
    default:
        console .log('today is saturday');

}