import {readFileSync, writeFileSync} from 'node:fs';
const data = path => readFileSync('dist/'+path);
const inline = file => 'data:image/png;base64,'+data(file).toString('base64');
const html = data('index.html').toString()
 .replace(/<script [^>]*src="([^"]+)"><\/script>/,(_,path)=>'<script defer src="data:text/javascript;base64,'+data(path).toString('base64')+'"></script>')
 .replace(/<link rel="stylesheet" [^>]*href="([^"]+)">/,(_,path)=>'<style>'+data(path).toString().replace(/\.+\/(hero.png|products.png|harvest.png|banners.png)/g,(_,name)=>inline(name))+'</style>');
writeFileSync('Himalaya.html',html);
