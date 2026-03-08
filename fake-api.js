export function createPost(title, content){

return {
status:"success",
id:Math.floor(Math.random()*10000),
title:title,
content:content
}

}