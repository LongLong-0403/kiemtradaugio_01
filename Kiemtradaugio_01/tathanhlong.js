let n = parseInt(prompt("Nhập số nguyên n")); 

if(n%2==0){
    console.log(n+" là số chẵn");
    
}else{
    console.log(n+" là số lẻ");
    
}

if(n<0){
    console.log(n+" là số âm");
    
}else if(n==0){
    console.log("là số 0");
    
}else{
    console.log(n+"là số nguyên dương");
    
}

if(n<0 || n==0){
    console.log("Giá trị n không hợp lệ để tạo dãy số");
    
}else{
    for(let i = 0 ; i<n; i++){
        console.log(i+1);
        
    }
}