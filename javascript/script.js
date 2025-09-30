const inputs = document.querySelectorAll('.inp-name, .inp-lastname, .inp-email, .inp-password');
const email = document.getElementsByClassName('inp-email');
const paragrafoError = document.querySelectorAll('.p-error');
const buttonEnviar = document.getElementById ('button');
const formulario = document.querySelector('form');

buttonEnviar.addEventListener('click', function(event){
    event.preventDefault();
    let todosPreenchidos = true

    inputs.forEach((input, i) => {
        if(input.type === 'email')
            {
                const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if (!regex.test(input.value.trim()))
                    {
                        todosPreenchidos = false
                        input.classList.add('error')
                        input.style.backgroundImage = 'url(../img/icon-error.svg)'
                        input.style.backgroundRepeat = "no-repeat";
                        input.style.backgroundPosition = "right 8px center";
                        paragrafoError[i].style.display = 'block'
                    } 
                    else
                        {
                            input.classList.remove('error')
                            paragrafoError[i].style.display = 'none'
                        }
            } else
                {
                    if(input.value.trim() === ""){
                        todosPreenchidos = false
                        input.classList.add('error');
                        input.style.backgroundImage = 'url(../img/icon-error.svg)'
                        input.style.backgroundRepeat = "no-repeat";
                        input.style.backgroundPosition = "right 8px center";
                        paragrafoError[i].style.display = 'block'
                    } 
                        else{
                            input.classList.remove('error')
                            input.style.backgroundImage = ''
                            paragrafoError[i].style.display = 'none'
                        }
                } 
    });    
    if(todosPreenchidos){
        alert('Formulário enviado com sucesso!')
        formulario.submit()
    }
}
);
