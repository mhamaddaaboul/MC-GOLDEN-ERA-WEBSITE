const API_BASE=(process.env.REACT_APP_API_URL||"http://localhost:5000/api").replace(/\/$/,"");
export function getToken(){return localStorage.getItem("mcge_token");}
export function saveSession(data){localStorage.setItem("mcge_token",data.token);localStorage.setItem("mcge_user",JSON.stringify(data.user));}
export function clearSession(){localStorage.removeItem("mcge_token");localStorage.removeItem("mcge_user");}
export async function apiRequest(path,options={}){const headers={"Content-Type":"application/json",...(options.headers||{})},token=getToken();if(token)headers.Authorization="Bearer "+token;const response=await fetch(API_BASE+path,{...options,headers});const data=await response.json().catch(()=>({}));if(!response.ok){const e=new Error(data.error||"The request could not be completed.");e.status=response.status;e.details=data.details;throw e;}return data;}
