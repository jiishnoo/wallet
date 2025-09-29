function login()
{
    const username=document.getElementById('username').value;
    const password=document.getElementById('password').value;
    
     if(!(localStorage.getItem(email)))
    {
        alert("please register firstly")
    }
    if(!username || !password)
    {
        alert("please enter all the fields");
        return ;
    }
    
}

