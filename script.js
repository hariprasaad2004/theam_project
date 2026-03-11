function setTheme(theme){

if(theme === "light"){

document.documentElement.style.setProperty("--bg-color","#ffffff")
document.documentElement.style.setProperty("--text-color","#222")
document.documentElement.style.setProperty("--card-color","#f4f4f4")
document.documentElement.style.setProperty("--btn-color","#4CAF50")

}

if(theme === "dark"){

document.documentElement.style.setProperty("--bg-color","#1e1e1e")
document.documentElement.style.setProperty("--text-color","#ffffff")
document.documentElement.style.setProperty("--card-color","#2c2c2c")
document.documentElement.style.setProperty("--btn-color","#ff9800")

}

if(theme === "blue"){

document.documentElement.style.setProperty("--bg-color","#e3f2fd")
document.documentElement.style.setProperty("--text-color","#0d47a1")
document.documentElement.style.setProperty("--card-color","#bbdefb")
document.documentElement.style.setProperty("--btn-color","#1976d2")

}

}
