async function loadLayout() {
  const res = await fetch("layout.html");
  const layout = await res.text();
  const temp = document.createElement("div");
  temp.innerHTML = layout;

  const header = temp.querySelector("header");
  const sidebar = temp.querySelector("#sidebar");
  const footer = temp.querySelector("footer");

  document.body.prepend(header);
  document.body.append(footer);
  document.body.append(sidebar);

  // === ПЕРЕНЕСИТЕ ВСЮ ЭТУ ЛОГИКУ СЮДА ===
  
  // Кнопка "наверх"
  const toTopBtn = document.getElementById("toTop");
  
  window.onscroll = function() {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
      toTopBtn.style.display = "block";
    } else {
      toTopBtn.style.display = "none";
    }
  };

  // Плавный скролл наверх
  toTopBtn.onclick = function() {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  // Остальной код (textarea, бургер, тема)...
  const textarea = document.getElementById("comment");
  const warning = document.getElementById("warning");

  if (textarea) {
    textarea.addEventListener("input", () => {
      if (textarea.value.length >= textarea.maxLength) {
        warning.style.display = "block";
      } else {
        warning.style.display = "none";
      }
    });
  }

  let burger = document.getElementById("menu-btn");
  if (burger) {
    burger.addEventListener("click", function(){
      let list = document.querySelector('.pages');
      list.classList.toggle('active');
      burger.classList.toggle('show');
    });
  }

  let dark = false;
  let changeColor = document.getElementById("theme-toggle");
  let themeIcon = document.getElementById("theme-icon");
  
  if (changeColor) {
    changeColor.addEventListener("click", function(){
      const root = document.querySelector(':root');

      if (dark == false) {
        // Dark Theme
        root.style.setProperty('--background', 'hsl(210, 40%, 15%)');
        root.style.setProperty('--text-color', 'hsl(210, 40%, 98%)');
        root.style.setProperty('--link-color', 'hsl(210, 100%, 65%)');
        root.style.setProperty('--header-link-color', '#ccc');

        root.style.setProperty('--header-bg', 'hsl(210, 30%, 20%)');
        root.style.setProperty('--header-shadow', 'rgba(0, 0, 0, 0.4)');
        

        root.style.setProperty('--sidebar-bg', 'hsl(210, 30%, 25%)');
        root.style.setProperty('--sidebar-hover-bg', 'hsl(210, 30%, 35%)');
        root.style.setProperty('--sidebar-shadow', 'rgba(0, 0, 0, 0.3)');

        root.style.setProperty('--article-bg', 'hsl(210, 30%, 20%)');
        root.style.setProperty('--article-border', 'hsl(210, 30%, 30%)');
        root.style.setProperty('--article-shadow', 'rgba(0, 0, 0, 0.4)');

        root.style.setProperty('--highlight-start', 'hsl(210, 30%, 30%)');
        root.style.setProperty('--highlight-end', 'hsl(210, 30%, 35%)');
        root.style.setProperty('--highlight-border', 'hsl(210, 100%, 65%)');

        root.style.setProperty('--footer-text-color', '#aaa');
        root.style.setProperty('--paragraph-color', '#ccc');

        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        
        dark = true;
      } else{
        // Light Theme (Default)
        root.style.setProperty('--background', 'hsl(210, 40%, 98%)');
        root.style.setProperty('--text-color', 'hsl(210, 40%, 15%)');
        root.style.setProperty('--link-color', 'hsl(210, 100%, 48%)');
        
        root.style.setProperty('--header-bg', '#ffffff');
        root.style.setProperty('--header-shadow', 'rgba(0, 0, 0, 0.08)');
        root.style.setProperty('--header-link-color', 'rgba(0, 0, 0, 1)');
        
        root.style.setProperty('--sidebar-bg', '#f3f6fa');
        root.style.setProperty('--sidebar-hover-bg', '#e3f2fd');
        root.style.setProperty('--sidebar-shadow', 'rgba(0, 0, 0, 0.05)');
        
        root.style.setProperty('--article-bg', 'hsl(210, 40%, 98%)');
        root.style.setProperty('--article-border', '#e3f2fd');
        root.style.setProperty('--article-shadow', 'rgba(0, 0, 0, 0.08)');
        
        root.style.setProperty('--highlight-start', '#e3f2fd');
        root.style.setProperty('--highlight-end', '#bbdefb');
        root.style.setProperty('--highlight-border', 'hsl(210, 100%, 48%)');

        root.style.setProperty('--footer-text-color', '#666');
        root.style.setProperty('--paragraph-color', '#424242');

        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');

        dark = false;
      }  
    });
  }
  // =======================================


const TOKEN = '8331098479:AAE_8t3R20oj19gVM8-eQU3CuVZM_kIbAiw';
const CHAT_ID = '6823255824';
const URL_API = `https://api.telegram.org/bot${TOKEN}/sendMessage`;

// const succes = document.querySelector('.succes');

document.getElementById('form').addEventListener('submit', function(e){
    

    e.preventDefault();

    let message = 'Заявка с сайта\n' + 'Имя: ' + this.name.value + '\n' + 
    this.message.value  ;

    axios.post(URL_API,{
        chat_id: CHAT_ID,
        parse_mode: 'html',
        text: message,
    })
    .then((res) => {
        console.log("Отправлено!")
    })
    .catch((err)=>{
        console.warn(err);
    })
    .finally(()=>{
        console.log('Скрипт выполнен')
        document.getElementById('form').reset();
        
    })

})
};

document.addEventListener("DOMContentLoaded", loadLayout);









