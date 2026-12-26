import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {handle} from '../lib/api.mjs';
import {randomUUID} from 'node:crypto';

export function memory(){
  const entries=new Map();
  return {
    async get(key){return structuredClone(entries.get(key)?.data)??null},
    async getWithMetadata(key){return structuredClone(entries.get(key))??null},
    async setJSON(key,data,opts={}){
      const row=entries.get(key);
      if((opts.onlyIfNew&&row)||(opts.onlyIfMatch&&opts.onlyIfMatch!==row?.etag))return {modified:false};
      entries.set(key,{data:structuredClone(data),etag:randomUUID()});return {modified:true};
    },
    async delete(key){entries.delete(key)}
  };
}
if(process.argv[1]?.endsWith('/local.mjs')){
  const store=memory();
  const files=new Map([['/',['index.html','text/html']],['/books.webp',['books.webp','image/webp']],['/app.js',['app.js','text/javascript']]]);
  createServer(async(req,res)=>{
    const url=new URL(req.url,'http://127.0.0.1:4192');
    if(url.pathname==='/api'){
      const chunks=[];
      for await(const chunk of req)chunks.push(chunk);
      const response=await handle(new Request(url,{method:req.method,headers:req.headers,body:chunks.length?Buffer.concat(chunks):undefined}),store);
      res.writeHead(response.status,Object.fromEntries(response.headers));
      res.end(Buffer.from(await response.arrayBuffer()));return;
    }
    const file=files.get(url.pathname);
    if(!file){res.writeHead(404);res.end();return}
    res.writeHead(200,{'content-type':file[1],'cache-control':'no-store'});
    res.end(readFileSync('public/'+file[0]));
  }).listen(4192,'127.0.0.1',()=>console.log('Local http://127.0.0.1:4192'));
}
