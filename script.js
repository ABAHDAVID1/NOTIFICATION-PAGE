const boxItem = document.getElementsByClassName('box-item');
const redLight = document.getElementsByClassName('red-light');
let messageBox = document.getElementById('message-box');
let clientName = document.getElementsByClassName('client-name');

let boxArray = [boxItem[0], boxItem[1], boxItem[2], boxItem[3], boxItem[4], boxItem[5], boxItem[6]];
let markAsRead = document.getElementById('mark-as-read');
const numNotification = document.getElementById('numNotification');

function trigger(){
    
    for(let i = 0; i < boxItem.length; i++){
        boxItem[i].addEventListener('click', () =>{
            boxItem[i].style.backgroundColor = 'white';
            redLight[i].style.display = 'none';
        
            boxArray.pop();
            function notifications(...numbers){
                let total = 0;
                for(let num of numbers){
                    total += num;
                }
                return total;
            }
            
            numNotification.textContent = notifications(boxArray.length);

            if(clientName[i].innerHTML === 'Rizky Hasanuddin'){
                messageBox.style.display = 'block';
                console.log(clientName[i].innerHTML)
            }
        
        });
    }
}
trigger();

function marked(){
    numNotification.textContent = 0;
    for(let i = 0; i < boxItem.length; i++){
            boxItem[i].style.backgroundColor = 'white';
            redLight[i].style.display = 'none';
            
            messageBox.style.display = 'block';
        };
}

markAsRead.addEventListener('click', () =>{
    marked();
});
