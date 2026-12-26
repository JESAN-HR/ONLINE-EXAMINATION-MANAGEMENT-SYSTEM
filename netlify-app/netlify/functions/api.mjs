import {getStore} from "@netlify/blobs";
import {handle} from "../../lib/api.mjs";

export default (request,context)=>handle(request,getStore({name:"oems",consistency:"strong"}),context.ip);
export const config={path:"/api"};
